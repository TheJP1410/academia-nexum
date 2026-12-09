import { SiNo } from '../../admin/comunes';
import { Crud } from '../../admin/Crud';
import { aInputFecha, deInputFecha } from '../../admin/utiles';
import { fecha } from '../../intranet/formato';

interface Noticia {
  titulo: string;
  resumen: string;
  contenido: string;
  fecha: Date;
  publicada: boolean;
}

/** Noticias públicas (aparecen en la landing cuando están publicadas). */
export default function NoticiasAdminPage() {
  return (
    <Crud<Noticia>
      titulo="Noticias"
      intro="Noticias públicas del sitio. Solo se muestran las marcadas como publicadas."
      coleccion="noticias"
      etiquetaNuevo="Nueva noticia"
      campos={[
        { clave: 'titulo', etiqueta: 'Título', obligatorio: true, ancho: true },
        { clave: 'resumen', etiqueta: 'Resumen', obligatorio: true, ancho: true },
        { clave: 'contenido', etiqueta: 'Contenido', tipo: 'textarea', obligatorio: true },
        { clave: 'fecha', etiqueta: 'Fecha', tipo: 'fecha', obligatorio: true },
        { clave: 'publicada', etiqueta: 'Publicada', tipo: 'bool' },
      ]}
      nuevo={() => ({ titulo: '', resumen: '', contenido: '', fecha: aInputFecha(new Date()), publicada: false })}
      deDocumento={(d) => ({ ...d, fecha: aInputFecha(d.fecha) })}
      aDocumento={(v) => {
        const f = deInputFecha(String(v.fecha));
        if (!f) return 'Revisa la fecha.';
        return {
          titulo: String(v.titulo).trim(),
          resumen: String(v.resumen).trim(),
          contenido: String(v.contenido).trim(),
          fecha: f,
          publicada: v.publicada === true,
        };
      }}
      ordenar={(a, b) => b.fecha.getTime() - a.fecha.getTime()}
      columnas={[
        { clave: 'titulo', encabezado: 'Título', celda: (d) => d.titulo },
        { clave: 'fecha', encabezado: 'Fecha', celda: (d) => fecha(d.fecha) },
        { clave: 'pub', encabezado: 'Publicada', celda: (d) => <SiNo valor={d.publicada} /> },
      ]}
    />
  );
}
