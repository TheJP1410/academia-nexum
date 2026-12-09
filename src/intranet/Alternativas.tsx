import { useId } from 'react';
import { cn } from '../utils/cn';
import { TextoConFormulas } from './comunes';
import { LETRAS } from './formato';

interface Props {
  alternativas: string[];
  elegida: number | null;
  alElegir?: (i: number) => void;
  /** Con corrección: marca la correcta en verde y la elegida incorrecta en rojo. */
  correcta?: number;
  deshabilitado?: boolean;
  etiqueta: string;
}

/** Alternativas A–E como grupo de radios accesible. */
export function Alternativas({ alternativas, elegida, alElegir, correcta, deshabilitado, etiqueta }: Props) {
  const nombre = useId();
  return (
    <fieldset className="space-y-2" disabled={deshabilitado}>
      <legend className="sr-only">{etiqueta}</legend>
      {alternativas.map((a, i) => {
        const esCorrecta = correcta !== undefined && i === correcta;
        const esError = correcta !== undefined && elegida === i && i !== correcta;
        return (
          <label
            key={i}
            className={cn(
              'flex cursor-pointer items-center gap-3 rounded-md border px-4 py-3 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold',
              elegida === i ? 'border-primary bg-primary/10' : 'border-outline-light bg-cream hover:border-gold',
              esCorrecta && 'border-primary bg-primary/15',
              esError && 'border-error bg-error/10',
              deshabilitado && 'cursor-default',
            )}
          >
            <input
              type="radio"
              name={nombre}
              className="sr-only"
              checked={elegida === i}
              onChange={() => alElegir?.(i)}
            />
            <span
              aria-hidden="true"
              className={cn(
                'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-label text-label-md',
                elegida === i || esCorrecta ? 'border-primary bg-primary text-on-primary' : 'border-outline-light',
                esError && 'border-error bg-error text-on-error',
              )}
            >
              {LETRAS[i]}
            </span>
            <TextoConFormulas texto={a} />
          </label>
        );
      })}
    </fieldset>
  );
}
