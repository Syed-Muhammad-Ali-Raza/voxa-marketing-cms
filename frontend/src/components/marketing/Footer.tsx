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
    <footer className="border-t border-white/5 bg-zinc-950">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              AI voice agents for modern businesses. Answer every call, book every
              appointment, and delight every customer — around the clock.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-300">{col.title}</h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-sm text-zinc-500 transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-sm text-zinc-600 sm:flex-row">
          <p>© {new Date().getFullYear()} Voxa Inc. All rights reserved.</p>
          <p>Built with React, Express & Prisma.</p>
        </div>
      </Container>
    </footer>
  );
}