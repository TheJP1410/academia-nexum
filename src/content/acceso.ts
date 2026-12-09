/** Textos del acceso a la intranet (Fase 5). Mensajes neutros: no revelan si un correo existe. */

export const mensajesAcceso = {
  credenciales: 'Correo o contraseña incorrectos.',
  demasiadosIntentos: 'Demasiados intentos. Espera unos minutos e inténtalo de nuevo.',
  sinConexion: 'No se pudo conectar. Revisa tu conexión e inténtalo de nuevo.',
  sinAcceso: 'Tu cuenta no tiene acceso a la intranet. Si crees que es un error, comunícate con la academia.',
  inactivo: 'Tu acceso a la intranet está suspendido. Comunícate con la academia.',
  desconocido: 'No se pudo iniciar sesión. Inténtalo de nuevo.',
  recuperarEnviado:
    'Si el correo está registrado, te enviamos un enlace para crear una nueva contraseña. Revisa también la carpeta de spam.',
  recuperarError: 'No se pudo enviar el correo. Revisa tu conexión e inténtalo de nuevo.',
  sesionCerrada: 'Cerraste sesión.',
} as const;

export type MotivoError = Exclude<keyof typeof mensajesAcceso, 'recuperarEnviado' | 'recuperarError' | 'sesionCerrada'>;
