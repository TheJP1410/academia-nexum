import { useId, type InputHTMLAttributes, type ReactNode, type Ref } from 'react';
import { cn } from '../../utils/cn';

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  /** Puede contener enlaces (ej. "Acepto la política de privacidad"). */
  etiqueta: ReactNode;
  error?: string;
  ref?: Ref<HTMLInputElement>;
};

export function Checkbox({ etiqueta, error, id, className, ...resto }: Props) {
  const autoId = useId();
  const campoId = id ?? autoId;
  return (
    <div className={cn('flex flex-col gap-gutter-xs', className)}>
      <div className="flex items-start gap-3">
        <input
          id={campoId}
          type="checkbox"
          className="mt-0.5 size-5 shrink-0 cursor-pointer rounded-sm border-outline-light accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${campoId}-error` : undefined}
          {...resto}
        />
        <label htmlFor={campoId} className="cursor-pointer text-body-sm text-on-cream-dark">
          {etiqueta}
        </label>
      </div>
      {error && (
        <p id={`${campoId}-error`} role="alert" className="pl-8 text-body-sm text-error">
          {error}
        </p>
      )}
    </div>
  );
}
