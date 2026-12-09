import type { Dato } from './pendiente';

export interface SemanaSilabo {
  semana: number;
  tema: string;
}

export interface Curso {
  slug: string;
  /** C-04 */
  nombre: string;
  icono: string;
  /** Redactada por Claude Code a pedido del usuario (Q-16, 2026-12-09). */
  descripcion: Dato<string>;
  /** Número de temas (Q-07). null: aún no se publica el temario ("Próximamente"). */
  numeroTemas: Dato<number> | null;
  silabo: {
    /** Redactado por Claude Code a pedido del usuario (2026-12-09). */
    objetivo: Dato<string>;
    /** Temario por semana (Q-07). null: el usuario lo enviará después; se muestra "Próximamente". */
    semanas: Dato<SemanaSilabo[]> | null;
    /** Enlace de Google Drive al PDF del sílabo, si existe. */
    pdf: Dato<string> | null;
  };
}

function curso(slug: string, nombre: string, icono: string, descripcion: string, objetivo: string): Curso {
  return { slug, nombre, icono, descripcion, numeroTemas: null, silabo: { objetivo, semanas: null, pdf: null } };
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
