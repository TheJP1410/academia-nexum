import { useId, useRef, type KeyboardEvent, type ReactNode } from 'react';
import { cn } from '../../utils/cn';

export interface PestanaTabs {
  id: string;
  etiqueta: ReactNode;
  contenido: ReactNode;
}

interface Props {
  pestanas: PestanaTabs[];
  activa: string;
  alCambiar: (id: string) => void;
  /** Nombre accesible del grupo de pestañas. */
  titulo: string;
  className?: string;
}

/** Pestañas accesibles (patrón WAI-ARIA): flechas, Inicio y Fin para moverse. */
export function Tabs({ pestanas, activa, alCambiar, titulo, className }: Props) {
  const base = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function alTeclear(e: KeyboardEvent, indice: number) {
    const total = pestanas.length;
    const destino =
      e.key === 'ArrowRight'
        ? (indice + 1) % total
        : e.key === 'ArrowLeft'
          ? (indice - 1 + total) % total
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? total - 1
              : -1;
    if (destino < 0) return;
    e.preventDefault();
    const pestana = pestanas[destino];
    if (!pestana) return;
    alCambiar(pestana.id);
    refs.current[destino]?.focus();
  }

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label={titulo}
        className="flex gap-1 overflow-x-auto rounded-lg border border-outline-light bg-cream-dark p-1"
      >
        {pestanas.map((p, i) => {
          const seleccionada = p.id === activa;
          return (
            <button
              key={p.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              id={`${base}-${p.id}-tab`}
              role="tab"
              type="button"
              aria-selected={seleccionada}
              aria-controls={`${base}-${p.id}-panel`}
              tabIndex={seleccionada ? 0 : -1}
              onClick={() => alCambiar(p.id)}
              onKeyDown={(e) => alTeclear(e, i)}
              className={cn(
                'min-h-10 rounded-md px-4 py-2 font-label text-label-md whitespace-nowrap transition-colors duration-state-change',
                seleccionada ? 'bg-emerald-deep text-on-emerald-deep' : 'text-muted-light hover:bg-cream',
              )}
            >
              {p.etiqueta}
            </button>
          );
        })}
      </div>
      {pestanas.map((p) => (
        <div
          key={p.id}
          id={`${base}-${p.id}-panel`}
          role="tabpanel"
          aria-labelledby={`${base}-${p.id}-tab`}
          hidden={p.id !== activa}
          tabIndex={0}
          className="pt-gutter-lg focus-visible:outline-2"
        >
          {p.contenido}
        </div>
      ))}
    </div>
  );
}
