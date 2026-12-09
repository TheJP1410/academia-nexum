import 'katex/dist/katex.min.css';
import { useMemo } from 'react';
import { cn } from '../../utils/cn';
import { renderLatex } from '../../utils/latex';

interface Props {
  /** Fórmula en LaTeX, ej. "x^2 + y^2 = r^2". */
  latex: string;
  /** true = ecuación en bloque centrada; false = dentro del texto. */
  bloque?: boolean;
  className?: string;
}

/** Fórmula matemática con KaTeX. Si el LaTeX es inválido muestra un error legible (no rompe la página). */
export function MathText({ latex, bloque, className }: Props) {
  const r = useMemo(() => renderLatex(latex, bloque), [latex, bloque]);

  if (!r.ok) {
    return (
      <span
        role="alert"
        className={cn(
          'rounded-sm border border-error/50 bg-error/5 px-1.5 font-mono text-mono-sm text-error',
          className,
        )}
      >
        Fórmula inválida: {latex}
      </span>
    );
  }

  const Etiqueta = bloque ? 'div' : 'span';
  // KaTeX genera HTML seguro (trust: false); es la forma documentada de insertarlo.
  return (
    <Etiqueta
      className={cn(bloque && 'my-gutter-md overflow-x-auto', className)}
      dangerouslySetInnerHTML={{ __html: r.html }}
    />
  );
}
