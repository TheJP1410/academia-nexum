import { cn } from '../../utils/cn';
import { Icon } from './Icon';

interface Props {
  pasos: string[];
  /** Índice del paso actual (0 = primero). */
  actual: number;
  /** Permite volver a pasos ya completados. */
  alElegir?: (indice: number) => void;
  className?: string;
}

/** Indicador de pasos con barra de progreso (formulario de matrícula). */
export function Stepper({ pasos, actual, alElegir, className }: Props) {
  const progreso = ((actual + 1) / pasos.length) * 100;
  return (
    <nav
      aria-label="Progreso del formulario"
      className={cn(
        'flex flex-col gap-gutter-md rounded-lg border border-outline-light bg-cream-dark p-5 sm:p-6',
        className,
      )}
    >
      <ol className="grid gap-gutter-sm" style={{ gridTemplateColumns: `repeat(${pasos.length}, minmax(0, 1fr))` }}>
        {pasos.map((paso, i) => {
          const completado = i < actual;
          const activo = i === actual;
          const clicable = !!alElegir && completado;
          const contenido = (
            <>
              <span
                className={cn(
                  'flex size-7 shrink-0 items-center justify-center rounded-full text-label-sm',
                  activo && 'bg-emerald-deep text-on-emerald-deep',
                  completado && 'bg-primary text-on-primary',
                  !activo && !completado && 'border border-outline-light bg-cream text-muted-light',
                )}
              >
                {completado ? <Icon nombre="check" className="text-[16px]" /> : i + 1}
              </span>
              <span className="hidden truncate sm:inline">{paso}</span>
              <span className="sr-only sm:hidden">{paso}</span>
              {completado && <span className="sr-only"> (completado)</span>}
            </>
          );
          const clases = cn(
            'flex items-center gap-gutter-sm text-left font-label text-label-md',
            activo || completado ? 'text-emerald-deep' : 'text-muted-light',
          );
          return (
            <li key={paso} aria-current={activo ? 'step' : undefined}>
              {clicable ? (
                <button type="button" className={cn(clases, 'hover:underline')} onClick={() => alElegir(i)}>
                  {contenido}
                </button>
              ) : (
                <div className={clases}>{contenido}</div>
              )}
            </li>
          );
        })}
      </ol>
      <div
        className="h-2 w-full overflow-hidden rounded-full border border-outline-light bg-cream"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={pasos.length}
        aria-valuenow={actual + 1}
        aria-label={`Paso ${actual + 1} de ${pasos.length}`}
      >
        <div
          className="h-full bg-primary transition-all duration-surface-enter ease-surface-enter"
          style={{ width: `${progreso}%` }}
        />
      </div>
    </nav>
  );
}
