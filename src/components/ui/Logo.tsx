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
 * Logo PROVISIONAL (decisión C-09): wordmark "NEXUM" en serif +
 * tres nodos conectados en triángulo. Se reemplaza cuando exista el logo oficial (PD-19).
 */
export function Logo({ fondo = 'oscuro', subtitulo, tamano = 'md', className }: Props) {
  const lado = tamano === 'sm' ? 28 : 32;
  const textoColor = fondo === 'oscuro' ? 'text-on-emerald-deep' : 'text-emerald-deep';
  const nodoInterior = fondo === 'oscuro' ? '#0B3D2E' : '#F6F0E1';
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <svg width={lado} height={lado} viewBox="0 0 32 32" fill="none" aria-hidden="true" className="shrink-0">
        <g stroke="#C9A45C" strokeWidth="1.75">
          <line x1="16" y1="5" x2="6" y2="25" />
          <line x1="16" y1="5" x2="26" y2="25" />
          <line x1="6" y1="25" x2="26" y2="25" />
        </g>
        <circle cx="16" cy="5" r="3.2" fill="#2BB673" stroke="#C9A45C" strokeWidth="1.5" />
        <circle cx="6" cy="25" r="3.2" fill={nodoInterior} stroke="#C9A45C" strokeWidth="1.5" />
        <circle cx="26" cy="25" r="3.2" fill={nodoInterior} stroke="#C9A45C" strokeWidth="1.5" />
      </svg>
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
