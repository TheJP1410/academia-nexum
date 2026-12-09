import { cn } from '../../utils/cn';

interface Props {
  /** Fondo sobre el que va el logo. */
  fondo?: 'oscuro' | 'claro';
  /** Texto pequeño bajo el wordmark (ej. "Intranet Alumno"). */
  subtitulo?: string;
  tamano?: 'sm' | 'md';
  className?: string;
}

/**
 * Logo oficial (PD-19, variante C): versión compacta con π, Σ y la órbita + wordmark "NEXUM".
 * El dibujo se recorta según el tamaño (docs/logo/README.md); el emblema completo está en <Emblema />.
 */
export function Logo({ fondo = 'oscuro', subtitulo, tamano = 'md', className }: Props) {
  const textoColor = fondo === 'oscuro' ? 'text-on-emerald-deep' : 'text-emerald-deep';
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <img
        src="/brand/logo-menu-88.webp"
        srcSet="/brand/logo-menu-88.webp 2x, /brand/logo-menu-132.webp 3x"
        alt=""
        aria-hidden="true"
        width={tamano === 'sm' ? 72 : 90}
        height={tamano === 'sm' ? 32 : 40}
        className={cn('shrink-0 rounded-md', tamano === 'sm' ? 'h-8 w-[72px]' : 'h-10 w-[90px]')}
      />
      <span className="flex flex-col">
        <span
          className={cn(
            'font-headline leading-none tracking-tight',
            tamano === 'sm' ? 'text-title-lg' : 'text-headline-sm',
            textoColor,
          )}
        >
          NEXUM
        </span>
        {subtitulo && (
          <span className={cn('mt-0.5 font-label text-label-sm', fondo === 'oscuro' ? 'text-gold' : 'text-primary')}>
            {subtitulo}
          </span>
        )}
      </span>
    </span>
  );
}

/** Emblema completo (libro, π, Σ, órbita y cinta). Para el login y la portada. */
export function Emblema({ ancho = 240, className }: { ancho?: number; className?: string }) {
  return (
    <img
      src="/brand/emblema-480.webp"
      srcSet="/brand/emblema-480.webp 480w, /brand/emblema-960.webp 960w"
      sizes={`${ancho}px`}
      alt="NEXUM"
      width={ancho}
      height={Math.round((ancho * 984) / 1496)}
      className={cn('h-auto', className)}
      style={{ width: ancho }}
    />
  );
}
