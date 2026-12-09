import { useId, useState, type ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { Icon } from './Icon';

export interface ItemAccordion {
  id: string;
  titulo: ReactNode;
  contenido: ReactNode;
}

interface Props {
  items: ItemAccordion[];
  /** Solo un panel abierto a la vez. */
  unico?: boolean;
  /** Ids abiertos al inicio. */
  abiertosInicio?: string[];
  className?: string;
}

/** Acordeón accesible (FAQ): botones con aria-expanded y paneles con role="region". */
export function Accordion({ items, unico = true, abiertosInicio = [], className }: Props) {
  const base = useId();
  const [abiertos, setAbiertos] = useState<string[]>(abiertosInicio);

  function alternar(id: string) {
    setAbiertos((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      return unico ? [id] : [...prev, id];
    });
  }

  return (
    <div className={cn('flex flex-col gap-gutter-md', className)}>
      {items.map((item) => {
        const abierto = abiertos.includes(item.id);
        const idBoton = `${base}-${item.id}-boton`;
        const idPanel = `${base}-${item.id}-panel`;
        return (
          <div
            key={item.id}
            className={cn(
              'rounded-lg border bg-cream p-5 text-on-cream transition-colors duration-state-change',
              abierto ? 'border-gold' : 'border-outline-light',
            )}
          >
            <h3>
              <button
                id={idBoton}
                type="button"
                aria-expanded={abierto}
                aria-controls={idPanel}
                onClick={() => alternar(item.id)}
                className="flex w-full items-center justify-between gap-gutter-md text-left font-title text-title-md"
              >
                <span>{item.titulo}</span>
                <Icon
                  nombre="expand_more"
                  className={cn(
                    'text-emerald-deep transition-transform duration-surface-enter ease-surface-enter',
                    abierto && 'rotate-180',
                  )}
                />
              </button>
            </h3>
            <div
              id={idPanel}
              role="region"
              aria-labelledby={idBoton}
              hidden={!abierto}
              className="mt-3 border-t border-outline-light pt-3 text-body-md text-muted-light"
            >
              {item.contenido}
            </div>
          </div>
        );
      })}
    </div>
  );
}
