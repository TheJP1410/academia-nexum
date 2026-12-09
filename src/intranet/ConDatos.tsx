import type { ReactNode } from 'react';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { Spinner } from '../components/ui/Spinner';
import { textosIntranet } from '../content/intranet';
import type { EstadoDatos } from './useDatos';

interface Props<T> {
  consulta: EstadoDatos<T>;
  /** Si devuelve true se muestra el estado vacío. */
  esVacio?: (datos: T) => boolean;
  vacio?: { titulo: string; descripcion?: ReactNode; icono?: string };
  children: (datos: T) => ReactNode;
}

/** Estados de carga, error (con Reintentar) y vacío de toda pantalla con datos (docs/05). */
export function ConDatos<T>({ consulta, esVacio, vacio, children }: Props<T>) {
  if (consulta.estado === 'cargando') {
    return (
      <div className="flex justify-center py-section-sm">
        <Spinner etiqueta={textosIntranet.cargando} />
      </div>
    );
  }
  if (consulta.estado === 'error') {
    return (
      <EmptyState
        error
        titulo={textosIntranet.error.titulo}
        descripcion={textosIntranet.error.descripcion}
        accion={
          <Button variante="secondary" icono="refresh" onClick={consulta.recargar}>
            {textosIntranet.error.reintentar}
          </Button>
        }
      />
    );
  }
  if (esVacio?.(consulta.datos)) {
    return (
      <EmptyState
        icono={vacio?.icono}
        titulo={vacio?.titulo ?? textosIntranet.vacio}
        descripcion={vacio?.descripcion}
      />
    );
  }
  return <>{children(consulta.datos)}</>;
}
