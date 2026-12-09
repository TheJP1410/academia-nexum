import { PENDIENTE, type Dato } from './pendiente';
import { datosLegales } from './sitio';

/**
 * Textos legales: BORRADORES (PT-12, PT-13). Deben revisarse con asesoría legal (M14)
 * y con los datos de Q-04 antes del lanzamiento. Solo describen lo que el sistema hace de verdad
 * (docs/03_modelo_de_datos.md, decisión T-08); lo demás queda PENDIENTE.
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

export const politicaPrivacidad: DocumentoLegal = {
  titulo: 'Política de privacidad',
  version: 'borrador-2026-12-08',
  secciones: [
    {
      titulo: 'Responsable del tratamiento',
      parrafos: [
        ['Razón social: ', datosLegales.razonSocial],
        ['RUC: ', datosLegales.ruc],
        ['Domicilio: ', datosLegales.domicilio],
      ],
    },
    {
      titulo: 'Datos que recopilamos',
      parrafos: [
        [
          'En la solicitud de matrícula: nombres, apellidos, DNI, fecha de nacimiento, colegio y grado del alumno; nombre, parentesco, DNI, celular y correo del padre, madre o apoderado; turno y universidad objetivo.',
        ],
        [
          'Si el alumno se matricula: su cuenta de acceso a la intranet y los registros académicos que genera la academia (notas, asistencia, resultados de simulacros y estado de pagos).',
        ],
        ['En el Libro de Reclamaciones: los datos que exige la normativa para registrar el reclamo o la queja.'],
      ],
    },
    {
      titulo: 'Finalidad',
      parrafos: [[PENDIENTE('finalidades del tratamiento, con revisión legal (PT-12, M14)')]],
    },
    {
      titulo: 'Datos de menores de edad',
      parrafos: [[PENDIENTE('tratamiento y consentimiento para datos de menores de edad, con revisión legal (M14)')]],
    },
    {
      titulo: 'Dónde se guardan los datos',
      parrafos: [
        [
          'Los datos se guardan en Cloud Firestore (Google Firebase), en servidores de la región southamerica-west1 (Santiago de Chile). El acceso está restringido por reglas de seguridad: cada alumno ve solo su información y solo el personal administrador de la academia ve los datos de matrícula.',
        ],
      ],
    },
    {
      titulo: 'Plazo de conservación',
      parrafos: [[PENDIENTE('plazo de conservación de los datos (M14)')]],
    },
    {
      titulo: 'Tus derechos',
      parrafos: [
        [
          'Puedes ejercer tus derechos de acceso, rectificación, cancelación y oposición (Ley N.º 29733, Ley de Protección de Datos Personales) escribiendo a: ',
          datosLegales.correoReclamos,
        ],
      ],
    },
  ],
};

export const terminosCondiciones: DocumentoLegal = {
  titulo: 'Términos y condiciones',
  version: 'borrador-2026-12-08',
  secciones: [
    {
      titulo: 'Proveedor del servicio',
      parrafos: [
        ['Razón social: ', datosLegales.razonSocial],
        ['RUC: ', datosLegales.ruc],
      ],
    },
    {
      titulo: 'Servicio',
      parrafos: [[PENDIENTE('descripción del servicio educativo y sus condiciones (PT-13, M14)')]],
    },
    {
      titulo: 'Matrícula y pagos',
      parrafos: [[PENDIENTE('condiciones de matrícula, pagos y devoluciones (PT-13, Q-02)')]],
    },
    {
      titulo: 'Uso de la intranet',
      parrafos: [[PENDIENTE('reglas de uso de la cuenta y del material (PT-13, M14)')]],
    },
    {
      titulo: 'Propiedad intelectual',
      parrafos: [[PENDIENTE('derechos sobre clases grabadas y material (PT-13, M14)')]],
    },
    {
      titulo: 'Reclamos',
      parrafos: [['Puedes registrar un reclamo o una queja en nuestro Libro de Reclamaciones virtual.']],
    },
  ],
};
