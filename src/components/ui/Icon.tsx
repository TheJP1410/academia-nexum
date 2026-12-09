import { cn } from '../../utils/cn';

interface Props {
  /** Nombre del ícono de Material Symbols Outlined (ej. "menu_book"). */
  nombre: string;
  className?: string;
  /** Relleno del ícono (FILL 1). */
  relleno?: boolean;
}

/** Ícono decorativo. Si transmite información, acompáñalo de texto visible o aria-label en el control. */
export function Icon({ nombre, className, relleno }: Props) {
  return (
    <span
      aria-hidden="true"
      className={cn('material-symbols-outlined shrink-0 select-none', className)}
      style={relleno ? { fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24" } : undefined}
    >
      {nombre}
    </span>
  );
}
