import { useState } from 'react';
import { Mail, MailOpen, Trash2 } from 'lucide-react';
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
          <h1 className="font-display text-2xl font-bold text-zinc-900">Messages</h1>
          <p className="mt-1 text-sm text-zinc-500">
            {unread > 0 ? `${unread} unread · ` : ''}
            {(data ?? []).length} contact submissions total.
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
        {isLoading ? (
          <Spinner />
        ) : (data ?? []).length === 0 ? (
          <p className="px-6 py-12 text-center text-sm text-zinc-400">No messages yet.</p>
        ) : (
          <ul className="divide-y divide-zinc-100">
            {(data ?? []).map((message) => (
              <li key={message.id} className={`flex gap-4 px-6 py-5 ${message.read ? '' : 'bg-violet-50/40'}`}>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {!message.read && (
                      <span className="rounded-full bg-violet-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                        New
                      </span>
                    )}
                    <p className="text-sm font-semibold text-zinc-900">{message.name}</p>
                    <span className="text-xs text-zinc-400">{message.email}</span>
                    {message.company && (
                      <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-500">{message.company}</span>
                    )}
                    <span className="ml-auto text-xs text-zinc-400">{formatDateTime(message.createdAt)}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">{message.message}</p>
                </div>
                <div className="flex shrink-0 items-start gap-1">
                  <button
                    onClick={() => mutations.toggle.mutate({ id: message.id, read: !message.read })}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-violet-50 hover:text-violet-600"
                    title={message.read ? 'Mark as unread' : 'Mark as read'}
                  >
                    {message.read ? <Mail size={15} /> : <MailOpen size={15} />}
                  </button>
                  <button
                    onClick={() => setDeleting(message)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-red-50 hover:text-red-600"
                    title="Delete"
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
        <p className="mt-3 text-sm text-red-600">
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