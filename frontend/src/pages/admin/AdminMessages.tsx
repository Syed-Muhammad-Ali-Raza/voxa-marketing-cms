import { useState } from 'react';
import { Bot, Mail, MailOpen, Trash2 } from 'lucide-react';
import { useMessageMutations, useMessages } from '../../hooks/useContent';
import { apiErrorMessage } from '../../lib/api';
import { ConfirmDialog } from '../../components/admin/ConfirmDialog';
import { Spinner } from '../../components/ui/Spinner';
import { formatDateTime } from '../../lib/format';
import type { ContactMessage } from '../../types';

export function AdminMessages() {
  const { data, isLoading } = useMessages();
  const mutations = useMessageMutations();
  const [deleting, setDeleting] = useState<ContactMessage | null>(null);

  const unread = (data ?? []).filter((m) => !m.read).length;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-deep">Messages</h1>
          <p className="mt-1 text-sm text-muted">
            {unread > 0 ? `${unread} unread · ` : ''}
            {(data ?? []).length} contact submissions total.
          </p>
        </div>
      </div>

      <div className="card overflow-hidden">
        {isLoading ? (
          <Spinner />
        ) : (data ?? []).length === 0 ? (
          <p className="px-6 py-12 text-center text-sm text-muted">No messages yet.</p>
        ) : (
          <ul className="divide-y divide-line">
            {(data ?? []).map((message) => (
              <li key={message.id} className={`flex gap-4 px-6 py-5 ${message.read ? '' : 'bg-mist/30'}`}>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {!message.read && (
                      <span className="rounded border border-line bg-navy px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-paper">
                        New
                      </span>
                    )}
                    <p className="text-sm font-semibold text-deep">{message.name}</p>
                    <span className="font-mono text-[11px] text-muted">{message.email}</span>
                    {message.company && (
                      <span className="rounded border border-line bg-mist/40 px-2 py-0.5 font-mono text-[11px] text-muted">{message.company}</span>
                    )}
                    <span className="ml-auto font-mono text-[11px] text-muted">{formatDateTime(message.createdAt)}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{message.message}</p>
                  {message.analysis && (
                    <div className="mt-3 rounded-lg border border-line bg-paper px-3 py-2.5">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wide text-muted">
                        <span className="inline-flex items-center gap-1 rounded border border-line px-2 py-0.5 text-navy">
                          <Bot size={11} /> {message.analysis.intent}
                        </span>
                        <span className="rounded border border-line px-2 py-0.5">
                          Urgency: {message.analysis.urgency}
                        </span>
                        <span className="rounded border border-line px-2 py-0.5">
                          {message.analysis.source}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-deep">
                        Suggested reply: {message.analysis.suggestedReply}
                      </p>
                    </div>
                  )}
                </div>
                <div className="flex shrink-0 items-start gap-1">
                  <button
                    onClick={() => mutations.toggle.mutate({ id: message.id, read: !message.read })}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-mist/60 hover:text-navy"
                    title={message.read ? 'Mark as unread' : 'Mark as read'}
                    aria-label={message.read ? 'Mark as unread' : 'Mark as read'}
                  >
                    {message.read ? <Mail size={15} /> : <MailOpen size={15} />}
                  </button>
                  <button
                    onClick={() => setDeleting(message)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-danger/10 hover:text-danger"
                    title="Delete"
                    aria-label="Delete message"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {(mutations.toggle.isError || mutations.remove.isError) && (
        <p className="mt-3 text-sm font-medium text-danger">
          {apiErrorMessage(mutations.toggle.error ?? mutations.remove.error)}
        </p>
      )}

      <ConfirmDialog
        open={Boolean(deleting)}
        title="Delete message"
        message={`Delete the message from ${deleting?.name} (${deleting?.email})? This cannot be undone.`}
        busy={mutations.remove.isPending}
        onCancel={() => setDeleting(null)}
        onConfirm={() =>
          deleting &&
          mutations.remove.mutate(deleting.id, {
            onSuccess: () => setDeleting(null),
          })
        }
      />
    </div>
  );
}
