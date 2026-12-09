import type { horarios } from '../content/landing';
import { cn } from '../utils/cn';
import { Texto } from './ui/PendienteTag';
import { esPendiente } from '../content/pendiente';

/** Qué se hace cada día de la semana (Q-06). */
export function HorarioSemanal({ dias, className }: { dias: (typeof horarios)['cursosPorDia']; className?: string }) {
  if (esPendiente(dias)) return <Texto valor={dias} />;
  return (
    <dl className={cn('grid grid-cols-[auto_1fr] gap-x-gutter-md gap-y-1 text-body-sm', className)}>
      {dias.map((d) => (
        <div key={d.dia} className="contents">
          <dt className="font-label text-label-md text-muted-light">{d.dia}</dt>
          <dd>{d.actividad}</dd>
        </div>
      ))}
    </dl>
  );
}
