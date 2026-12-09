import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

export interface ColumnaTabla<T> {
  clave: string;
  encabezado: ReactNode;
  celda: (fila: T) => ReactNode;
  /** Alinear a la derecha (cifras). */
  numerica?: boolean;
  className?: string;
}

interface Props<T> {
  columnas: ColumnaTabla<T>[];
  filas: T[];
  claveFila: (fila: T) => string;
  /** Descripción de la tabla para lectores de pantalla. */
  titulo: string;
  /** Se muestra cuando no hay filas. */
  vacio?: ReactNode;
  className?: string;
}

/** Tabla con cabecera esmeralda y scroll horizontal en pantallas pequeñas. */
export function Table<T>({ columnas, filas, claveFila, titulo, vacio, className }: Props<T>) {
  return (
    <div
      className={cn('overflow-x-auto rounded-lg border border-outline-light bg-white', className)}
      role="region"
      aria-label={titulo}
      tabIndex={0}
    >
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">{titulo}</caption>
        <thead>
          <tr className="bg-emerald-deep font-label text-label-md text-on-emerald-deep">
            {columnas.map((c) => (
              <th key={c.clave} scope="col" className={cn('px-4 py-3 whitespace-nowrap', c.numerica && 'text-right')}>
                {c.encabezado}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-outline-light font-body text-body-sm">
          {filas.length === 0 ? (
            <tr>
              <td colSpan={columnas.length} className="px-4 py-8 text-center text-muted-light">
                {vacio ?? 'No hay registros.'}
              </td>
            </tr>
          ) : (
            filas.map((fila) => (
              <tr key={claveFila(fila)} className="even:bg-cream/60">
                {columnas.map((c) => (
                  <td
                    key={c.clave}
                    className={cn('px-4 py-3 align-middle', c.numerica && 'text-right font-mono', c.className)}
                  >
                    {c.celda(fila)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
