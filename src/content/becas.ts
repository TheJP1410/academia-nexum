/**
 * Concurso de becas, edición inauguración (T-46). Datos del flyer y del post de Instagram que entregó el usuario
 * el 2026-12-13. El examen evalúa los mismos temas del sílabo de cada curso (dato del usuario).
 * Pasada la fecha del examen, quitar esta sección o cambiarla por los resultados.
 */
export const concursoBecas = {
  etiqueta: 'Edición inauguración',
  avisoHero: 'Concurso de becas gratis: sábado 27 de diciembre',
  titulo: 'Concurso de becas',
  bajada:
    'Por la apertura de NEXUM, pon a prueba tu talento en un examen 100% gratuito y llévate una beca para el Verano NEXUM 2027.',
  premios: [
    { puesto: '1.er puesto', premio: 'Beca 100%' },
    { puesto: '2.º puesto', premio: 'Semibeca (50%)' },
  ],
  datos: [
    { icono: 'calendar_month', etiqueta: 'Fecha', valor: 'Sábado 27 de diciembre de 2026' },
    { icono: 'schedule', etiqueta: 'Hora', valor: 'De 10:00 a. m. a 12:00 p. m.' },
    { icono: 'videocam', etiqueta: 'Modalidad', valor: 'Virtual, por Google Meet' },
    { icono: 'payments', etiqueta: 'Costo', valor: 'Inscripción 100% gratis' },
    { icono: 'school', etiqueta: 'Dirigido a', valor: 'Estudiantes de secundaria, de 1.º a 5.º' },
  ],
  temario: 'Entran Álgebra, Aritmética, Geometría y Trigonometría. Los temas son los mismos del sílabo de cada curso:',
  formulario: 'https://forms.gle/f9SHyxqTyP4TRXEJ8',
  textoFormulario: 'Inscríbete gratis',
  aviso: 'Te inscribes con un formulario de Google. Los cupos son limitados.',
  flyerAlt:
    'Flyer del concurso de becas NEXUM, edición inauguración: 1.er puesto beca 100%, 2.º puesto semibeca 50%. Examen virtual el sábado 27 de diciembre de 10:00 a. m. a 12:00 p. m., inscripción gratis.',
} as const;
