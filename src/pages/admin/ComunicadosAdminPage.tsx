import { SiNo } from '../../admin/comunes';
import { Crud } from '../../admin/Crud';
import { aInputFechaHora, deInputFechaHora } from '../../admin/utiles';
import { fechaHoraCorta } from '../../intranet/formato';
import type { Comunicado } from '../../intranet/tipos';

/** Comunicados para todos los alumnos (T-29). Se pueden programar con "Visible desde". */
export default function ComunicadosAdminPage() {
  return (
    <Crud<Omit<Comunicado, 'id'> & { publicadoEn: Date; destinatarios: string }>
      titulo="Comunicados"
      intro="Los alumnos los ven en la intranet desde la fecha indicada. No se envían por correo ni WhatsApp."
      coleccion="comunicados"
      etiquetaNuevo="Nuevo comunicado"
      campos={[
        { clave: 'titulo', etiqueta: 'Título', obligatorio: true, ancho: true },
        { clave: 'contenido', etiqueta: 'Contenido', tipo: 'textarea', obligatorio: true },
        {
          clave: 'visibleDesde',
          etiqueta: 'Visible desde (Lima)',
          tipo: 'fechaHora',
          obligatorio: true,
          ayuda: 'Para publicarlo ya, deja la fecha y hora actuales.',
        },
      ]}
      nuevo={() => ({ titulo: '', contenido: '', visibleDesde: aInputFechaHora(new Date()) })}
      deDocumento={(d) => ({ titulo: d.titulo, contenido: d.contenido, visibleDesde: aInputFechaHora(d.visibleDesde) })}
      aDocumento={(v, previo) => {
        const visible = deInputFechaHora(String(v.visibleDesde));
        if (!visible) return 'Revisa la fecha de publicación.';
        return {
          titulo: String(v.titulo).trim(),
          contenido: String(v.contenido).trim(),
          destinatarios: 'todos',
          publicadoEn: previo?.publicadoEn ?? new Date(),
          visibleDesde: visible,
        };
      }}
      ordenar={(a, b) => b.visibleDesde.getTime() - a.visibleDesde.getTime()}
      columnas={[
        { clave: 'titulo', encabezado: 'Título', celda: (d) => d.titulo },
        { clave: 'visible', encabezado: 'Visible desde', celda: (d) => fechaHoraCorta(d.visibleDesde) },
        {
          clave: 'estado',
          encabezado: 'Publicado',
          celda: (d) => <SiNo valor={d.visibleDesde <= new Date()} no="Programado" />,
        },
      ]}
    />
  );
}
