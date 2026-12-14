import type { Dato } from './pendiente';
import { datosLegales } from './sitio';

/**
 * Textos legales (PT-12, PT-13). Los redactó Claude Code a pedido del usuario (2026-12-09) con los datos de
 * Q-02 a Q-11. Solo describen lo que el sistema hace de verdad (docs/03_modelo_de_datos.md, T-08).
 * No reemplazan una revisión legal: se recomienda revisarlos con un abogado o contador (M14).
 * Si cambian, sube `version`: se guarda con cada solicitud de matrícula.
 */

/** Fragmento de párrafo: texto fijo o dato pendiente. */
export type Parrafo = Dato<string>[];

export interface SeccionLegal {
  titulo: string;
  parrafos: Parrafo[];
}

export interface DocumentoLegal {
  titulo: string;
  /** Se guarda con cada solicitud de matrícula (`versionPrivacidad`) para trazar el consentimiento. */
  version: string;
  secciones: SeccionLegal[];
}

const proveedor: Parrafo[] = [
  ['Nombre comercial: ', datosLegales.nombreComercial],
  ['Responsable: ', datosLegales.responsable],
  ...(datosLegales.ruc ? [['RUC: ', datosLegales.ruc] as Parrafo] : []),
  ['Domicilio: ', datosLegales.domicilio],
  ['Correo: ', datosLegales.correoReclamos],
];

export const politicaPrivacidad: DocumentoLegal = {
  titulo: 'Política de privacidad',
  version: '2026-12-13',
  secciones: [
    {
      titulo: 'Responsable del tratamiento',
      parrafos: [
        ...proveedor,
        [
          'NEXUM es una academia de matemáticas 100% virtual que, por ahora, funciona a cargo de una persona natural y no cuenta con RUC. Toda comunicación sobre tus datos se atiende por el correo indicado.',
        ],
      ],
    },
    {
      titulo: 'Datos que recopilamos',
      parrafos: [
        [
          'En la solicitud de matrícula: nombres, apellidos, DNI, fecha de nacimiento, colegio y grado del alumno; nombre, parentesco, DNI, celular y correo del padre, madre o apoderado; turno y universidad objetivo.',
        ],
        [
          'Si el alumno se matricula: su cuenta de acceso a la intranet (correo del alumno) y los registros académicos que genera la academia (notas, asistencia, respuestas y resultados de exámenes y simulacros, y estado de pagos).',
        ],
        ['En el formulario de contacto: tu nombre, tu correo, tu celular y tu mensaje.'],
        ['En el Libro de Reclamaciones: los datos que exige la normativa para registrar el reclamo o la queja.'],
      ],
    },
    {
      titulo: 'Para qué usamos tus datos',
      parrafos: [
        ['Usamos los datos solo para:'],
        ['• Revisar la solicitud de matrícula y comunicarnos con el alumno y su apoderado.'],
        [
          '• Crear la cuenta del alumno y darle acceso a la intranet: clases en vivo, grabaciones, material, exámenes y comunicados.',
        ],
        [
          '• Registrar notas, asistencia y resultados, y publicar el ranking del ciclo, que muestra solo el nombre y la inicial del apellido.',
        ],
        ['• Controlar los pagos y enviar recordatorios.'],
        ['• Responder mensajes de contacto, reclamos, quejas y solicitudes sobre datos personales.'],
        [
          'No vendemos ni cedemos tus datos a terceros y no los usamos para publicidad. Solo los compartimos si una autoridad competente lo exige conforme a ley.',
        ],
      ],
    },
    {
      titulo: 'Datos de menores de edad',
      parrafos: [
        [
          'Muchos de nuestros alumnos son menores de edad. Por eso, si el alumno es menor, la solicitud de matrícula debe enviarla o autorizarla su padre, madre o apoderado, quien da el consentimiento para el tratamiento de los datos al marcar la casilla de aceptación.',
        ],
        [
          'Solo pedimos los datos necesarios para el servicio educativo. El padre, madre o apoderado puede ejercer en nombre del menor los derechos descritos en esta política.',
        ],
      ],
    },
    {
      titulo: 'Dónde se guardan los datos y quién los ve',
      parrafos: [
        [
          'Los datos se guardan en Cloud Firestore (Google Firebase), en servidores de la región southamerica-west1 (Santiago de Chile). El acceso está restringido por reglas de seguridad: cada alumno ve solo su información y solo el personal administrador de la academia ve los datos de matrícula y de todos los alumnos. Cada docente ve únicamente el nombre y el grado de los alumnos, para registrar las notas y la asistencia de su curso; no ve el DNI, el colegio, los datos del apoderado ni los pagos.',
        ],
        [
          'Para dar el servicio usamos herramientas de Google: Firebase (sitio web, cuentas y base de datos), Google Meet (clases en vivo), YouTube con videos no listados (clases grabadas) y Google Drive (separatas). Google trata los datos como proveedor de estos servicios, según sus propias políticas. Esto implica que los datos pueden alojarse fuera del Perú.',
        ],
        [
          'El sitio usa el almacenamiento de tu navegador para mantener tu sesión iniciada y guardar el avance de un examen mientras lo rindes, y reCAPTCHA de Google para protegerse de robots. No usamos cookies de publicidad.',
        ],
      ],
    },
    {
      titulo: 'Plazo de conservación',
      parrafos: [
        ['• Solicitudes de matrícula no aprobadas y mensajes de contacto: hasta 3 meses después de recibidos.'],
        [
          '• Datos del alumno matriculado (cuenta, notas, asistencia, resultados y pagos): mientras dure el ciclo y hasta 1 año después de terminado, para atender consultas y constancias de pago.',
        ],
        ['• Reclamos y quejas: el plazo mínimo que exige la normativa de protección al consumidor.'],
        [
          'Pasados esos plazos, los datos se eliminan. Puedes pedir que se eliminen antes, salvo los que debamos conservar por ley.',
        ],
      ],
    },
    {
      titulo: 'Tus derechos',
      parrafos: [
        [
          'Puedes ejercer tus derechos de acceso, rectificación, cancelación y oposición (Ley N.º 29733, Ley de Protección de Datos Personales, y su reglamento) escribiendo a: ',
          datosLegales.correoReclamos,
          '. Indica tu nombre, el del alumno si eres su apoderado, y qué solicitas. Responderemos en los plazos que establece la ley.',
        ],
        [
          'Si consideras que no atendimos tu solicitud, puedes acudir a la Autoridad Nacional de Protección de Datos Personales del Ministerio de Justicia y Derechos Humanos.',
        ],
      ],
    },
    {
      titulo: 'Cambios en esta política',
      parrafos: [
        [
          'Si cambiamos esta política, publicaremos la nueva versión en esta página con su fecha. Cada solicitud de matrícula guarda la versión que se aceptó.',
        ],
      ],
    },
  ],
};

export const terminosCondiciones: DocumentoLegal = {
  titulo: 'Términos y condiciones',
  version: '2026-12-09',
  secciones: [
    {
      titulo: 'Proveedor del servicio',
      parrafos: proveedor,
    },
    {
      titulo: 'El servicio',
      parrafos: [
        [
          'NEXUM ofrece clases de reforzamiento de matemáticas (Álgebra, Aritmética, Geometría y Trigonometría) 100% virtuales, como base para un ciclo preuniversitario.',
        ],
        [
          'El ciclo Verano NEXUM 2027 va del 4 de enero al 20 de febrero de 2027. Las clases son en vivo por Google Meet, de lunes a viernes de 9:00 a. m. a 2:00 p. m., con receso de 11:20 a 11:40 a. m.: de lunes a jueves, teoría de un curso por día; el viernes, práctica de resolución de ejercicios de cada curso (1 hora y 10 minutos por curso). Los sábados se rinde un simulacro. El alumno tiene acceso a una intranet con clases grabadas, separatas, banco de preguntas, notas, asistencia y comunicados.',
        ],
        [
          'Las fechas y horarios pueden ajustarse por causas justificadas; cualquier cambio se avisa con anticipación en la intranet. No se entrega certificado ni constancia de estudios. NEXUM no garantiza el ingreso a ninguna universidad: el resultado depende del esfuerzo de cada alumno.',
        ],
      ],
    },
    {
      titulo: 'Matrícula y pagos',
      parrafos: [
        [
          'La matrícula se solicita con el formulario de esta web. Si el alumno es menor de edad, la solicitud la envía o autoriza su padre, madre o apoderado. La academia revisa la solicitud y, al aprobarla, crea la cuenta del alumno.',
        ],
        [
          'El pago es mensual y se realiza al inicio de cada mes. Los montos y las fechas de pago se informan al confirmar la matrícula y figuran en la intranet. Se puede pagar por transferencia bancaria, Yape o Plin, enviando el comprobante por WhatsApp.',
        ],
        [
          'Si un pago no se realiza a tiempo, la academia puede suspender el acceso a la intranet y a las clases hasta que se regularice.',
        ],
        [
          'Devoluciones: si el alumno se retira antes del inicio de clases (4 de enero de 2027), se devuelve el 100 % de lo pagado. Una vez iniciado un mes de clases, no se devuelve el pago de ese mes. Para solicitar una devolución, escribe al correo indicado arriba.',
        ],
      ],
    },
    {
      titulo: 'Uso de la intranet y de las clases',
      parrafos: [
        [
          '• La cuenta es personal e intransferible. No compartas tu contraseña ni los enlaces de las clases, los videos o las separatas.',
        ],
        [
          '• Cada examen y simulacro se rinde de forma individual y una sola vez. Copiar o hacer que otra persona lo rinda invalida el resultado.',
        ],
        ['• En las clases en vivo se espera un trato respetuoso con docentes y compañeros.'],
        [
          '• Si una cuenta se usa en contra de estas reglas, la academia puede suspenderla, previo aviso al alumno y a su apoderado.',
        ],
      ],
    },
    {
      titulo: 'Propiedad intelectual',
      parrafos: [
        [
          'Las clases, grabaciones, separatas, preguntas y solucionarios son de NEXUM y de sus docentes. Se entregan solo para el estudio personal del alumno matriculado: no está permitido grabarlos, descargarlos para distribuirlos, publicarlos ni venderlos.',
        ],
      ],
    },
    {
      titulo: 'Datos personales',
      parrafos: [['El tratamiento de los datos se rige por nuestra Política de privacidad.']],
    },
    {
      titulo: 'Reclamos',
      parrafos: [
        [
          'Puedes registrar un reclamo o una queja en nuestro Libro de Reclamaciones virtual o escribir al correo indicado arriba.',
        ],
      ],
    },
    {
      titulo: 'Cambios y ley aplicable',
      parrafos: [
        [
          'Si estos términos cambian, publicaremos la nueva versión en esta página con su fecha. Se rigen por las leyes del Perú.',
        ],
      ],
    },
  ],
};
