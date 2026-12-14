import { cursos } from '../content/cursos';
import { useDatos } from '../intranet/useDatos';
import { obtenerConfiguracion } from '../services/intranet';
import { useCursoFijo } from './cursoFijo';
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

interface FilaListaClase {
  nombres: string;
  apellidos: string;
  grado: string;
  activo: boolean;
}

/**
 * Alumnos del panel, ordenados por apellido. En el admin salen de la ficha (alumnos); en el panel docente,
 * de listaClase, que solo tiene nombre y grado (T-47): el DNI queda vacío.
 */
export function useAlumnos(soloActivos = true) {
  const docente = useCursoFijo() !== null;
  const c = useDatos(docente ? 'docente:lista-clase' : 'admin:alumnos-lista', () =>
    (docente
      ? listar<FilaListaClase>('listaClase').then((l) =>
          l.map(({ id, nombres, apellidos, activo }) => ({
            id,
            nombres,
            apellidos,
            dni: '',
            estado: activo ? ('activo' as const) : ('retirado' as const),
          })),
        )
      : listar<Omit<AlumnoLista, 'id'>>('alumnos')
    ).then((l) => l.sort((a, b) => a.apellidos.localeCompare(b.apellidos))),
  );
  if (c.estado !== 'listo') return c;
  return { ...c, datos: soloActivos ? c.datos.filter((a) => a.estado === 'activo') : c.datos };
}

export const nombreAlumno = (a: { nombres: string; apellidos: string }) => `${a.apellidos}, ${a.nombres}`;
