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
      className="flex h-full flex-col rounded-2xl border border-white/5 bg-white/[0.03] p-7"
    >
      <Quote size={28} className="mb-4 text-violet-500/60" />
      <div className="mb-4 flex gap-0.5">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} size={15} className="fill-amber-400 text-amber-400" />
        ))}
      </div>
      <p className="flex-1 text-sm leading-relaxed text-zinc-300">“{testimonial.quote}”</p>
      <div className="mt-6 flex items-center gap-3 border-t border-white/5 pt-5">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-sm font-semibold text-white">
          {testimonial.name.charAt(0)}
        </span>
        <div>
          <p className="text-sm font-semibold text-white">{testimonial.name}</p>
          <p className="text-xs text-zinc-500">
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
      title="Loved by teams who answer too many calls"
      className="bg-zinc-900/30"
    >
      {isLoading ? (
        <Spinner />
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          {(data ?? []).map((t, index) => (
            <TestimonialCard key={t.id} testimonial={t} index={index} />
          ))}
        </div>
      )}
    </Section>
  );
}