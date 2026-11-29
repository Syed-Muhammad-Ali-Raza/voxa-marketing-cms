import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CalendarDays } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Spinner } from '../components/ui/Spinner';
import { useBlog } from '../hooks/useContent';
import { apiErrorMessage } from '../lib/api';
import { useSeo } from '../hooks/useSeo';
import { SITE_NAME, absoluteUrl, assetUrl, routeUrl, OG_IMAGE_PATH } from '../lib/seo';

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

export function BlogDetail() {
  const { slug = '' } = useParams();
  const { data: post, isLoading, error } = useBlog(slug);
  const articlePath = `/blog/${slug}`;
  const articleUrl = routeUrl(articlePath);

  useSeo({
    title: post?.title ?? 'Voxa Blog',
    description: post?.description ?? 'Read practical notes about voice agents and call automation from the Voxa team.',
    path: articlePath,
    type: post ? 'article' : 'website',
    image: post?.image ?? OG_IMAGE_PATH,
    publishedTime: post?.createdAt,
    modifiedTime: post?.updatedAt,
    structuredData: post
      ? {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BlogPosting',
              headline: post.title,
              description: post.description,
              datePublished: post.createdAt,
              dateModified: post.updatedAt,
              mainEntityOfPage: articleUrl,
              author: { '@type': 'Organization', name: SITE_NAME },
              publisher: { '@type': 'Organization', name: SITE_NAME },
              image: absoluteUrl(post.image ?? assetUrl(OG_IMAGE_PATH)),
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: routeUrl('/') },
                { '@type': 'ListItem', position: 2, name: 'Blog', item: routeUrl('/blog') },
                { '@type': 'ListItem', position: 3, name: post.title, item: articleUrl },
              ],
            },
          ],
        }
      : undefined,
  });

  return (
    <section className="py-16 sm:py-24">
      <Container className="max-w-3xl">
        <Link to="/blog" className="mb-10 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-navy">
          <ArrowLeft size={15} /> Back to blog
        </Link>

        {isLoading ? (
          <Spinner />
        ) : error ? (
          <div className="rounded-xl border border-danger/30 bg-paper p-6 text-center">
            <p className="text-sm text-danger">{apiErrorMessage(error, 'Article not found')}</p>
            <Link to="/blog" className="mt-3 inline-block text-sm text-navy underline underline-offset-4 hover:text-deep">
              Browse all articles →
            </Link>
          </div>
        ) : post ? (
          <article>
            {post.image && (
              <img src={post.image} alt={post.title} className="mb-10 h-72 w-full rounded-xl border border-line object-cover" />
            )}
            <p className="mb-3 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              <CalendarDays size={14} /> {formatDate(post.createdAt)}
            </p>
            <h1 className="display mb-6 text-3xl leading-[1.1] sm:text-4xl">
              {post.title}
            </h1>
            <p className="mb-8 border-l-2 border-line-strong pl-5 text-lg leading-relaxed text-muted">
              {post.description}
            </p>
            <div className="space-y-5 border-t border-line pt-8">
              {post.content.split(/\n\n+/).map((paragraph, index) => (
                <p key={index} className="leading-relaxed text-deep">
                  {paragraph}
                </p>
              ))}
            </div>
          </article>
        ) : null}
      </Container>
    </section>
  );
}
