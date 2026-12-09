import { esPendiente, textoPendiente, type Dato, type Pendiente } from '../../content/pendiente';
import { cn } from '../../utils/cn';

/**
 * Marca visible de un dato faltante (regla R2).
 * Borde dorado discontinuo + fondo rayado: imposible de confundir con un dato real.
 */
export function PendienteTag({ pendiente, className }: { pendiente: Pendiente; className?: string }) {
  return (
    <mark
      data-pendiente
      title="Dato pendiente: no es información real"
      className={cn(
        'inline rounded-sm border border-dashed border-gold px-1.5 py-0.5 font-mono text-[0.85em] text-on-gold',
        'bg-[repeating-linear-gradient(135deg,#F6E7C1_0_6px,#EBD5A0_6px_12px)]',
        className,
      )}
    >
      {textoPendiente(pendiente)}
    </mark>
  );
}

/** Muestra un dato de contenido: el valor real o, si falta, su PendienteTag. */
export function Texto<T extends string | number>({ valor, className }: { valor: Dato<T>; className?: string }) {
  if (esPendiente(valor)) return <PendienteTag pendiente={valor} className={className} />;
  return <span className={className}>{valor}</span>;
}
