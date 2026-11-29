import { Quote, Star } from 'lucide-react';
import type { Testimonial } from '../../types';
import { Section } from '../ui/Section';
import { Reveal } from '../ui/Reveal';
import { Spinner } from '../ui/Spinner';
import { useTestimonials } from '../../hooks/useContent';

function TestimonialCard({ testimonial, index }: { testimonial: Testimonial; index: number }) {
  return (
    <Reveal
      delay={index * 0.08}
      className="flex h-full flex-col border-t border-line-strong pt-7"
    >
      <Quote size={24} className="mb-5 text-navy" />
      <div className="mb-5 flex gap-1">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} size={14} className="fill-navy text-navy" />
        ))}
      </div>
      <p className="flex-1 font-display text-lg leading-relaxed text-deep">{testimonial.quote}</p>
      <div className="mt-8 flex items-center gap-3 border-t border-line pt-5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-mist/40 font-mono text-xs font-semibold text-navy">
          {testimonial.name.charAt(0)}
        </span>
        <div>
          <p className="text-sm font-semibold text-deep">{testimonial.name}</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
            {testimonial.role} · {testimonial.company}
          </p>
        </div>
      </div>
    </Reveal>
  );
}

export function TestimonialsSection() {
  const { data, isLoading } = useTestimonials();

  return (
    <Section
      eyebrow="Testimonials"
      title="What teams say after the first month"
      subtitle="Not launch-day praise either. These are the notes we get once the agent has handled real callers."
      className="bg-paper"
    >
      {isLoading ? (
        <Spinner />
      ) : (
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {(data ?? []).map((t, index) => (
            <TestimonialCard key={t.id} testimonial={t} index={index} />
          ))}
        </div>
      )}
    </Section>
  );
}
