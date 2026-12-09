import { useEffect, useId, useRef, type ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { Icon } from './Icon';

interface Props {
  abierto: boolean;
  alCerrar: () => void;
  titulo: ReactNode;
  children: ReactNode;
  /** Botones del pie (ej. Cancelar / Confirmar). */
  acciones?: ReactNode;
  tamano?: 'sm' | 'md' | 'lg';
}

const ANCHOS = { sm: 'max-w-md', md: 'max-w-xl', lg: 'max-w-3xl' };

/**
 * Diálogo modal sobre <dialog> nativo: el navegador atrapa el foco,
 * cierra con Esc y devuelve el foco al elemento que lo abrió.
 */
export function Modal({ abierto, alCerrar, titulo, children, acciones, tamano = 'md' }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const idTitulo = useId();

  useEffect(() => {
    const dialogo = ref.current;
    if (!dialogo) return;
    if (abierto && !dialogo.open) dialogo.showModal?.();
    if (!abierto && dialogo.open) dialogo.close?.();
  }, [abierto]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={idTitulo}
      onClose={alCerrar}
      onClick={(e) => {
        // Clic en el fondo (fuera del contenido) cierra el diálogo.
        if (e.target === ref.current) alCerrar();
      }}
      className={cn(
        'm-auto w-[calc(100%-2rem)] rounded-lg border border-outline-light bg-cream p-0 text-on-cream shadow-2xl',
        'backdrop:bg-emerald-deep/60 backdrop:backdrop-blur-sm',
        ANCHOS[tamano],
      )}
    >
      <div className="flex max-h-[85dvh] flex-col">
        <header className="flex items-start justify-between gap-gutter-md border-b border-outline-light p-5 sm:p-gutter-lg">
          <h2 id={idTitulo} className="font-headline text-headline-sm">
            {titulo}
          </h2>
          <button
            type="button"
            onClick={alCerrar}
            aria-label="Cerrar"
            className="-m-1 rounded-full p-1 text-muted-light transition-colors duration-state-change hover:bg-cream-dark hover:text-on-cream"
          >
            <Icon nombre="close" />
          </button>
        </header>
        <div className="overflow-y-auto p-5 sm:p-gutter-lg">{children}</div>
        {acciones && (
          <footer className="flex flex-wrap justify-end gap-gutter-sm border-t border-outline-light p-5 sm:px-gutter-lg">
            {acciones}
          </footer>
        )}
      </div>
    </dialog>
  );
}
