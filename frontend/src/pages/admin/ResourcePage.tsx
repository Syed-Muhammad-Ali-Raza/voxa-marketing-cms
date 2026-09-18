import { useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import type { ResourceConfig, ResourceRecord } from '../../types';
import { resourceConfigs } from '../../admin/config';
import { useResourceList, useResourceMutations } from '../../hooks/useContent';
import { apiErrorMessage } from '../../lib/api';
import { Modal } from '../../components/admin/Modal';
import { ConfirmDialog } from '../../components/admin/ConfirmDialog';
import { ResourceFormFields } from '../../components/admin/ResourceFormFields';
import { Spinner } from '../../components/ui/Spinner';

const toFormValues = (config: ResourceConfig, record?: ResourceRecord | null): Record<string, unknown> => {
  const out: Record<string, unknown> = {};
  for (const field of config.fields) {
    const raw = record?.[field.name];
    if (field.type === 'checkbox') out[field.name] = Boolean(raw);
    else if (field.type === 'number') out[field.name] = raw == null ? '' : String(raw);
    else if (field.type === 'lines') out[field.name] = Array.isArray(raw) ? raw.join('\n') : '';
    else out[field.name] = raw == null ? '' : String(raw);
  }
  return out;
};

const buildPayload = (config: ResourceConfig, values: Record<string, unknown>): Record<string, unknown> => {
  const payload: Record<string, unknown> = {};
  for (const field of config.fields) {
    const v = values[field.name];
    if (field.type === 'number') payload[field.name] = v === '' || v == null ? undefined : Number(v);
    else if (field.type === 'lines') payload[field.name] = String(v ?? '').split('\n').map((s) => s.trim()).filter(Boolean);
    else if (field.type === 'checkbox') payload[field.name] = Boolean(v);
    else payload[field.name] = typeof v === 'string' ? v.trim() : v;
  }
  return payload;
};

const CellValue = ({ value }: { value: unknown }) => {
  if (value === null || value === undefined || value === '') {
    return <span className="text-zinc-300">—</span>;
  }
  if (typeof value === 'boolean') {
    return value ? (
      <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-600">Yes</span>
    ) : (
      <span className="inline-flex rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-500">No</span>
    );
  }
  if (typeof value === 'object') return <span className="text-zinc-500">{JSON.stringify(value)}</span>;
  return <span className="text-zinc-800">{String(value)}</span>;
};

function ResourceManager({ config }: { config: ResourceConfig }) {
  const { data, isLoading } = useResourceList<ResourceRecord>(config.apiPath);
  const mutations = useResourceMutations(config.apiPath);

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<ResourceRecord | null>(null);
  const [formValues, setFormValues] = useState<Record<string, unknown>>({});
  const [deleting, setDeleting] = useState<ResourceRecord | null>(null);
  const [formError, setFormError] = useState('');

  const openCreate = () => {
    setEditing(null);
    setFormValues(toFormValues(config));
    setFormError('');
    setFormOpen(true);
  };

  const openEdit = (record: ResourceRecord) => {
    setEditing(record);
    setFormValues(toFormValues(config, record));
    setFormError('');
    setFormOpen(true);
  };

  const setField = (name: string, value: unknown) => setFormValues((v) => ({ ...v, [name]: value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = buildPayload(config, formValues);
    const options = {
      onSuccess: () => setFormOpen(false),
      onError: (err: Error) => setFormError(apiErrorMessage(err)),
    } as const;
    if (editing) mutations.update.mutate({ id: editing.id, data: payload }, options);
    else mutations.create.mutate(payload, options);
  };

  const pending = mutations.create.isPending || mutations.update.isPending;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-zinc-900">{config.label}</h1>
          <p className="mt-1 text-sm text-zinc-500">
            {isLoading ? 'Loading…' : `${(data ?? []).length} item${(data ?? []).length === 1 ? '' : 's'} managed by the CMS.`}
          </p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-700"
        >
          <Plus size={16} /> Add {config.singular.toLowerCase()}
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase tracking-wide text-zinc-500">
              {config.columns.map((col) => (
                <th key={col.key} className="px-5 py-3 font-semibold">{col.label}</th>
              ))}
              <th className="px-5 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={config.columns.length + 1}>
                  <Spinner />
                </td>
              </tr>
            ) : (data ?? []).length === 0 ? (
              <tr>
                <td colSpan={config.columns.length + 1} className="px-5 py-12 text-center text-zinc-400">
                  Nothing here yet. Click "Add {config.singular.toLowerCase()}" to create the first one.
                </td>
              </tr>
            ) : (
              (data ?? []).map((record) => (
                <tr key={record.id} className="border-b border-zinc-100 transition-colors last:border-0 hover:bg-zinc-50/60">
                  {config.columns.map((col) => (
                    <td key={col.key} className="px-5 py-3.5">
                      <CellValue value={record[col.key]} />
                    </td>
                  ))}
                  <td className="px-5 py-3.5 text-right">
                    <div className="flex justify-end gap-1">
                      <button
                        onClick={() => openEdit(record)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-violet-50 hover:text-violet-600"
                        aria-label="Edit"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        onClick={() => setDeleting(record)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-red-50 hover:text-red-600"
                        aria-label="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Modal
        title={editing ? `Edit ${config.singular}` : `New ${config.singular}`}
        open={formOpen}
        onClose={() => setFormOpen(false)}
        wide
      >
        <form onSubmit={submit} className="space-y-5">
          <ResourceFormFields fields={config.fields} values={formValues} onChange={setField} />
          {formError && <p className="text-sm text-red-600">{formError}</p>}
          <div className="flex justify-end gap-3 border-t border-zinc-100 pt-4">
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={pending}
              className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-violet-700 disabled:opacity-50"
            >
              {pending ? 'Saving…' : editing ? 'Save changes' : 'Create'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleting)}
        title={`Delete ${config.singular}`}
        message={`Are you sure you want to delete "${String(deleting?.title ?? deleting?.name ?? deleting?.question ?? `#${deleting?.id}`)}"? This cannot be undone.`}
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

export function ResourcePage() {
  const { resource } = useParams<{ resource: string }>();

  const config = resource && resourceConfigs[resource] ? resourceConfigs[resource] : undefined;
  if (!config) return <Navigate to="/admin/dashboard" replace />;

  return <ResourceManager config={config} />;
}