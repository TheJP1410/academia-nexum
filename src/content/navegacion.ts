/**
 * Menús de navegación (textos de la interfaz, no datos del negocio).
 * Las anclas de la landing (#nosotros, #cursos…) se crean en la Fase 3.
 */

export interface EnlaceNav {
  etiqueta: string;
  /** Ruta interna o ancla de la landing ("/#cursos"). */
  a: string;
}

export interface EnlacePanel extends EnlaceNav {
  icono: string;
  /** true = solo activo con la ruta exacta (índices de zona). */
  exacto?: boolean;
}

export const navPublica: EnlaceNav[] = [
  { etiqueta: 'Inicio', a: '/' },
  { etiqueta: 'Nosotros', a: '/#nosotros' },
  { etiqueta: 'Cursos', a: '/#cursos' },
  { etiqueta: 'Cronograma', a: '/cronograma' },
  { etiqueta: 'Material', a: '/#material' },
  { etiqueta: 'Docentes', a: '/#docentes' },
  { etiqueta: 'Preguntas frecuentes', a: '/#preguntas' },
  { etiqueta: 'Contacto', a: '/#contacto' },
];

export const footerEnlaces: EnlaceNav[] = [
  { etiqueta: 'Nosotros', a: '/#nosotros' },
  { etiqueta: 'Cursos', a: '/#cursos' },
  { etiqueta: 'Cronograma', a: '/cronograma' },
  { etiqueta: 'Docentes', a: '/#docentes' },
  { etiqueta: 'Preguntas frecuentes', a: '/#preguntas' },
];

export const footerLegal: EnlaceNav[] = [
  { etiqueta: 'Política de privacidad', a: '/politica-de-privacidad' },
  { etiqueta: 'Términos y condiciones', a: '/terminos-y-condiciones' },
];

/** Descripción del footer basada solo en datos confirmados (C-02). El texto de Stitch está pendiente (PT-11). */
export const footerDescripcion = 'Academia de matemáticas 100% virtual · Perú';

export const navAlumno: EnlacePanel[] = [
  { etiqueta: 'Inicio', a: '/intranet', icono: 'home', exacto: true },
  { etiqueta: 'Mis cursos', a: '/intranet/cursos', icono: 'auto_stories' },
  { etiqueta: 'Clases grabadas', a: '/intranet/clases', icono: 'play_circle' },
  { etiqueta: 'Material', a: '/intranet/material', icono: 'folder_open' },
  { etiqueta: 'Banco de preguntas', a: '/intranet/banco-de-preguntas', icono: 'quiz' },
  { etiqueta: 'Simulacros', a: '/intranet/simulacros', icono: 'assignment_turned_in' },
  { etiqueta: 'Notas y progreso', a: '/intranet/notas', icono: 'bar_chart' },
  { etiqueta: 'Asistencia', a: '/intranet/asistencia', icono: 'event_available' },
  { etiqueta: 'Ranking', a: '/intranet/ranking', icono: 'emoji_events' },
  { etiqueta: 'Pagos', a: '/intranet/pagos', icono: 'payments' },
  { etiqueta: 'Comunicados', a: '/intranet/comunicados', icono: 'campaign' },
  { etiqueta: 'Mi perfil', a: '/intranet/perfil', icono: 'person' },
];

export const navDocente: EnlacePanel[] = [
  { etiqueta: 'Inicio', a: '/docente', icono: 'home', exacto: true },
  { etiqueta: 'Clases', a: '/docente/clases', icono: 'video_library' },
  { etiqueta: 'Material', a: '/docente/material', icono: 'folder_open' },
  { etiqueta: 'Notas', a: '/docente/notas', icono: 'grading' },
  { etiqueta: 'Asistencia', a: '/docente/asistencia', icono: 'fact_check' },
];

/** Enlaces para cambiar de panel cuando un admin también es docente (T-47). */
export const enlacePanelDocente: EnlacePanel = { etiqueta: 'Mi panel docente', a: '/docente', icono: 'co_present' };
export const enlacePanelAdmin: EnlacePanel = {
  etiqueta: 'Panel admin',
  a: '/admin',
  icono: 'admin_panel_settings',
  exacto: true,
};

export const navAdmin: EnlacePanel[] = [
  { etiqueta: 'Dashboard', a: '/admin', icono: 'dashboard', exacto: true },
  { etiqueta: 'Matrículas', a: '/admin/matriculas', icono: 'how_to_reg' },
  { etiqueta: 'Alumnos', a: '/admin/alumnos', icono: 'groups' },
  { etiqueta: 'Docentes', a: '/admin/docentes', icono: 'school' },
  { etiqueta: 'Cursos y sílabos', a: '/admin/cursos', icono: 'auto_stories' },
  { etiqueta: 'Cronograma', a: '/admin/cronograma', icono: 'calendar_month' },
  { etiqueta: 'Clases', a: '/admin/clases', icono: 'video_library' },
  { etiqueta: 'Material', a: '/admin/material', icono: 'folder_open' },
  { etiqueta: 'Notas', a: '/admin/notas', icono: 'grading' },
  { etiqueta: 'Asistencia', a: '/admin/asistencia', icono: 'fact_check' },
  { etiqueta: 'Banco de preguntas', a: '/admin/banco-de-preguntas', icono: 'quiz' },
  { etiqueta: 'Simulacros', a: '/admin/simulacros', icono: 'assignment' },
  { etiqueta: 'Pagos', a: '/admin/pagos', icono: 'payments' },
  { etiqueta: 'Comunicados', a: '/admin/comunicados', icono: 'campaign' },
  { etiqueta: 'Noticias', a: '/admin/noticias', icono: 'newspaper' },
  { etiqueta: 'Reclamaciones', a: '/admin/reclamaciones', icono: 'menu_book' },
  { etiqueta: 'Mensajes', a: '/admin/mensajes', icono: 'mail' },
  { etiqueta: 'Reportes', a: '/admin/reportes', icono: 'analytics' },
  { etiqueta: 'Configuración', a: '/admin/configuracion', icono: 'settings' },
];
