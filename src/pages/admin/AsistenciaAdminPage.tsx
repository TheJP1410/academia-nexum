import { useState } from 'react';
import { AvisoSinCiclo } from '../../admin/comunes';
import { useCursoFijo } from '../../admin/cursoFijo';
import { nombreAlumno, useAlumnos, useCicloActivo } from '../../admin/ganchos';
import { guardarEnLote, listarDondeTodos, mensajeError } from '../../admin/datos';
import { aInputFecha, deInputFecha } from '../../admin/utiles';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Table } from '../../components/ui/Table';
import { textosIntranet } from '../../content/intranet';
import { ConDatos } from '../../intranet/ConDatos';
import { Pagina } from '../../intranet/comunes';
import { nombreCurso } from '../../intranet/formato';
import type { EstadoAsistencia } from '../../intranet/tipos';
import { useDatos } from '../../intranet/useDatos';
import { cn } from '../../utils/cn';

const ESTADOS: EstadoAsistencia[] = ['presente', 'tardanza', 'falta'];
const etiquetas = textosIntranet.asistencia.estados;

/**
 * Asistencia por fecha (un turno, Q-06). Admin: un documento por alumno y día, id "{uid}_{AAAA-MM-DD}".
 * Docente (T-47): uno por alumno, día y curso, id "{uid}_{AAAA-MM-DD}_{curso}", siempre con cursoSlug.
 */
export default function AsistenciaAdminPage() {
  const { ciclo, listo } = useCicloActivo();
  const alumnos = useAlumnos();
  const cursoFijo = useCursoFijo();
  const [dia, setDia] = useState(aInputFecha(new Date()));
  const [marcas, setMarcas] = useState<Record<string, EstadoAsistencia>>({});
  const [m, setM] = useState<{ ok: boolean; texto: string } | null>(null);
  const [ocupado, setOcupado] = useState(false);
  const fechaDia = deInputFecha(dia);

  const existentes = useDatos(fechaDia ? `admin:asistencia:${dia}:${cursoFijo ?? 'general'}` : null, () =>
    listarDondeTodos<{ alumnoId: string; estado: EstadoAsistencia; cursoSlug?: string }>(
      'asistencias',
      cursoFijo
        ? [
            ['fecha', fechaDia],
            ['cursoSlug', cursoFijo],
          ]
        : [['fecha', fechaDia]],
    ).then((l) => (cursoFijo ? l : l.filter((a) => !a.cursoSlug))),
  );
  const guardadas: Record<string, EstadoAsistencia> =
    existentes.estado === 'listo' ? Object.fromEntries(existentes.datos.map((a) => [a.alumnoId, a.estado])) : {};
  const estado = (uid: string) => marcas[uid] ?? guardadas[uid];

  async function guardar() {
    if (alumnos.estado !== 'listo' || !fechaDia) return;
    if (!ciclo) return setM({ ok: false, texto: 'Configura primero el ciclo activo.' });
    const ops = alumnos.datos
      .filter((a) => estado(a.id))
      .map((a) => ({
        ruta: cursoFijo ? `asistencias/${a.id}_${dia}_${cursoFijo}` : `asistencias/${a.id}_${dia}`,
        datos: {
          alumnoId: a.id,
          cicloId: ciclo,
          fecha: fechaDia,
          estado: estado(a.id)!,
          ...(cursoFijo ? { cursoSlug: cursoFijo } : {}),
        },
      }));
    setOcupado(true);
    try {
      await guardarEnLote(ops);
      setMarcas({});
      setM({ ok: true, texto: `Asistencia del ${dia} guardada (${ops.length} alumnos).` });
      if (existentes.estado !== 'cargando') existentes.recargar();
    } catch (e) {
      setM({ ok: false, texto: mensajeError(e) });
    } finally {
      setOcupado(false);
    }
  }

  return (
    <Pagina
      titulo={cursoFijo ? `Asistencia de ${nombreCurso(cursoFijo)}` : 'Asistencia'}
      intro="Marca la asistencia del día. Los alumnos la ven en su calendario."
    >
      <AvisoSinCiclo ciclo={ciclo} listo={listo} />
      <div className="mb-gutter-md flex flex-wrap items-end justify-between gap-gutter-md">
        <div className="w-full sm:w-48">
          <Input
            etiqueta="Fecha"
            type="date"
            value={dia}
            onChange={(e) => {
              setDia(e.target.value);
              setMarcas({});
              setM(null);
            }}
          />
        </div>
        <div className="flex gap-gutter-sm">
          <Button
            variante="outline"
            icono="done_all"
            disabled={alumnos.estado !== 'listo'}
            onClick={() =>
              alumnos.estado === 'listo' &&
              setMarcas(Object.fromEntries(alumnos.datos.map((a) => [a.id, estado(a.id) ?? 'presente'])))
            }
          >
            Sin marcar → presente
          </Button>
          <Button icono="save" cargando={ocupado} onClick={() => void guardar()}>
            Guardar
          </Button>
        </div>
      </div>
      {m && (
        <p role={m.ok ? 'status' : 'alert'} className={`mb-gutter-md ${m.ok ? 'text-primary' : 'text-error'}`}>
          {m.texto}
        </p>
      )}
      <ConDatos consulta={alumnos} esVacio={(l) => l.length === 0} vacio={{ titulo: 'No hay alumnos activos.' }}>
        {(lista) => (
          <ConDatos consulta={existentes}>
            {() => (
              <Table
                titulo={`Asistencia del ${dia}`}
                filas={lista}
                claveFila={(a) => a.id}
                columnas={[
                  { clave: 'a', encabezado: 'Alumno', celda: (a) => nombreAlumno(a) },
                  {
                    clave: 'e',
                    encabezado: 'Estado',
                    celda: (a) => (
                      <div role="radiogroup" aria-label={`Asistencia de ${nombreAlumno(a)}`} className="flex gap-1">
                        {ESTADOS.map((e) => (
                          <button
                            key={e}
                            type="button"
                            role="radio"
                            aria-checked={estado(a.id) === e}
                            onClick={() => setMarcas({ ...marcas, [a.id]: e })}
                            className={cn(
                              'rounded-md border px-3 py-1 font-label text-label-sm',
                              estado(a.id) === e
                                ? e === 'presente'
                                  ? 'border-primary bg-primary text-on-primary'
                                  : e === 'tardanza'
                                    ? 'border-gold bg-gold text-on-gold'
                                    : 'border-error bg-error text-on-error'
                                : 'border-outline-light',
                            )}
                          >
                            {etiquetas[e]}
                          </button>
                        ))}
                      </div>
                    ),
                  },
                ]}
              />
            )}
          </ConDatos>
        )}
      </ConDatos>
    </Pagina>
  );
}
