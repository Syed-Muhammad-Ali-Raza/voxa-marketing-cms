import { ArrowRight, CalendarDays } from 'lucide-react';
import type { Blog } from '../types';
import { PageHeader } from '../components/marketing/PageHeader';
import { Section } from '../components/ui/Section';
import { Reveal } from '../components/ui/Reveal';
import { Spinner } from '../components/ui/Spinner';
import { Button } from '../components/ui/Button';
import { useBlogs } from '../hooks/useContent';
import { useSeo } from '../hooks/useSeo';

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function BlogCard({ post, index }: { post: Blog; index: number }) {
  return (
    <Reveal delay={index * 0.05} className="h-full">
      <article className="group card flex h-full flex-col overflow-hidden transition-colors duration-200 hover:border-line-strong">
        {post.image ? (
          <img src={post.image} alt={post.title} className="h-48 w-full border-b border-line object-cover" loading="lazy" />
        ) : (
          <div className="flex h-48 items-center justify-center border-b border-line bg-mist/40">
            <span className="font-display text-5xl font-semibold text-navy">V</span>
          </div>
        )}
        <div className="flex flex-1 flex-col p-6">
          <p className="mb-3 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            <CalendarDays size={13} /> {formatDate(post.createdAt)}
          </p>
          <h3 className="display mb-2 text-lg leading-snug">
            {post.title}
          </h3>
          <p className="mb-5 flex-1 text-sm leading-relaxed text-muted">{post.description}</p>
          <div className="border-t border-line pt-4">
            <Button to={`/blog/${post.slug}`} variant="ghost" size="sm" className="px-0">
              Read article <ArrowRight size={15} />
            </Button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Blog() {
  const { data, isLoading } = useBlogs();

  useSeo({
    title: 'Notes From the Team Building Voice Agents',
    description:
      'Practical writing from the Voxa team about voice AI, call automation, support workflows, and what actually works on real calls.',
    path: '/blog',
  });

  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="Notes from the team building voice agents"
        subtitle="What we learn from real calls, written for the people who have to answer them."
      />
      <Section>
        {isLoading ? (
          <Spinner />
        ) : (data ?? []).length === 0 ? (
          <p className="text-center font-mono text-[11px] uppercase tracking-[0.14em] text-muted">No articles published yet.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {(data ?? []).map((post, index) => (
              <BlogCard key={post.id} post={post} index={index} />
            ))}
          </div>
        )}
      </Section>
    </>
  );
}
