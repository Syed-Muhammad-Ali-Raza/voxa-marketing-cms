import { Container } from '../ui/Container';

const companies = ['Northwind', 'Loopback', 'BrightPath', 'Helios', 'Quanta', 'Feronia'];

export function TrustedBy() {
  return (
    <section className="border-y border-white/5 bg-zinc-900/40 py-10">
      <Container>
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-widest text-zinc-500">
          Trusted by 3,000+ businesses in 40 countries
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {companies.map((name) => (
            <span
              key={name}
              className="font-display text-lg font-bold tracking-wide text-zinc-600 transition-colors hover:text-zinc-400"
            >
              {name}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}