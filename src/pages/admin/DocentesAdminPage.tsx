import { SiNo } from '../../admin/comunes';
import { opcionesCurso } from '../../admin/ganchos';
import { Crud } from '../../admin/Crud';
import { nombreCurso } from '../../intranet/formato';

interface Docente {
  nombre: string;
  cursoSlug: string;
  formacion: string;
  fotoUrl?: string;
  publicado: boolean;
  autorizacionPublicacion: boolean;
}

/** Docentes. Solo se publican en el sitio con su autorización (Q-08). */
export default function DocentesAdminPage() {
  return (
    <Crud<Docente>
      titulo="Docentes"
      intro="Para mostrar un docente en el sitio público necesitas su autorización (marca ambas casillas)."
      coleccion="docentes"
      etiquetaNuevo="Agregar docente"
      campos={[
        { clave: 'nombre', etiqueta: 'Nombre', obligatorio: true },
        { clave: 'cursoSlug', etiqueta: 'Curso', tipo: 'select', opciones: opcionesCurso, obligatorio: true },
        { clave: 'formacion', etiqueta: 'Formación', tipo: 'textarea' },
        { clave: 'autorizacionPublicacion', etiqueta: 'Autorizó publicar su nombre y datos', tipo: 'bool' },
        { clave: 'publicado', etiqueta: 'Mostrar en el sitio público', tipo: 'bool' },
      ]}
      nuevo={() => ({ nombre: '', cursoSlug: '', formacion: '', autorizacionPublicacion: false, publicado: false })}
      deDocumento={(d) => ({
        nombre: d.nombre,
        cursoSlug: d.cursoSlug,
        formacion: d.formacion,
        autorizacionPublicacion: d.autorizacionPublicacion,
        publicado: d.publicado,
      })}
      aDocumento={(v, previo) => {
        if (v.publicado === true && v.autorizacionPublicacion !== true)
          return 'No se puede publicar sin la autorización del docente (Q-08).';
        return {
          nombre: String(v.nombre).trim(),
          cursoSlug: v.cursoSlug,
          formacion: String(v.formacion).trim(),
          autorizacionPublicacion: v.autorizacionPublicacion === true,
          publicado: v.publicado === true,
          ...(previo?.fotoUrl ? { fotoUrl: previo.fotoUrl } : {}),
        };
      }}
      ordenar={(a, b) => a.cursoSlug.localeCompare(b.cursoSlug)}
      columnas={[
        { clave: 'nombre', encabezado: 'Nombre', celda: (d) => d.nombre },
        { clave: 'curso', encabezado: 'Curso', celda: (d) => nombreCurso(d.cursoSlug) },
        { clave: 'aut', encabezado: 'Autorización', celda: (d) => <SiNo valor={d.autorizacionPublicacion} /> },
        { clave: 'pub', encabezado: 'Publicado', celda: (d) => <SiNo valor={d.publicado} /> },
      ]}
    />
  );
}
