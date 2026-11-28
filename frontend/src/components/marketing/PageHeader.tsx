import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export function PageHeader({ eyebrow, title, subtitle, children }: PageHeaderProps) {
  return (
    <section className="border-b border-line bg-paper">
      <Container className="py-20 sm:py-28">
        <Reveal>
          {eyebrow && <p className="eyebrow mb-6">{eyebrow}</p>}
          <h1 className="display max-w-4xl text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">{title}</h1>
          {subtitle && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{subtitle}</p>}
          {children && <div className="mt-8">{children}</div>}
        </Reveal>
      </Container>
    </section>
  );
}
