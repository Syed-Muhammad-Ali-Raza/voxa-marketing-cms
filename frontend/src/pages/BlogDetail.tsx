import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CalendarDays } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Spinner } from '../components/ui/Spinner';
import { useBlog } from '../hooks/useContent';
import { apiErrorMessage } from '../lib/api';

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

export function BlogDetail() {
  const { slug = '' } = useParams();
  const { data: post, isLoading, error } = useBlog(slug);

  return (
    <section className="py-16 sm:py-24">
      <Container className="max-w-3xl">
        <Link to="/blog" className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white">
          <ArrowLeft size={15} /> Back to blog
        </Link>

        {isLoading ? (
          <Spinner />
        ) : error ? (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-6 text-center">
            <p className="text-red-300">{apiErrorMessage(error, 'Article not found')}</p>
            <Link to="/blog" className="mt-3 inline-block text-sm text-violet-400 hover:text-violet-300">
              Browse all articles →
            </Link>
          </div>
        ) : post ? (
          <article>
            {post.image && (
              <img src={post.image} alt={post.title} className="mb-10 h-72 w-full rounded-2xl object-cover" />
            )}
            <p className="mb-3 flex items-center gap-1.5 text-sm text-zinc-500">
              <CalendarDays size={14} /> {formatDate(post.createdAt)}
            </p>
            <h1 className="font-display mb-6 text-3xl font-bold leading-tight text-white sm:text-4xl">
              {post.title}
            </h1>
            <p className="mb-8 border-l-2 border-violet-500 pl-4 text-lg leading-relaxed text-zinc-400">
              {post.description}
            </p>
            <div className="space-y-5">
              {post.content.split(/\n\n+/).map((paragraph, index) => (
                <p key={index} className="leading-relaxed text-zinc-300">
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