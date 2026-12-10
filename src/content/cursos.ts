import type { Dato } from './pendiente';
import { silabos } from './silabos';

/** Niveles de profundidad de los sílabos: básico (1.° a 5.°), intermedio (3.° a 5.°), avanzado (4.° y 5.°). */
export type NivelTema = 'basico' | 'intermedio' | 'avanzado';

export interface ContenidoSemana {
  titulo: string;
  nivel: NivelTema;
  detalle: string;
}

export interface SemanaSilabo {
  semana: number;
  /** Unidad o módulo de la semana. */
  tema: string;
  contenidos: ContenidoSemana[];
}

export interface Curso {
  slug: string;
  /** C-04 */
  nombre: string;
  icono: string;
  /** Redactada por Claude Code a pedido del usuario (Q-16, 2026-12-09). */
  descripcion: Dato<string>;
  /** Número de temas del sílabo (Q-07): suma de los contenidos de las 8 semanas. */
  numeroTemas: number;
  silabo: {
    /** Redactado por Claude Code a pedido del usuario (2026-12-09). */
    objetivo: Dato<string>;
    /** Sumilla del PDF del sílabo (Q-07). */
    sumilla: string;
    /** Temario por semana, del PDF del sílabo (Q-07). */
    semanas: SemanaSilabo[];
    /** Nota al pie del temario, si el PDF la trae. */
    nota?: string;
    /** Enlace de Google Drive al PDF del sílabo, si existe. */
    pdf: Dato<string> | null;
  };
}

function curso(
  slug: keyof typeof silabos,
  nombre: string,
  icono: string,
  descripcion: string,
  objetivo: string,
): Curso {
  const { sumilla, semanas, nota } = silabos[slug];
  const numeroTemas = semanas.reduce((total, s) => total + s.contenidos.length, 0);
  return { slug, nombre, icono, descripcion, numeroTemas, silabo: { objetivo, sumilla, semanas, nota, pdf: null } };
}

/** Los 4 cursos del ciclo (C-04), en el orden de la semana (Q-06). */
export const cursos: Curso[] = [
  curso(
    'algebra',
    'Álgebra',
    'function',
    'Expresiones, ecuaciones y funciones: el lenguaje con el que se resuelve casi todo en matemáticas.',
    'Que manejes con seguridad las operaciones algebraicas, las ecuaciones e inecuaciones y las funciones, y que las apliques a problemas tipo examen de admisión.',
  ),
  curso(
    'aritmetica',
    'Aritmética',
    'calculate',
    'Números, razonamiento y problemas del día a día: la base para pensar rápido y sin errores.',
    'Que domines las propiedades de los números y los temas clásicos de aritmética, y que resuelvas problemas con orden, rapidez y precisión.',
  ),
  curso(
    'geometria',
    'Geometría',
    'change_history',
    'Figuras, ángulos y áreas: aprende a ver el problema antes de hacer cuentas.',
    'Que reconozcas y apliques las propiedades de las figuras planas y los sólidos, y que justifiques cada paso al resolver problemas de cálculo de medidas, áreas y volúmenes.',
  ),
  curso(
    'trigonometria',
    'Trigonometría',
    'architecture',
    'Razones, identidades y ecuaciones trigonométricas, explicadas desde cero y con mucha práctica.',
    'Que entiendas las razones trigonométricas, las identidades y sus aplicaciones, y que resuelvas con confianza los problemas de trigonometría del examen de admisión.',
  ),
];

export function buscarCurso(slug: string | undefined): Curso | undefined {
  return cursos.find((c) => c.slug === slug);
}
