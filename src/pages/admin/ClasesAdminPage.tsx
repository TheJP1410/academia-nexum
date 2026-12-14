import { useState } from 'react';
import { AvisoSinCiclo } from '../../admin/comunes';
import { useCursoFijo } from '../../admin/cursoFijo';
import { opcionesCurso, useCicloActivo } from '../../admin/ganchos';
import { Crud } from '../../admin/Crud';
import {
  aInputFecha,
  aInputFechaHora,
  deInputFecha,
  deInputFechaHora,
  esEnlaceMeet,
  extraerYoutubeId,
} from '../../admin/utiles';
import { Tabs } from '../../components/ui/Tabs';
import { Pagina } from '../../intranet/comunes';
import { TURNO_MATRICULA } from '../../content/formularios';
import { fecha, fechaHoraCorta, nombreCurso } from '../../intranet/formato';
import type { Clase, ClaseEnVivo } from '../../intranet/tipos';

/** Clases grabadas (YouTube "No listado") y clases en vivo (Google Meet, Q-01). */
export default function ClasesAdminPage() {
  const [pestana, setPestana] = useState('grabadas');
  const { ciclo, listo } = useCicloActivo();
  // Panel docente (T-47): solo su curso; el curso no se elige.
  const cursoFijo = useCursoFijo();
  const filtro = cursoFijo ? { campo: 'cursoSlug', valor: cursoFijo } : undefined;
  const campoCurso = cursoFijo
    ? []
    : [{ clave: 'cursoSlug', etiqueta: 'Curso', tipo: 'select' as const, opciones: opcionesCurso, obligatorio: true }];
  const columnaCurso = cursoFijo
    ? []
    : [{ clave: 'curso', encabezado: 'Curso', celda: (d: { cursoSlug: string }) => nombreCurso(d.cursoSlug) }];

  const grabadas = (
    <Crud<Omit<Clase, 'id'>>
      titulo="Clases grabadas"
      intro='Pega el enlace del video de YouTube (visibilidad "No listado" y con inserción permitida).'
      coleccion="clases"
      incrustado
      etiquetaNuevo="Agregar clase grabada"
      filtro={filtro}
      campos={[
        ...campoCurso,
        { clave: 'semana', etiqueta: 'Semana', tipo: 'numero', obligatorio: true },
        { clave: 'titulo', etiqueta: 'Título', obligatorio: true, ancho: true },
        {
          clave: 'enlace',
          etiqueta: 'Enlace de YouTube',
          obligatorio: true,
          ancho: true,
          ayuda: 'Ej.: https://youtu.be/…',
        },
        { clave: 'fecha', etiqueta: 'Fecha de la clase', tipo: 'fecha', obligatorio: true },
        { clave: 'duracion', etiqueta: 'Duración (opcional)', ayuda: 'Ej.: 1 h 30 min' },
      ]}
      nuevo={() => ({
        cursoSlug: cursoFijo ?? '',
        semana: '1',
        titulo: '',
        enlace: '',
        fecha: aInputFecha(new Date()),
        duracion: '',
      })}
      deDocumento={(d) => ({
        cursoSlug: d.cursoSlug,
        semana: String(d.semana),
        titulo: d.titulo,
        enlace: `https://youtu.be/${d.youtubeId}`,
        fecha: aInputFecha(d.fecha),
        duracion: d.duracion ?? '',
      })}
      aDocumento={(v, previo) => {
        const youtubeId = extraerYoutubeId(String(v.enlace));
        if (!youtubeId) return 'El enlace de YouTube no es válido.';
        const f = deInputFecha(String(v.fecha));
        const semana = Number(v.semana);
        if (!f || !Number.isInteger(semana) || semana < 1 || semana > 30)
          return 'Revisa la fecha y la semana (1 a 30).';
        const cicloId = (previo as { cicloId?: string } | undefined)?.cicloId ?? ciclo;
        if (!cicloId) return 'Configura primero el ciclo activo.';
        return {
          cicloId,
          cursoSlug: cursoFijo ?? v.cursoSlug,
          semana,
          titulo: String(v.titulo).trim(),
          fecha: f,
          youtubeId,
          ...(String(v.duracion).trim() ? { duracion: String(v.duracion).trim() } : {}),
        };
      }}
      ordenar={(a, b) => b.fecha.getTime() - a.fecha.getTime()}
      columnas={[
        ...columnaCurso,
        { clave: 'sem', encabezado: 'Semana', numerica: true, celda: (d) => d.semana },
        { clave: 'titulo', encabezado: 'Título', celda: (d) => d.titulo },
        { clave: 'fecha', encabezado: 'Fecha', celda: (d) => fecha(d.fecha) },
        {
          clave: 'video',
          encabezado: 'Video',
          celda: (d) => (
            <a
              className="text-primary underline"
              href={`https://youtu.be/${d.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Abrir
            </a>
          ),
        },
      ]}
    />
  );

  const enVivo = (
    <Crud<Omit<ClaseEnVivo, 'id'> & { cicloId: string; turno: string }>
      titulo="Clases en vivo"
      intro="Programa cada clase con su enlace de Google Meet. Los alumnos lo ven en el inicio de la intranet."
      coleccion="clasesEnVivo"
      incrustado
      etiquetaNuevo="Programar clase en vivo"
      filtro={filtro}
      campos={[
        ...campoCurso,
        { clave: 'fechaHora', etiqueta: 'Fecha y hora (Lima)', tipo: 'fechaHora', obligatorio: true },
        {
          clave: 'enlace',
          etiqueta: 'Enlace de Google Meet',
          obligatorio: true,
          ancho: true,
          ayuda: 'Ej.: https://meet.google.com/abc-defg-hij',
        },
        { clave: 'titulo', etiqueta: 'Título (opcional)', ancho: true },
      ]}
      nuevo={() => ({ cursoSlug: cursoFijo ?? '', fechaHora: '', enlace: '', titulo: '' })}
      deDocumento={(d) => ({
        cursoSlug: d.cursoSlug,
        fechaHora: aInputFechaHora(d.fechaHora),
        enlace: d.enlace,
        titulo: d.titulo ?? '',
      })}
      aDocumento={(v, previo) => {
        if (!esEnlaceMeet(String(v.enlace))) return 'El enlace debe ser de Google Meet (https://meet.google.com/…).';
        const f = deInputFechaHora(String(v.fechaHora));
        if (!f) return 'Revisa la fecha y hora.';
        const cicloId = previo?.cicloId ?? ciclo;
        if (!cicloId) return 'Configura primero el ciclo activo.';
        return {
          cicloId,
          cursoSlug: cursoFijo ?? v.cursoSlug,
          turno: previo?.turno ?? TURNO_MATRICULA,
          fechaHora: f,
          enlace: String(v.enlace).trim(),
          ...(String(v.titulo).trim() ? { titulo: String(v.titulo).trim() } : {}),
        };
      }}
      ordenar={(a, b) => b.fechaHora.getTime() - a.fechaHora.getTime()}
      columnas={[
        ...columnaCurso,
        { clave: 'fecha', encabezado: 'Fecha y hora', celda: (d) => fechaHoraCorta(d.fechaHora) },
        { clave: 'titulo', encabezado: 'Título', celda: (d) => d.titulo ?? '—' },
        { clave: 'enlace', encabezado: 'Meet', celda: (d) => d.enlace.replace('https://', '') },
      ]}
    />
  );

  return (
    <Pagina titulo={cursoFijo ? `Clases de ${nombreCurso(cursoFijo)}` : 'Clases'}>
      <AvisoSinCiclo ciclo={ciclo} listo={listo} />
      <Tabs
        titulo="Tipo de clase"
        activa={pestana}
        alCambiar={setPestana}
        pestanas={[
          { id: 'grabadas', etiqueta: 'Grabadas', contenido: grabadas },
          { id: 'envivo', etiqueta: 'En vivo', contenido: enVivo },
        ]}
      />
    </Pagina>
  );
}
