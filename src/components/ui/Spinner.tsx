import { cn } from '../../utils/cn';

interface Props {
  tamano?: 'sm' | 'md' | 'lg';
  /** Texto para lectores de pantalla. Vacío = decorativo (ej. dentro de un botón con aria-busy). */
  etiqueta?: string;
  className?: string;
}

const TAMANOS = { sm: 'size-4 border-2', md: 'size-6 border-2', lg: 'size-10 border-[3px]' };

export function Spinner({ tamano = 'md', etiqueta = 'Cargando…', className }: Props) {
  return (
    <span role={etiqueta ? 'status' : undefined} className={cn('inline-flex items-center', className)}>
      <span
        aria-hidden="true"
        className={cn('animate-spin rounded-full border-current border-t-transparent', TAMANOS[tamano])}
      />
      {etiqueta && <span className="sr-only">{etiqueta}</span>}
    </span>
  );
}
