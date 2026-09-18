import type { FieldConfig } from '../../types';
import { cn } from '../../lib/cn';

interface Props {
  fields: FieldConfig[];
  values: Record<string, unknown>;
  onChange: (name: string, value: unknown) => void;
}

const inputClass =
  'w-full rounded-lg border border-zinc-300 px-3 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20';

export function ResourceFormFields({ fields, values, onChange }: Props) {
  return (
    <div className="space-y-4">
      {fields.map((field) => {
        const value = values[field.name];

        if (field.type === 'checkbox') {
          return (
            <label key={field.name} className="flex cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                checked={Boolean(value)}
                onChange={(e) => onChange(field.name, e.target.checked)}
                className="h-4 w-4 rounded border-zinc-300 accent-violet-600"
              />
              <span className="text-sm font-medium text-zinc-700">{field.label}</span>
            </label>
          );
        }

        if (field.type === 'textarea' || field.type === 'lines') {
          return (
            <label key={field.name} className="block">
              <span className="mb-1.5 block text-sm font-medium text-zinc-700">{field.label}</span>
              <textarea
                rows={field.rows ?? 4}
                value={String(value ?? '')}
                onChange={(e) => onChange(field.name, e.target.value)}
                placeholder={field.placeholder}
                className={cn(inputClass, 'resize-y')}
              />
              {field.type === 'lines' && (
                <span className="mt-1 block text-xs text-zinc-400">One feature per line</span>
              )}
            </label>
          );
        }

        return (
          <label key={field.name} className="block">
            <span className="mb-1.5 block text-sm font-medium text-zinc-700">{field.label}</span>
            <input
              type={field.type === 'number' ? 'number' : 'text'}
              value={String(value ?? '')}
              onChange={(e) => onChange(field.name, field.type === 'number' ? Number(e.target.value) : e.target.value)}
              placeholder={field.placeholder}
              required={field.required}
              className={inputClass}
            />
          </label>
        );
      })}
    </div>
  );
}