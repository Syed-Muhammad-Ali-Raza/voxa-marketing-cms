import { Link } from 'react-router-dom';
import { ArrowUpRight, Bot, Check, FileText, HelpCircle, Inbox, Loader2, Puzzle, Quote, Receipt } from 'lucide-react';
import { useLlmModels, useMessages, useReindexMutation, useSetLlmModel, useStats } from '../../hooks/useContent';
import { Spinner } from '../../components/ui/Spinner';
import { formatDate } from '../../lib/format';
import { apiErrorMessage } from '../../lib/api';

const cards = [
  { key: 'blogs', label: 'Blog posts', icon: FileText, to: '/admin/blogs', color: 'from-violet-500 to-indigo-600' },
  { key: 'features', label: 'Features', icon: Puzzle, to: '/admin/features', color: 'from-fuchsia-500 to-pink-600' },
  { key: 'pricing', label: 'Pricing plans', icon: Receipt, to: '/admin/pricing', color: 'from-emerald-500 to-teal-600' },
  { key: 'testimonials', label: 'Testimonials', icon: Quote, to: '/admin/testimonials', color: 'from-amber-500 to-orange-600' },
  { key: 'faqs', label: 'FAQs', icon: HelpCircle, to: '/admin/faqs', color: 'from-cyan-500 to-blue-600' },
] as const;

const niceContext = (tokens: number) => {
  if (tokens >= 1_000_000) return '1M ctx';
  if (tokens >= 1_000) return `${Math.round(tokens / 1000)}K ctx`;
  return `${tokens} ctx`;
};

export function AdminDashboard() {
  const { data: stats, isLoading } = useStats();
  const { data: messages } = useMessages();
  const reindex = useReindexMutation();
  const { data: llm, isLoading: llmLoading } = useLlmModels();
  const saveModel = useSetLlmModel();

  const currentModel = llm?.current ?? '';
  const currentNotListed = currentModel && !llm?.models.some((m) => m.id === currentModel);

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

          <div className="mt-6 rounded-xl border border-violet-100 bg-gradient-to-r from-violet-50 to-fuchsia-50 p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white">
                  <Bot size={19} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-zinc-900">AI website assistant</p>
                  <p className="text-sm text-zinc-500">
                    Choose the free LLM model for chat answers and keep the knowledge base in sync.
                  </p>
                  {!llm?.enabled && llm ? (
                    <p className="text-xs text-amber-600">
                      No LLM API key configured — answers are offline excerpts. Add{' '}
                      <code className="rounded bg-white/70 px-1 py-0.5 text-[11px]">LLM_API_KEY</code> in
                      backend/.env to enable generated answers.
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="flex flex-1 flex-wrap items-center gap-3 lg:justify-end">
                <label className="flex items-center gap-2 text-sm text-zinc-600">
                  Model
                  <select
                    value={currentModel}
                    disabled={saveModel.isPending || llmLoading}
                    onChange={(e) => saveModel.mutate(e.target.value)}
                    className="max-w-64 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition-colors focus:border-violet-400 disabled:opacity-60"
                  >
                    {llmLoading && <option value="">Loading models…</option>}
                    {!llmLoading && currentNotListed && (
                      <option value={currentModel}>{currentModel} (current)</option>
                    )}
                    {(llm?.models ?? []).map((model) => (
                      <option key={model.id} value={model.id}>
                        {model.name} · {niceContext(model.context)}
                      </option>
                    ))}
                  </select>
                </label>

                {saveModel.isSuccess && (
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-emerald-600">
                    <Check size={14} /> Saved
                  </span>
                )}
                {saveModel.isError && (
                  <span className="text-sm font-medium text-red-600">
                    {apiErrorMessage(saveModel.error)}
                  </span>
                )}

                <button
                  onClick={() => reindex.mutate()}
                  disabled={reindex.isPending}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-violet-500 disabled:opacity-50"
                >
                  {reindex.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Reindex'}
                </button>
              </div>
            </div>
            {reindex.isSuccess && (
              <p className="mt-3 text-sm font-medium text-emerald-600">
                Indexed {reindex.data?.chunks} chunks into the knowledge base.
              </p>
            )}
            {reindex.isError && (
              <p className="mt-3 text-sm font-medium text-red-600">
                {apiErrorMessage(reindex.error)}
              </p>
            )}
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