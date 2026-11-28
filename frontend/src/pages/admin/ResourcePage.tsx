import { useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { Bot, Loader2, Pencil, Plus, Save, Trash2 } from 'lucide-react';
import type { BlogIdeas, ResourceConfig, ResourceRecord } from '../../types';
import { resourceConfigs } from '../../admin/config';
import {
  useBlogIdeas,
  useGenerateBlogIdeas,
  useResourceList,
  useResourceMutations,
  useSaveBlogIdeas,
} from '../../hooks/useContent';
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
    return <span className="text-line-strong">N/A</span>;
  }
  if (typeof value === 'boolean') {
    return value ? (
      <span className="inline-flex rounded border border-line bg-mist/40 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-navy">Yes</span>
    ) : (
      <span className="inline-flex rounded border border-line px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted">No</span>
    );
  }
  if (typeof value === 'object') return <span className="text-muted">{JSON.stringify(value)}</span>;
  return <span className="text-deep">{String(value)}</span>;
};

const csv = (values: string[]) => values.join(', ');
const fromCsv = (value: string) =>
  value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

function BlogIdeasPanel({
  postId,
  values,
  onApply,
}: {
  postId?: number;
  values: Record<string, unknown>;
  onApply: (description: string, slug: string) => void;
}) {
  const { data: saved, isFetching } = useBlogIdeas(postId);
  const generate = useGenerateBlogIdeas();
  const save = useSaveBlogIdeas();
  const [overrides, setOverrides] = useState<BlogIdeas | null>(null);
  const [showSaved, setShowSaved] = useState(false);
  const ideas = overrides ?? saved ?? null;

  const draft = {
    title: String(values.title ?? ''),
    description: String(values.description ?? ''),
    content: String(values.content ?? ''),
  };
  const canGenerate = draft.title.trim().length >= 3 && draft.content.trim().length >= 20;

  const patch = (update: Partial<BlogIdeas>) => {
    setShowSaved(false);
    if (ideas) setOverrides({ ...ideas, ...update });
  };

  const runGenerate = () => {
    setShowSaved(false);
    generate.mutate(
      { id: postId, draft },
      {
        onSuccess: (result) => setOverrides(result),
      },
    );
  };

  const runSave = () => {
    if (!postId || !ideas) return;
    save.mutate(
      { id: postId, ideas },
      {
        onSuccess: (result) => {
          setOverrides(result);
          setShowSaved(true);
        },
      },
    );
  };

  return (
    <section className="rounded-xl border border-line bg-mist/30 p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy text-paper">
            <Bot size={15} />
          </span>
          <div>
            <p className="text-sm font-semibold text-deep">Publishing assistant</p>
            <p className="mt-0.5 text-xs leading-relaxed text-muted">
              Generate a meta description, slug options, tags, and a short summary. Every value stays editable.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={runGenerate}
          disabled={!canGenerate || generate.isPending || isFetching}
          className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-paper px-3 py-2 text-xs font-semibold text-navy transition-colors hover:border-navy disabled:opacity-50"
        >
          {generate.isPending || isFetching ? <Loader2 size={14} className="animate-spin" /> : <Bot size={14} />}
          {isFetching ? 'Loading' : 'Generate ideas'}
        </button>
      </div>

      {(generate.isError || save.isError) && (
        <p className="mt-3 text-xs font-medium text-danger">
          {apiErrorMessage(generate.error ?? save.error)}
        </p>
      )}

      {ideas ? (
        <div className="mt-4 space-y-3">
          <label className="block">
            <span className="mb-1 block font-mono text-[11px] text-muted">Meta description</span>
            <textarea
              rows={2}
              value={ideas.description}
              onChange={(event) => patch({ description: event.target.value })}
              className="field-input resize-y"
            />
          </label>
          <label className="block">
            <span className="mb-1 block font-mono text-[11px] text-muted">Slug</span>
            <input
              value={ideas.slug}
              onChange={(event) => patch({ slug: event.target.value })}
              className="field-input"
            />
          </label>
          <label className="block">
            <span className="mb-1 block font-mono text-[11px] text-muted">Slug options, comma separated</span>
            <input
              value={csv(ideas.slugs)}
              onChange={(event) => patch({ slugs: fromCsv(event.target.value) })}
              className="field-input"
            />
          </label>
          <label className="block">
            <span className="mb-1 block font-mono text-[11px] text-muted">Tags, comma separated</span>
            <input
              value={csv(ideas.tags)}
              onChange={(event) => patch({ tags: fromCsv(event.target.value) })}
              className="field-input"
            />
          </label>
          <label className="block">
            <span className="mb-1 block font-mono text-[11px] text-muted">Short summary</span>
            <textarea
              rows={3}
              value={ideas.summary}
              onChange={(event) => patch({ summary: event.target.value })}
              className="field-input resize-y"
            />
          </label>
          <div className="flex flex-wrap items-center gap-2 border-t border-line pt-3">
            <button
              type="button"
              onClick={() => onApply(ideas.description, ideas.slug)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-3 py-2 text-xs font-semibold text-paper transition-colors hover:bg-deep"
            >
              Use description and slug
            </button>
            {postId && (
              <button
                type="button"
                onClick={runSave}
                disabled={save.isPending}
                className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong px-3 py-2 text-xs font-semibold text-deep transition-colors hover:bg-paper disabled:opacity-50"
              >
                {save.isPending ? <Loader2 size={13} className="animate-spin" /> : <Save size={13} />}
                Save suggestions
              </button>
            )}
            {showSaved && <span className="text-xs font-medium text-success">Saved</span>}
            <span className="ml-auto font-mono text-[10px] uppercase tracking-wide text-muted">
              {ideas.source}
            </span>
          </div>
        </div>
      ) : (
        <p className="mt-3 text-xs text-muted">
          {canGenerate ? 'Ready to generate from the current draft.' : 'Add a title and content first.'}
        </p>
      )}
    </section>
  );
}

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

  const applyIdeas = (description: string, slug: string) =>
    setFormValues((values) => ({ ...values, description, slug }));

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
          <h1 className="font-display text-2xl font-semibold tracking-tight text-deep">{config.label}</h1>
          <p className="mt-1 text-sm text-muted">
            {isLoading ? 'Loading...' : `${(data ?? []).length} item${(data ?? []).length === 1 ? '' : 's'} managed by the CMS.`}
          </p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-deep"
        >
          <Plus size={16} /> Add {config.singular.toLowerCase()}
        </button>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-line bg-mist/40 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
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
                <td colSpan={config.columns.length + 1} className="px-5 py-12 text-center text-muted">
                  Nothing here yet. Click "Add {config.singular.toLowerCase()}" to create the first one.
                </td>
              </tr>
            ) : (
              (data ?? []).map((record) => (
                <tr key={record.id} className="border-b border-line transition-colors last:border-0 hover:bg-mist/30">
                  {config.columns.map((col) => (
                    <td key={col.key} className="px-5 py-3.5">
                      <CellValue value={record[col.key]} />
                    </td>
                  ))}
                  <td className="px-5 py-3.5 text-right">
                    <div className="flex justify-end gap-1">
                      <button
                        onClick={() => openEdit(record)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-mist/60 hover:text-navy"
                        aria-label="Edit"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        onClick={() => setDeleting(record)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-danger/10 hover:text-danger"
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
          {config.apiPath === 'blogs' && (
            <BlogIdeasPanel
              key={editing?.id ?? 'new'}
              postId={editing?.id}
              values={formValues}
              onApply={applyIdeas}
            />
          )}
          {formError && <p className="text-sm font-medium text-danger">{formError}</p>}
          <div className="flex justify-end gap-3 border-t border-line pt-4">
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="rounded-lg border border-line-strong px-4 py-2 text-sm font-medium text-deep transition-colors hover:bg-mist/40"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={pending}
              className="rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-paper transition-colors hover:bg-deep disabled:opacity-50"
            >
              {pending ? 'Saving...' : editing ? 'Save changes' : 'Create'}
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
