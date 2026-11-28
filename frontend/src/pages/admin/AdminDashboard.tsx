import { Link } from 'react-router-dom';
import { ArrowUpRight, Bot, Check, FileText, HelpCircle, Inbox, Loader2, Puzzle, Quote, Receipt } from 'lucide-react';
import { useAiStatus, useLlmModels, useMessages, useReindexMutation, useSetLlmModel, useStats } from '../../hooks/useContent';
import { Spinner } from '../../components/ui/Spinner';
import { formatDate, formatDateTime } from '../../lib/format';
import { apiErrorMessage } from '../../lib/api';

const cards = [
  { key: 'blogs', label: 'Blog posts', icon: FileText, to: '/admin/blogs', color: 'bg-navy' },
  { key: 'features', label: 'Features', icon: Puzzle, to: '/admin/features', color: 'bg-navy' },
  { key: 'pricing', label: 'Pricing plans', icon: Receipt, to: '/admin/pricing', color: 'bg-navy' },
  { key: 'testimonials', label: 'Testimonials', icon: Quote, to: '/admin/testimonials', color: 'bg-navy' },
  { key: 'faqs', label: 'FAQs', icon: HelpCircle, to: '/admin/faqs', color: 'bg-navy' },
] as const;

const niceContext = (tokens: number) => {
  if (tokens >= 1_000_000) return '1M ctx';
  if (tokens >= 1_000) return `${Math.round(tokens / 1000)}K ctx`;
  return `${tokens} ctx`;
};

export function AdminDashboard() {
  const { data: stats, isLoading } = useStats();
  const { data: messages } = useMessages();
  const { data: ai } = useAiStatus();
  const reindex = useReindexMutation();
  const { data: llm, isLoading: llmLoading } = useLlmModels();
  const saveModel = useSetLlmModel();

  const currentModel = llm?.current ?? '';
  const currentNotListed = currentModel && !llm?.models.some((m) => m.id === currentModel);

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold tracking-tight text-deep">Dashboard</h1>
      <p className="mt-1 text-sm text-muted">Overview of everything happening on your site.</p>

      {isLoading ? (
        <Spinner />
      ) : (
        <>
          <div className="mt-8">
            <div className="card flex items-center gap-4 p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy text-paper">
                <Inbox size={20} />
              </span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-deep">{stats?.unread ?? 0} unread messages</p>
                <p className="text-sm text-muted">
                  from {stats?.messages ?? 0} total contact form submissions
                </p>
              </div>
              <Link
                to="/admin/messages"
                className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-paper transition-colors hover:bg-deep"
              >
                Open inbox <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>

          <div className="card-muted mt-6 p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy text-paper">
                  <Bot size={19} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-deep">AI website assistant</p>
                  <p className="text-sm text-muted">
                    Choose the free LLM model for chat answers and keep the knowledge base in sync.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2 font-mono text-[11px] text-muted">
                    <span className="rounded border border-line bg-paper px-2 py-1">
                      Index: {ai?.chunks ?? 0} chunks
                    </span>
                    <span className="rounded border border-line bg-paper px-2 py-1">
                      Last sync: {ai?.lastIndexedAt ? formatDateTime(ai.lastIndexedAt) : 'Pending'}
                    </span>
                    <span className="rounded border border-line bg-paper px-2 py-1">
                      RAG: {ai?.enabled === false ? 'Off' : 'On'}
                    </span>
                    <span className="rounded border border-line bg-paper px-2 py-1">
                      LLM: {ai?.llmEnabled ? 'Configured' : 'Fallback'}
                    </span>
                  </div>
                  {!llm?.enabled && llm ? (
                    <p className="font-mono text-[11px] leading-relaxed text-navy">
                      No LLM API key configured. Answers are offline excerpts. Add{' '}
                      <code className="rounded border border-line bg-paper px-1 py-0.5 text-[11px]">LLM_API_KEY</code> in
                      backend/.env to enable generated answers.
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="flex flex-1 flex-wrap items-center gap-3 lg:justify-end">
                <label className="flex items-center gap-2 text-sm text-muted">
                  Model
                  <select
                    value={currentModel}
                    disabled={saveModel.isPending || llmLoading}
                    onChange={(e) => {
                      saveModel.reset();
                      saveModel.mutate(e.target.value);
                    }}
                    className="max-w-64 rounded-lg border border-line-strong bg-paper px-3 py-2 font-mono text-xs text-deep outline-none transition-colors focus:border-navy focus:ring-2 focus:ring-navy/15 disabled:opacity-60"
                  >
                    {llmLoading && <option value="">Loading models…</option>}
                    {!llmLoading && currentNotListed && (
                      <option value={currentModel}>{currentModel} (current)</option>
                    )}
                    {(llm?.models ?? [])
                      .filter((model, index, all) => all.findIndex((m) => m.id === model.id) === index)
                      .map((model) => (
                        <option key={model.id} value={model.id}>
                          {model.name} · {niceContext(model.context)}
                        </option>
                      ))}
                  </select>
                </label>

                {saveModel.isSuccess && (
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-success">
                    <Check size={14} /> Saved
                  </span>
                )}
                {saveModel.isError && (
                  <span className="text-sm font-medium text-danger">
                    {apiErrorMessage(saveModel.error)}
                  </span>
                )}

                <button
                  onClick={() => reindex.mutate()}
                  disabled={reindex.isPending}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-paper transition-colors hover:bg-deep disabled:opacity-50"
                >
                  {reindex.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Reindex'}
                </button>
              </div>
            </div>
            {reindex.isSuccess && (
              <p className="mt-3 text-sm font-medium text-success">
                Indexed {reindex.data?.chunks} chunks into the knowledge base.
              </p>
            )}
            {reindex.isError && (
              <p className="mt-3 text-sm font-medium text-danger">
                {apiErrorMessage(reindex.error)}
              </p>
            )}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {cards.map((card) => (
              <Link
                key={card.key}
                to={card.to}
                className="group card p-5 transition-colors hover:border-line-strong hover:bg-mist/30"
              >
                <span className={`mb-4 flex h-10 w-10 items-center justify-center rounded-lg ${card.color} text-paper`}>
                  <card.icon size={19} />
                </span>
                <p className="font-mono text-2xl font-semibold tracking-tight text-deep">{stats?.[card.key] ?? 0}</p>
                <p className="flex items-center gap-1 text-sm text-muted">
                  {card.label}
                  <ArrowUpRight size={13} className="text-line-strong transition-colors group-hover:text-navy" />
                </p>
              </Link>
            ))}
          </div>

          <div className="card mt-8 overflow-hidden">
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <h2 className="font-display text-base font-semibold text-deep">Recent messages</h2>
              <Link to="/admin/messages" className="text-sm font-semibold text-navy transition-colors hover:text-deep">
                View all
              </Link>
            </div>
            {(messages ?? []).length === 0 ? (
              <p className="px-6 py-10 text-center text-sm text-muted">No messages yet.</p>
            ) : (
              <ul className="divide-y divide-line">
                {(messages ?? []).slice(0, 5).map((message) => (
                  <li key={message.id} className="flex items-center justify-between gap-4 px-6 py-4">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-deep">
                        {message.name}
                        <span className="ml-2 font-normal text-muted">{message.email}</span>
                      </p>
                      <p className="mt-0.5 truncate text-sm text-muted">{message.message}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      {!message.read && (
                        <span className="rounded border border-line bg-mist/40 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-navy">New</span>
                      )}
                      <span className="font-mono text-[11px] text-muted">{formatDate(message.createdAt)}</span>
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
