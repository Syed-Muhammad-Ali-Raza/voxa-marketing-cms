import { Container } from '../ui/Container';

const companies = ['Northwind', 'Loopback', 'BrightPath', 'Helios', 'Quanta', 'Feronia'];

export function TrustedBy() {
  return (
    <section className="border-y border-line bg-paper">
      <Container className="flex flex-col gap-6 py-8 lg:flex-row lg:items-center lg:gap-10">
        <p className="eyebrow shrink-0 lg:max-w-[220px]">
          Teams in 40 countries pick up more calls with Voxa
        </p>
        <div className="grid flex-1 grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
          {companies.map((name) => (
            <span
              key={name}
              className="flex items-center justify-center bg-paper px-3 py-4 text-center font-display text-sm font-semibold tracking-wide text-navy transition-colors hover:bg-mist/40 hover:text-deep"
            >
              {name}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}
