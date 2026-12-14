/**
 * Mapa de rutas de NEXUM (docs/05_pantallas_y_rutas.md).
 * Solo metadatos (sin componentes) para que cualquier zona pueda importarlo
 * sin romper el code splitting.
 */
export interface RutaInfo {
  /** Ruta relativa a la zona ('' = índice de la zona). */
  path: string;
  titulo: string;
  /** Fase en que se implementa la pantalla. */
  fase: number;
  /** Ejemplo navegable para rutas con parámetros. */
  ejemplo?: string;
}

export const ZONA_PUBLICA = '/';
export const ZONA_ALUMNO = '/intranet';
export const ZONA_ADMIN = '/admin';
export const ZONA_DOCENTE = '/docente';

export const rutasPublicas: RutaInfo[] = [
  { path: '', titulo: 'Inicio', fase: 3 },
  { path: 'matricula', titulo: 'Matrícula', fase: 4 },
  { path: 'cursos/:slug', titulo: 'Sílabo del curso', fase: 3, ejemplo: 'cursos/algebra' },
  { path: 'cronograma', titulo: 'Cronograma', fase: 3 },
  { path: 'libro-de-reclamaciones', titulo: 'Libro de Reclamaciones', fase: 4 },
  { path: 'politica-de-privacidad', titulo: 'Política de privacidad', fase: 3 },
  { path: 'terminos-y-condiciones', titulo: 'Términos y condiciones', fase: 3 },
  { path: 'login', titulo: 'Acceso a la intranet', fase: 3 },
  { path: 'recuperar-contrasena', titulo: 'Recuperar contraseña', fase: 5 },
];

export const rutasAlumno: RutaInfo[] = [
  { path: '', titulo: 'Inicio', fase: 6 },
  { path: 'cursos', titulo: 'Mis cursos', fase: 6 },
  { path: 'cursos/:slug', titulo: 'Detalle del curso', fase: 6, ejemplo: 'cursos/algebra' },
  { path: 'clases', titulo: 'Clases grabadas', fase: 6 },
  { path: 'material', titulo: 'Material académico', fase: 6 },
  { path: 'banco-de-preguntas', titulo: 'Banco de preguntas', fase: 6 },
  { path: 'simulacros', titulo: 'Simulacros', fase: 6 },
  { path: 'simulacros/:id', titulo: 'Simulacro en línea', fase: 6, ejemplo: 'simulacros/demo' },
  {
    path: 'simulacros/:id/resultados',
    titulo: 'Resultados del simulacro',
    fase: 6,
    ejemplo: 'simulacros/demo/resultados',
  },
  { path: 'notas', titulo: 'Notas y progreso', fase: 6 },
  { path: 'asistencia', titulo: 'Asistencia', fase: 6 },
  { path: 'ranking', titulo: 'Ranking', fase: 6 },
  { path: 'pagos', titulo: 'Pagos', fase: 6 },
  { path: 'comunicados', titulo: 'Comunicados', fase: 6 },
  { path: 'perfil', titulo: 'Mi perfil', fase: 6 },
];

export const rutasAdmin: RutaInfo[] = [
  { path: '', titulo: 'Dashboard', fase: 7 },
  { path: 'matriculas', titulo: 'Matrículas', fase: 7 },
  { path: 'alumnos', titulo: 'Alumnos', fase: 7 },
  { path: 'docentes', titulo: 'Docentes', fase: 7 },
  { path: 'cursos', titulo: 'Cursos y sílabos', fase: 7 },
  { path: 'cronograma', titulo: 'Cronograma', fase: 7 },
  { path: 'clases', titulo: 'Clases grabadas y en vivo', fase: 7 },
  { path: 'material', titulo: 'Material', fase: 7 },
  { path: 'notas', titulo: 'Notas', fase: 7 },
  { path: 'asistencia', titulo: 'Asistencia', fase: 7 },
  { path: 'banco-de-preguntas', titulo: 'Banco de preguntas', fase: 7 },
  { path: 'simulacros', titulo: 'Simulacros', fase: 7 },
  { path: 'pagos', titulo: 'Pagos', fase: 7 },
  { path: 'comunicados', titulo: 'Comunicados', fase: 7 },
  { path: 'noticias', titulo: 'Noticias', fase: 7 },
  { path: 'reclamaciones', titulo: 'Reclamaciones', fase: 7 },
  { path: 'mensajes', titulo: 'Mensajes de contacto', fase: 7 },
  { path: 'reportes', titulo: 'Reportes', fase: 7 },
  { path: 'configuracion', titulo: 'Configuración', fase: 7 },
];

/** Panel docente (T-47): cada docente trabaja solo con su curso. */
export const rutasDocente: RutaInfo[] = [
  { path: '', titulo: 'Inicio', fase: 8 },
  { path: 'clases', titulo: 'Clases de mi curso', fase: 8 },
  { path: 'material', titulo: 'Material de mi curso', fase: 8 },
  { path: 'notas', titulo: 'Notas de mi curso', fase: 8 },
  { path: 'asistencia', titulo: 'Asistencia de mi curso', fase: 8 },
];

/** Une la zona con la ruta relativa: ('/intranet', 'notas') → '/intranet/notas'. */
export function rutaCompleta(zona: string, ruta: RutaInfo): string {
  const destino = ruta.ejemplo ?? ruta.path;
  if (zona === '/') return `/${destino}`;
  return destino ? `${zona}/${destino}` : zona;
}
