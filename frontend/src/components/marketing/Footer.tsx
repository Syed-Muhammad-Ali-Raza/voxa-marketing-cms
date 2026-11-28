import { Link } from 'react-router-dom';
import { Logo } from './Navbar';
import { Container } from '../ui/Container';

const columns = [
  {
    title: 'Product',
    links: [
      { to: '/features', label: 'Features' },
      { to: '/solutions', label: 'Solutions' },
      { to: '/pricing', label: 'Pricing' },
      { to: '/faq', label: 'FAQ' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { to: '/blog', label: 'Blog' },
      { to: '/about', label: 'About' },
      { to: '/contact', label: 'Contact' },
      { to: '/admin/login', label: 'Admin' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-deep text-paper">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo inverse />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/60">
              AI voice agents for modern businesses. Answer every call, book every appointment, and give every
              customer a better line.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="eyebrow mb-5 text-paper/70">{column.title}</h3>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-paper/70 transition-colors hover:text-paper"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-paper/15 pt-7 font-mono text-[11px] uppercase tracking-[0.12em] text-paper/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Voxa Inc.</p>
          <p>React · Express · Prisma</p>
        </div>
      </Container>
    </footer>
  );
}
