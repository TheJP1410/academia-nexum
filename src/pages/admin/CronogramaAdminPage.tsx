import { AvisoSinCiclo } from '../../admin/comunes';
import { opcionesCurso, useCicloActivo } from '../../admin/ganchos';
import { Crud } from '../../admin/Crud';
import { aInputFechaHora, deInputFechaHora } from '../../admin/utiles';
import { fechaHoraCorta, nombreCurso } from '../../intranet/formato';

interface Evento {
  cicloId: string;
  fecha: Date;
  tipo: 'clase' | 'simulacro' | 'asesoria' | 'hito';
  cursoSlug?: string;
  titulo: string;
  descripcion?: string;
}

const TIPOS = [
  { valor: 'clase', etiqueta: 'Clase' },
  { valor: 'simulacro', etiqueta: 'Simulacro' },
  { valor: 'asesoria', etiqueta: 'Asesoría' },
  { valor: 'hito', etiqueta: 'Hito (inicio, cierre…)' },
];

/** Eventos del cronograma público. */
export default function CronogramaAdminPage() {
  const { ciclo, listo } = useCicloActivo();
  return (
    <Crud<Evento>
      titulo="Cronograma"
      intro={
        <>
          <AvisoSinCiclo ciclo={ciclo} listo={listo} />
          Eventos del calendario del ciclo.
        </>
      }
      coleccion="eventosCronograma"
      etiquetaNuevo="Agregar evento"
      campos={[
        { clave: 'titulo', etiqueta: 'Título', obligatorio: true, ancho: true },
        { clave: 'tipo', etiqueta: 'Tipo', tipo: 'select', opciones: TIPOS, obligatorio: true },
        { clave: 'fecha', etiqueta: 'Fecha y hora (Lima)', tipo: 'fechaHora', obligatorio: true },
        { clave: 'cursoSlug', etiqueta: 'Curso (opcional)', tipo: 'select', opciones: opcionesCurso },
        { clave: 'descripcion', etiqueta: 'Descripción (opcional)', tipo: 'textarea' },
      ]}
      nuevo={() => ({ titulo: '', tipo: 'clase', fecha: '', cursoSlug: '', descripcion: '' })}
      deDocumento={(d) => ({
        titulo: d.titulo,
        tipo: d.tipo,
        fecha: aInputFechaHora(d.fecha),
        cursoSlug: d.cursoSlug ?? '',
        descripcion: d.descripcion ?? '',
      })}
      aDocumento={(v, previo) => {
        const f = deInputFechaHora(String(v.fecha));
        if (!f) return 'Revisa la fecha y hora.';
        const cicloId = previo?.cicloId ?? ciclo;
        if (!cicloId) return 'Configura primero el ciclo activo.';
        return {
          cicloId,
          titulo: String(v.titulo).trim(),
          tipo: v.tipo,
          fecha: f,
          ...(v.cursoSlug ? { cursoSlug: v.cursoSlug } : {}),
          ...(String(v.descripcion).trim() ? { descripcion: String(v.descripcion).trim() } : {}),
        };
      }}
      ordenar={(a, b) => a.fecha.getTime() - b.fecha.getTime()}
      columnas={[
        { clave: 'fecha', encabezado: 'Fecha', celda: (d) => fechaHoraCorta(d.fecha) },
        { clave: 'tipo', encabezado: 'Tipo', celda: (d) => TIPOS.find((t) => t.valor === d.tipo)?.etiqueta ?? d.tipo },
        { clave: 'titulo', encabezado: 'Título', celda: (d) => d.titulo },
        { clave: 'curso', encabezado: 'Curso', celda: (d) => (d.cursoSlug ? nombreCurso(d.cursoSlug) : '—') },
      ]}
    />
  );
}
