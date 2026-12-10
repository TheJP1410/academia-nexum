import type { Grado } from '../schemas/matricula';
/** Documentos que lee la intranet del alumno (docs/03_modelo_de_datos.md). Las fechas ya vienen como Date. */
export type CursoSlug = 'algebra' | 'aritmetica' | 'geometria' | 'trigonometria';

export interface Clase {
  id: string;
  cursoSlug: CursoSlug;
  semana: number;
  titulo: string;
  fecha: Date;
  youtubeId: string;
  duracion?: string;
}

export interface ClaseEnVivo {
  id: string;
  cursoSlug: CursoSlug;
  fechaHora: Date;
  enlace: string;
  titulo?: string;
}

export type TipoMaterial = 'separata' | 'banco' | 'solucionario' | 'formulario' | 'otro';

export interface Material {
  id: string;
  cursoSlug: CursoSlug;
  semana: number;
  tipo: TipoMaterial;
  titulo: string;
  descripcion?: string;
  driveUrl: string;
}

export type Dificultad = 'basica' | 'intermedia' | 'avanzada';

export interface PreguntaBanco {
  id: string;
  cursoSlug: CursoSlug;
  tema: string;
  dificultad: Dificultad;
  enunciado: string;
  alternativas: string[];
  respuesta: number;
  solucion: string;
}

export interface PreguntaSimulacro {
  enunciado: string;
  alternativas: string[];
  cursoSlug: CursoSlug;
}

export interface Simulacro {
  id: string;
  titulo: string;
  fecha: Date;
  disponibleDesde: Date;
  disponibleHasta: Date;
  duracionMin: number;
  resultadosPublicados: boolean;
  preguntas: PreguntaSimulacro[];
}

export interface Intento {
  simulacroId: string;
  respuestas: (number | null)[];
  enviadoEn: Date;
  corregido: boolean;
  puntaje?: number;
  puesto?: number;
  aciertosPorCurso?: Partial<Record<CursoSlug, number>>;
}

export interface Solucionario {
  respuestas: number[];
  soluciones: string[];
}

export interface Nota {
  id: string;
  cursoSlug: CursoSlug;
  evaluacion: string;
  nota: number;
  fecha: Date;
}

export type EstadoAsistencia = 'presente' | 'falta' | 'tardanza';

export interface Asistencia {
  id: string;
  fecha: Date;
  cursoSlug?: CursoSlug;
  estado: EstadoAsistencia;
}

export type EstadoPago = 'pendiente' | 'pagado' | 'vencido';

export interface Pago {
  id: string;
  concepto: string;
  monto: number;
  vence: Date;
  estado: EstadoPago;
  medio?: string;
}

export interface FilaRanking {
  alumnoId: string;
  nombreCorto: string;
  promedio: number;
  puesto: number;
}

export interface Ranking {
  actualizadoEn: Date;
  lista: FilaRanking[];
}

export interface Comunicado {
  id: string;
  titulo: string;
  contenido: string;
  visibleDesde: Date;
}

export interface Configuracion {
  cicloActivoId?: string;
  instruccionesPago?: string;
}

export interface FichaAlumno {
  nombres: string;
  apellidos: string;
  colegio: string;
  grado: Grado;
  universidadObjetivo: string;
  apoderado: { nombre: string; parentesco: string; celular: string; correo: string };
}

/** configuracion/privada: datos de pago visibles solo dentro de la intranet (T-33). */
export interface CuentaPago {
  etiqueta: string;
  valor: string;
}

export interface ConfiguracionPrivada {
  cuentas?: CuentaPago[];
}
