import { cn } from '../../utils/cn';

/**
 * Fondos decorativos reutilizables (docs/06_guia_de_estilo.md §4).
 * Todos son aria-hidden y no capturan clics. Se colocan dentro de un
 * contenedor con `relative overflow-hidden`.
 */

interface PropsFondo {
  /** Fondo de la sección: define el color de los trazos. */
  sobre?: 'oscuro' | 'claro';
  className?: string;
}

/** Cuadrícula sutil de papel milimetrado. */
export function FondoCuadricula({ sobre = 'oscuro', className }: PropsFondo) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0',
        sobre === 'oscuro' ? 'bg-math-grid-dark' : 'bg-math-grid-light',
        className,
      )}
    />
  );
}

const FORMULAS = [
  { texto: 'x² + y² = r²', clase: 'top-[12%] left-[6%] rotate-[-6deg]' },
  { texto: 'sen²θ + cos²θ = 1', clase: 'top-[22%] right-[8%] rotate-[4deg]' },
  { texto: 'π · √2', clase: 'bottom-[18%] left-[12%] rotate-[3deg]' },
  { texto: 'a² + b² = c²', clase: 'bottom-[10%] right-[14%] rotate-[-4deg]' },
  { texto: 'Σ n = n(n+1)/2', clase: 'top-[55%] left-[44%] rotate-[-2deg] hidden md:block' },
];

/** Fórmulas tenues dispersas (identidades matemáticas genéricas, no contenido del curso). */
export function FondoFormulas({ sobre = 'oscuro', className }: PropsFondo) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 select-none', className)}>
      {FORMULAS.map((f) => (
        <span
          key={f.texto}
          className={cn(
            'absolute font-mono text-mono-sm md:text-body-lg',
            sobre === 'oscuro' ? 'text-gold/15' : 'text-emerald-deep/10',
            f.clase,
          )}
        >
          {f.texto}
        </span>
      ))}
    </div>
  );
}

// Nodos y conexiones de la red (coordenadas en un lienzo 400×300).
const NODOS: [number, number][] = [
  [40, 60],
  [130, 30],
  [220, 80],
  [320, 40],
  [370, 140],
  [280, 170],
  [180, 150],
  [90, 180],
  [30, 260],
  [150, 260],
  [260, 250],
  [360, 270],
];
const ENLACES: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 2],
  [2, 6],
  [6, 1],
  [6, 7],
  [7, 0],
  [7, 8],
  [8, 9],
  [9, 6],
  [9, 10],
  [10, 5],
  [10, 11],
  [11, 4],
  [5, 6],
];

/** Red de nodos dorados (motivo "nexo"). */
export function RedDeNodos({ sobre = 'oscuro', className }: PropsFondo) {
  const opacidad = sobre === 'oscuro' ? 0.35 : 0.22;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      className={cn('pointer-events-none absolute inset-0 h-full w-full', className)}
    >
      <g stroke="#C9A45C" strokeWidth="0.8" opacity={opacidad}>
        {ENLACES.map(([a, b]) => {
          const p = NODOS[a]!;
          const q = NODOS[b]!;
          return <line key={`${a}-${b}`} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} />;
        })}
      </g>
      <g fill="#C9A45C" opacity={opacidad + 0.2}>
        {NODOS.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 3.2 : 2.2} />
        ))}
      </g>
    </svg>
  );
}
