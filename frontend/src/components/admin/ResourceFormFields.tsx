import type { FieldConfig } from '../../types';
import { cn } from '../../lib/cn';

interface Props {
  fields: FieldConfig[];
  values: Record<string, unknown>;
  onChange: (name: string, value: unknown) => void;
}

const inputClass = 'field-input';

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
                className="h-4 w-4 rounded border-line-strong accent-navy"
              />
              <span className="text-sm font-medium text-deep">{field.label}</span>
            </label>
          );
        }

        if (field.type === 'textarea' || field.type === 'lines') {
          return (
            <label key={field.name} className="block">
              <span className="mb-1.5 block font-mono text-xs font-medium text-muted">{field.label}</span>
              <textarea
                rows={field.rows ?? 4}
                value={String(value ?? '')}
                onChange={(e) => onChange(field.name, e.target.value)}
                placeholder={field.placeholder}
                className={cn(inputClass, 'resize-y')}
              />
              {field.type === 'lines' && (
                <span className="mt-1 block font-mono text-[11px] text-muted">One feature per line</span>
              )}
            </label>
          );
        }

        return (
          <label key={field.name} className="block">
            <span className="mb-1.5 block font-mono text-xs font-medium text-muted">{field.label}</span>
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
