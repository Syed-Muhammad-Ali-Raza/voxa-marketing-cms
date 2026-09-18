import { Link } from 'react-router-dom';
import { ArrowUpRight, FileText, HelpCircle, Inbox, Puzzle, Quote, Receipt } from 'lucide-react';
import { useMessages, useStats } from '../../hooks/useContent';
import { Spinner } from '../../components/ui/Spinner';
import { formatDate } from '../../lib/format';

const cards = [
  { key: 'blogs', label: 'Blog posts', icon: FileText, to: '/admin/blogs', color: 'from-violet-500 to-indigo-600' },
  { key: 'features', label: 'Features', icon: Puzzle, to: '/admin/features', color: 'from-fuchsia-500 to-pink-600' },
  { key: 'pricing', label: 'Pricing plans', icon: Receipt, to: '/admin/pricing', color: 'from-emerald-500 to-teal-600' },
  { key: 'testimonials', label: 'Testimonials', icon: Quote, to: '/admin/testimonials', color: 'from-amber-500 to-orange-600' },
  { key: 'faqs', label: 'FAQs', icon: HelpCircle, to: '/admin/faqs', color: 'from-cyan-500 to-blue-600' },
] as const;

export function AdminDashboard() {
  const { data: stats, isLoading } = useStats();
  const { data: messages } = useMessages();

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-zinc-900">Dashboard</h1>
      <p className="mt-1 text-sm text-zinc-500">Overview of everything happening on your site.</p>

      {isLoading ? (
        <Spinner />
      ) : (
        <>
          <div className="mt-8">
            <div className="flex items-center gap-4 rounded-xl border border-zinc-200 bg-white p-6">
              <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-500">
                <Inbox size={20} />
              </span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-zinc-900">{stats?.unread ?? 0} unread messages</p>
                <p className="text-sm text-zinc-500">
                  from {stats?.messages ?? 0} total contact form submissions
                </p>
              </div>
              <Link
                to="/admin/messages"
                className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-zinc-800"
              >
                Open inbox <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
            {cards.map((card) => (
              <Link
                key={card.key}
                to={card.to}
                className="group rounded-xl border border-zinc-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${card.color} text-white`}>
                  <card.icon size={19} />
                </span>
                <p className="text-2xl font-bold text-zinc-900">{stats?.[card.key] ?? 0}</p>
                <p className="flex items-center gap-1 text-sm text-zinc-500">
                  {card.label}
                  <ArrowUpRight size={13} className="text-zinc-300 transition-colors group-hover:text-violet-500" />
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-8 overflow-hidden rounded-xl border border-zinc-200 bg-white">
            <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
              <h2 className="font-display text-base font-bold text-zinc-900">Recent messages</h2>
              <Link to="/admin/messages" className="text-sm font-medium text-violet-600 hover:text-violet-700">
                View all
              </Link>
            </div>
            {(messages ?? []).length === 0 ? (
              <p className="px-6 py-10 text-center text-sm text-zinc-400">No messages yet.</p>
            ) : (
              <ul className="divide-y divide-zinc-100">
                {(messages ?? []).slice(0, 5).map((message) => (
                  <li key={message.id} className="flex items-center justify-between gap-4 px-6 py-4">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-zinc-900">
                        {message.name}
                        <span className="ml-2 font-normal text-zinc-400">{message.email}</span>
                      </p>
                      <p className="mt-0.5 truncate text-sm text-zinc-500">{message.message}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      {!message.read && (
                        <span className="rounded-full bg-violet-50 px-2.5 py-0.5 text-xs font-semibold text-violet-600">New</span>
                      )}
                      <span className="text-xs text-zinc-400">{formatDate(message.createdAt)}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </div>
  );
}