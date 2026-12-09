import { Fragment, type ReactNode } from 'react';
import { MathText } from '../components/ui/MathText';
import { useTituloPagina } from '../hooks/useTituloPagina';
import { cn } from '../utils/cn';

/** Contenedor y encabezado común de las pantallas de la intranet. */
export function Pagina({
  titulo,
  intro,
  acciones,
  children,
  className,
}: {
  titulo: string;
  intro?: ReactNode;
  acciones?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  useTituloPagina(titulo);
  return (
    <div className={cn('mx-auto max-w-contenido px-page-margin py-section-sm md:px-10', className)}>
      <header className="mb-gutter-lg flex flex-wrap items-end justify-between gap-gutter-md">
        <div>
          <h1 className="font-headline text-display-md-mobile md:text-display-md">{titulo}</h1>
          {intro && <div className="mt-gutter-sm max-w-prose text-body-md text-muted-light">{intro}</div>}
        </div>
        {acciones}
      </header>
      {children}
    </div>
  );
}

/** Texto con fórmulas entre $…$ (enunciados, alternativas y soluciones). */
export function TextoConFormulas({ texto, className }: { texto: string; className?: string }) {
  const partes = texto.split(/(\$[^$]+\$)/g).filter(Boolean);
  return (
    <span className={className}>
      {partes.map((p, i) =>
        p.length > 2 && p.startsWith('$') && p.endsWith('$') ? (
          <MathText key={i} latex={p.slice(1, -1)} />
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </span>
  );
}
