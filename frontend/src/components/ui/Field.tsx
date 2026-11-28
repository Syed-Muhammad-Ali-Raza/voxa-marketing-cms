import { cn } from '../../lib/cn';
import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';

const labelClass = 'mb-2 block font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted';

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function TextField({ label, className, id, ...rest }: TextFieldProps) {
  return (
    <label className="block" htmlFor={id}>
      <span className={labelClass}>{label}</span>
      <input id={id} className={cn('field-input', className)} {...rest} />
    </label>
  );
}

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  rows?: number;
}

export function TextArea({ label, className, rows = 4, ...rest }: TextAreaProps) {
  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      <textarea rows={rows} className={cn('field-input resize-y', className)} {...rest} />
    </label>
  );
}
