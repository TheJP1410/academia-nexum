import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { Icon } from './Icon';

interface Props {
  etiqueta: string;
  valor: ReactNode;
  icono?: string;
  nota?: ReactNode;
  className?: string;
}

/** Tarjeta de métrica (KPIs de la intranet y el admin). */
export function StatCard({ etiqueta, valor, icono, nota, className }: Props) {
  return (
    <div className={cn('flex flex-col gap-2 rounded-lg border border-outline-light bg-cream-dark p-5', className)}>
      <div className="flex items-center justify-between gap-gutter-sm">
        <span className="font-label text-label-md text-muted-light">{etiqueta}</span>
        {icono && <Icon nombre={icono} className="text-emerald-deep" />}
      </div>
      <p className="font-mono text-mono-lg text-emerald-deep">{valor}</p>
      {nota && <span className="font-body text-label-sm text-muted-light">{nota}</span>}
    </div>
  );
}
