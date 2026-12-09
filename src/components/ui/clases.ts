import { cn } from '../../utils/cn';

export type VarianteBoton = 'primary' | 'secondary' | 'outline' | 'ghost' | 'gold' | 'danger';
export type TamanoBoton = 'sm' | 'md' | 'lg';

const BASE_BOTON =
  'inline-flex items-center justify-center gap-gutter-sm rounded-lg font-label whitespace-nowrap transition-colors duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-60';

const VARIANTES_BOTON: Record<VarianteBoton, string> = {
  // Botón principal (sobre claro u oscuro).
  primary: 'bg-primary text-on-primary shadow-sm hover:bg-emerald-bright hover:text-on-emerald-bright',
  // Secundario sobre fondo oscuro: vidrio con borde dorado.
  secondary: 'border border-gold bg-emerald-glass text-on-emerald-glass hover:bg-gold hover:text-on-gold',
  // Secundario sobre fondo claro.
  outline: 'border border-outline-light bg-white text-on-cream hover:border-primary hover:text-primary',
  ghost: 'text-primary hover:bg-cream-dark',
  gold: 'bg-gold text-on-gold hover:bg-emerald-deep hover:text-on-emerald-deep',
  danger: 'bg-error text-on-error hover:bg-on-cream',
};

const TAMANOS_BOTON: Record<TamanoBoton, string> = {
  sm: 'min-h-9 px-3 py-1.5 text-label-md',
  md: 'min-h-11 px-5 py-2.5 text-label-lg',
  lg: 'min-h-12 px-6 py-3.5 text-label-lg',
};

export function clasesBoton({
  variante = 'primary',
  tamano = 'md',
  anchoCompleto,
  className,
}: {
  variante?: VarianteBoton;
  tamano?: TamanoBoton;
  anchoCompleto?: boolean;
  className?: string;
}) {
  return cn(BASE_BOTON, VARIANTES_BOTON[variante], TAMANOS_BOTON[tamano], anchoCompleto && 'w-full', className);
}

/** Clases comunes de los controles de formulario (Input, Select, Textarea). */
export function clasesControl(error?: boolean, className?: string) {
  return cn(
    'w-full rounded-lg border bg-white px-4 py-3 text-body-md text-on-cream placeholder:text-muted-light/70',
    'transition-colors duration-state-change focus:outline-none focus:ring-2',
    'disabled:cursor-not-allowed disabled:bg-cream disabled:text-muted-light',
    error
      ? 'border-error focus:border-error focus:ring-error'
      : 'border-outline-light focus:border-primary focus:ring-primary',
    className,
  );
}

/** Atributos ARIA para el control dentro de un Field. */
export function ariaCampo(id: string, error?: string, ayuda?: string) {
  return {
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `${id}-error` : ayuda ? `${id}-ayuda` : undefined,
  } as const;
}
