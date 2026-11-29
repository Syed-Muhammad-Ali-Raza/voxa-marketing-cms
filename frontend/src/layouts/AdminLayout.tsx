import { useEffect } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  ExternalLink,
  FileText,
  HelpCircle,
  Inbox,
  LayoutDashboard,
  LogOut,
  Puzzle,
  Quote,
  Receipt,
} from 'lucide-react';
import { useAuthStore } from '../store/auth';
import { Logo } from '../components/marketing/Navbar';
import { cn } from '../lib/cn';
import { useSeo } from '../hooks/useSeo';

const nav = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/blogs', label: 'Blog Posts', icon: FileText },
  { to: '/admin/features', label: 'Features', icon: Puzzle },
  { to: '/admin/pricing', label: 'Pricing Plans', icon: Receipt },
  { to: '/admin/testimonials', label: 'Testimonials', icon: Quote },
  { to: '/admin/faqs', label: 'FAQs', icon: HelpCircle },
  { to: '/admin/messages', label: 'Messages', icon: Inbox },
];

export function AdminLayout() {
  useSeo({
    title: 'Admin CMS',
    description: 'Private Voxa content dashboard.',
    path: '/admin',
    robots: 'noindex,nofollow',
  });

  const token = useAuthStore((s) => s.token);
  const user = useAuthStore((s) => s.user);
  const fetchMe = useAuthStore((s) => s.fetchMe);
  const logout = useAuthStore((s) => s.logout);

  useEffect(() => {
    if (token && !user) {
      fetchMe().catch(() => logout());
    }
  }, [token, user, fetchMe, logout]);

  useEffect(() => {
    const onUnauthorized = () => logout();
    window.addEventListener('voxa:unauthorized', onUnauthorized);
    return () => window.removeEventListener('voxa:unauthorized', onUnauthorized);
  }, [logout]);

  return (
    <div className="flex min-h-screen bg-mist/40">
      <aside className="fixed inset-y-0 left-0 z-40 flex w-60 flex-col border-r border-white/10 bg-deep text-paper">
        <div className="flex h-16 items-center border-b border-white/10 px-6">
          <Logo inverse />
        </div>
        <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-5">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                  isActive ? 'bg-paper/10 text-paper' : 'text-paper/60 hover:bg-paper/5 hover:text-paper',
                )
              }
            >
              <item.icon size={17} />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-white/10 p-4">
          <div className="mb-3 flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-paper/10 font-mono text-xs font-semibold text-paper">
              {(user?.name ?? 'A').charAt(0).toUpperCase()}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-paper">{user?.name ?? 'Admin'}</p>
              <p className="truncate font-mono text-[11px] text-paper/70">{user?.role ?? ''}</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm font-medium text-paper/70 transition-colors hover:bg-paper/10 hover:text-paper"
          >
            <LogOut size={14} /> Sign out
          </button>
        </div>
      </aside>

      <div className="ml-60 flex min-h-screen flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-line bg-paper px-8">
          <p className="font-mono text-xs text-muted">
            Voxa <span className="mx-2 text-line-strong">/</span> Admin CMS
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-navy"
          >
            View site <ExternalLink size={14} />
          </Link>
        </header>
        <main className="flex-1 px-8 py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
