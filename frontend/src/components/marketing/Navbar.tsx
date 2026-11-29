import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowRight, AudioWaveform, Menu, X } from 'lucide-react';
import { cn } from '../../lib/cn';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';

const links = [
  { to: '/features', label: 'Features' },
  { to: '/solutions', label: 'Solutions' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/blog', label: 'Blog' },
  { to: '/faq', label: 'FAQ' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

interface LogoProps {
  className?: string;
  inverse?: boolean;
}

export function Logo({ className, inverse = false }: LogoProps) {
  return (
    <Link to="/" aria-label="Voxa home" className={cn('inline-flex items-center gap-2.5', className)}>
      <span
        className={cn(
          'flex h-8 w-8 items-center justify-center rounded-lg',
          inverse ? 'bg-paper text-navy' : 'bg-navy text-paper',
        )}
      >
        <AudioWaveform size={18} />
      </span>
      <span
        className={cn(
          'font-display text-lg font-semibold tracking-tight',
          inverse ? 'text-paper' : 'text-deep',
        )}
      >
        Voxa
      </span>
    </Link>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  'border-b border-transparent px-3 py-2 text-sm font-medium transition-colors',
                  isActive ? 'border-navy text-deep' : 'text-muted hover:text-deep',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <Link to="/admin/login" className="text-sm font-medium text-muted transition-colors hover:text-deep">
            Admin
          </Link>
          <Button to="/contact" size="sm">
            Start free <ArrowRight size={15} />
          </Button>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg text-deep transition-colors hover:bg-mist/50 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </Container>

      {open && (
        <div className="border-t border-line bg-paper lg:hidden">
          <Container className="flex flex-col py-3">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'border-b border-line py-3 text-sm font-medium last:border-0',
                    isActive ? 'text-navy' : 'text-muted',
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="mt-3 flex flex-col gap-3 border-t border-line pt-4">
              <Link
                to="/admin/login"
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-muted transition-colors hover:text-deep"
              >
                Admin login
              </Link>
              <Button to="/contact" onClick={() => setOpen(false)}>
                Start free
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
