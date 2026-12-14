/** Textos del panel docente (T-47). */
export const textosDocente = {
  inicio: {
    saludo: 'Hola',
    tuCurso: 'Tu curso:',
    verSilabo: 'Ver el sílabo de tu curso',
    privacidad:
      'Solo ves el nombre y el grado de los alumnos. Los demás datos (DNI, apoderado, pagos) los maneja la administración.',
    accesos: [
      {
        ruta: 'clases',
        icono: 'video_library',
        titulo: 'Clases',
        texto: 'Sube las clases grabadas (YouTube no listado) y programa las clases en vivo (Google Meet).',
      },
      {
        ruta: 'material',
        icono: 'folder_open',
        titulo: 'Material',
        texto: 'Agrega separatas y otros PDF con su enlace de Google Drive.',
      },
      { ruta: 'notas', icono: 'grading', titulo: 'Notas', texto: 'Registra las notas de tus evaluaciones (0 a 20).' },
      { ruta: 'asistencia', icono: 'fact_check', titulo: 'Asistencia', texto: 'Marca la asistencia de cada clase.' },
    ],
  },
  sinCurso: {
    titulo: 'Tu cuenta aún no tiene un curso asignado',
    descripcion: 'Pídele al administrador que te asigne tu curso en Admin → Docentes → Accesos al panel.',
  },
} as const;

/** Admin → Docentes → Accesos al panel (T-47). */
export const textosAccesos = {
  titulo: 'Accesos al panel',
  intro:
    'Cada docente entra con su correo y ve solo su curso: clases, material, notas y asistencia. De los alumnos ve solo el nombre y el grado. Un administrador también puede dictar un curso.',
  darAcceso: 'Dar acceso',
  sincronizar: 'Actualizar lista de alumnos',
  ayudaCorreo: 'Le llegará un correo para crear su contraseña.',
  avisoAdmin:
    'Un administrador ve y cambia todo el panel admin, incluidos los datos de los alumnos y apoderados. Dale este rol solo a quien corresponda.',
  avisoPropio: 'Es tu propia cuenta: no puedes quitarte el rol de administrador ni desactivarte.',
  errorCorreoExiste:
    'Ese correo ya tiene una cuenta. Si es un admin o docente, edítalo en esta lista; si es de un alumno, usa otro correo. No se guardó nada.',
  guardado: 'Cambios guardados. Si la persona tiene el panel abierto, verá los cambios al volver a entrar.',
  creado: (correo: string) => `Cuenta creada. Enviamos a ${correo} el correo para crear su contraseña.`,
  reenviado: (correo: string) => `Enviamos a ${correo} el correo para crear o cambiar su contraseña.`,
  sincronizado: (n: number) => `Lista de alumnos actualizada para los docentes (${n} alumnos).`,
} as const;
