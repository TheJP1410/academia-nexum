import { cursos } from '../content/cursos';
import { useDatos } from '../intranet/useDatos';
import { obtenerConfiguracion } from '../services/intranet';
import { listar } from './datos';

export const opcionesCurso = cursos.map((c) => ({ valor: c.slug, etiqueta: c.nombre }));

/** Ciclo activo de configuracion/general ('' si aún no está configurado). */
export function useCicloActivo(): { ciclo: string; listo: boolean } {
  const c = useDatos('config', obtenerConfiguracion);
  return { ciclo: c.estado === 'listo' ? (c.datos.cicloActivoId ?? '') : '', listo: c.estado === 'listo' };
}

export interface AlumnoLista {
  id: string;
  nombres: string;
  apellidos: string;
  dni: string;
  estado: 'activo' | 'retirado';
}

/** Alumnos del panel (ficha), ordenados por apellido. */
export function useAlumnos(soloActivos = true) {
  const c = useDatos('admin:alumnos-lista', () =>
    listar<Omit<AlumnoLista, 'id'>>('alumnos').then((l) => l.sort((a, b) => a.apellidos.localeCompare(b.apellidos))),
  );
  if (c.estado !== 'listo') return c;
  return { ...c, datos: soloActivos ? c.datos.filter((a) => a.estado === 'activo') : c.datos };
}

export const nombreAlumno = (a: { nombres: string; apellidos: string }) => `${a.apellidos}, ${a.nombres}`;
