import { PENDIENTE, type Dato } from './pendiente';

export interface SemanaSilabo {
  semana: number;
  tema: string;
}

export interface Curso {
  slug: string;
  /** C-04 */
  nombre: string;
  icono: string;
  /** Texto de Stitch sin aprobar (PT-05). */
  descripcion: Dato<string>;
  /** Número de temas (Q-07). */
  numeroTemas: Dato<number>;
  silabo: {
    objetivo: Dato<string>;
    semanas: Dato<SemanaSilabo[]>;
    /** Enlace de Google Drive al PDF del sílabo, si existe. */
    pdf: Dato<string> | null;
  };
}

function curso(slug: string, nombre: string, icono: string): Curso {
  return {
    slug,
    nombre,
    icono,
    descripcion: PENDIENTE(`descripción del curso de ${nombre} (PT-05)`),
    numeroTemas: PENDIENTE(`número de temas de ${nombre} (Q-07)`),
    silabo: {
      objetivo: PENDIENTE(`objetivo del curso de ${nombre} (Q-07)`),
      semanas: PENDIENTE(`temario semana por semana de ${nombre} (Q-07)`),
      pdf: null,
    },
  };
}

/** Los 4 cursos del ciclo (C-04). */
export const cursos: Curso[] = [
  curso('algebra', 'Álgebra', 'function'),
  curso('aritmetica', 'Aritmética', 'calculate'),
  curso('geometria', 'Geometría', 'change_history'),
  curso('trigonometria', 'Trigonometría', 'architecture'),
];

export function buscarCurso(slug: string | undefined): Curso | undefined {
  return cursos.find((c) => c.slug === slug);
}
