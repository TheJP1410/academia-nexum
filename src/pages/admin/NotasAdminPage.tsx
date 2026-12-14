import { useState } from 'react';
import { AvisoSinCiclo } from '../../admin/comunes';
import { useCursoFijo } from '../../admin/cursoFijo';
import { nombreAlumno, opcionesCurso, useAlumnos, useCicloActivo } from '../../admin/ganchos';
import { guardarEnLote, listarDonde, mensajeError } from '../../admin/datos';
import { aInputFecha, deInputFecha, idNota, leerNota, leerTabla } from '../../admin/utiles';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { Select } from '../../components/ui/Select';
import { Table } from '../../components/ui/Table';
import { Textarea } from '../../components/ui/Textarea';
import { ConDatos } from '../../intranet/ConDatos';
import { Pagina } from '../../intranet/comunes';
import { nombreCurso } from '../../intranet/formato';
import type { Nota } from '../../intranet/tipos';
import { useDatos } from '../../intranet/useDatos';

interface FilaImport {
  linea: number;
  dni: string;
  texto: string;
  uid?: string;
  nombre?: string;
  nota?: number;
  error?: string;
}

/** CU-06: notas por curso y evaluación; edición en tabla o importación (CSV o pegado desde Excel). */
export default function NotasAdminPage() {
  const { ciclo, listo } = useCicloActivo();
  const alumnos = useAlumnos();
  // Panel docente (T-47): su curso fijo, sin DNI ni importación, y sin tocar las notas de simulacros.
  const cursoFijo = useCursoFijo();
  const [cursoElegido, setCurso] = useState('algebra');
  const curso = cursoFijo ?? cursoElegido;
  const [evaluacion, setEvaluacion] = useState('');
  const [fechaEval, setFechaEval] = useState('');
  const [elegida, setElegida] = useState<string | null>(null);
  const [valores, setValores] = useState<Record<string, string>>({});
  const [importar, setImportar] = useState(false);
  const [textoImport, setTextoImport] = useState('');
  const [vista, setVista] = useState<FilaImport[] | null>(null);
  const [m, setM] = useState<{ ok: boolean; texto: string } | null>(null);
  const [ocupado, setOcupado] = useState(false);

  const clave = elegida ? `admin:notas:${curso}:${elegida}` : null;
  const existentes = useDatos(clave, async () => {
    const l = await listarDonde<Omit<Nota, 'id'> & { alumnoId: string; simulacroId?: string }>(
      'notas',
      'cursoSlug',
      curso,
    );
    return l.filter((n) => n.evaluacion === elegida);
  });
  // Lo guardado en Firestore + lo que el admin cambió en esta sesión.
  const guardadas: Record<string, string> =
    existentes.estado === 'listo' ? Object.fromEntries(existentes.datos.map((n) => [n.alumnoId, String(n.nota)])) : {};
  const valor = (uid: string) => valores[uid] ?? guardadas[uid] ?? '';
  const primera = existentes.estado === 'listo' ? existentes.datos[0] : undefined;
  const fechaUsada = fechaEval || aInputFecha(primera?.fecha ?? new Date());

  function previsualizar(lista: { id: string; dni: string; nombres: string; apellidos: string }[]) {
    const porDni = new Map(lista.map((a) => [a.dni, a]));
    const filas = leerTabla(textoImport);
    const datos = filas[0] && !/^\d{8}$/.test(filas[0][0] ?? '') ? filas.slice(1) : filas; // salta encabezado
    setVista(
      datos.map((f, i) => {
        const dni = (f[0] ?? '').replace(/\D/g, '').padStart(8, '0');
        const texto = f[1] ?? '';
        const a = porDni.get(dni);
        const nota = leerNota(texto);
        return {
          linea: i + 1,
          dni,
          texto,
          uid: a?.id,
          nombre: a ? nombreAlumno(a) : undefined,
          nota: nota ?? undefined,
          error: !a ? 'DNI no encontrado' : nota === null ? 'Nota inválida (0 a 20)' : undefined,
        };
      }),
    );
  }

  async function guardarNotas() {
    if (!elegida || alumnos.estado !== 'listo' || existentes.estado !== 'listo') return;
    const f = deInputFecha(fechaUsada);
    if (!f) return setM({ ok: false, texto: 'Revisa la fecha.' });
    if (!ciclo) return setM({ ok: false, texto: 'Configura primero el ciclo activo.' });
    const invalidas = alumnos.datos.map((a) => valor(a.id)).filter((v) => v.trim() && leerNota(v) === null);
    if (invalidas.length)
      return setM({ ok: false, texto: `Hay ${invalidas.length} nota(s) inválidas: usa números de 0 a 20.` });
    const ops: Parameters<typeof guardarEnLote>[0] = [];
    for (const a of alumnos.datos) {
      const v = valor(a.id).trim();
      // Si ya hay una nota de esa evaluación (aunque tenga otro id), se reemplaza la misma.
      const previa = existentes.datos.find((n) => n.alumnoId === a.id);
      if (cursoFijo && previa?.simulacroId) continue;
      const ruta = `notas/${previa?.id ?? idNota(a.id, curso, elegida)}`;
      if (v) {
        ops.push({
          ruta,
          datos: {
            alumnoId: a.id,
            cicloId: ciclo,
            cursoSlug: curso,
            evaluacion: elegida,
            nota: leerNota(v)!,
            fecha: f,
            ...(previa?.simulacroId ? { simulacroId: previa.simulacroId } : {}),
          },
        });
      } else if (previa) {
        ops.push({ ruta, datos: {}, tipo: 'delete' });
      }
    }
    setOcupado(true);
    try {
      await guardarEnLote(ops);
      setM({ ok: true, texto: `Se guardaron ${ops.length} cambios.` });
      setValores({});
      existentes.recargar();
    } catch (e) {
      setM({ ok: false, texto: mensajeError(e) });
    } finally {
      setOcupado(false);
    }
  }

  return (
    <Pagina
      titulo={cursoFijo ? `Notas de ${nombreCurso(cursoFijo)}` : 'Notas'}
      intro={
        cursoFijo
          ? 'Escribe el nombre de la evaluación y pon las notas (0 a 20).'
          : 'Elige curso y evaluación; escribe las notas (0 a 20) o impórtalas.'
      }
    >
      <AvisoSinCiclo ciclo={ciclo} listo={listo} />
      <Card className="mb-gutter-lg">
        <form
          className="flex flex-wrap items-start gap-gutter-md"
          onSubmit={(e) => {
            e.preventDefault();
            if (evaluacion.trim()) {
              setM(null);
              setValores({});
              setFechaEval('');
              setElegida(evaluacion.trim());
            }
          }}
        >
          {!cursoFijo && (
            <div className="w-full sm:w-56">
              <Select
                etiqueta="Curso"
                opciones={opcionesCurso}
                value={curso}
                onChange={(e) => (setCurso(e.target.value), setElegida(null))}
              />
            </div>
          )}
          <div className="w-full sm:w-64">
            <Input
              etiqueta="Evaluación"
              ayuda="Ej.: Práctica 1. Usa siempre el mismo nombre."
              value={evaluacion}
              onChange={(e) => setEvaluacion(e.target.value)}
            />
          </div>
          <Button type="submit" icono="table_view" className="sm:mt-7">
            Abrir
          </Button>
        </form>
      </Card>

      {elegida && (
        <ConDatos consulta={alumnos} esVacio={(l) => l.length === 0} vacio={{ titulo: 'No hay alumnos activos.' }}>
          {(lista) => (
            <ConDatos consulta={existentes}>
              {() => (
                <>
                  <div className="mb-gutter-md flex flex-wrap items-end justify-between gap-gutter-md">
                    <div className="w-full sm:w-48">
                      <Input
                        etiqueta="Fecha"
                        type="date"
                        value={fechaUsada}
                        onChange={(e) => setFechaEval(e.target.value)}
                      />
                    </div>
                    <div className="flex gap-gutter-sm">
                      {!cursoFijo && (
                        <Button
                          variante="outline"
                          icono="upload"
                          onClick={() => (setImportar(true), setVista(null), setTextoImport(''))}
                        >
                          Importar
                        </Button>
                      )}
                      <Button icono="save" cargando={ocupado} onClick={() => void guardarNotas()}>
                        Guardar notas
                      </Button>
                    </div>
                  </div>
                  {m && (
                    <p
                      role={m.ok ? 'status' : 'alert'}
                      className={`mb-gutter-md ${m.ok ? 'text-primary' : 'text-error'}`}
                    >
                      {m.texto}
                    </p>
                  )}
                  <Table
                    titulo={`Notas: ${elegida}`}
                    filas={lista}
                    claveFila={(a) => a.id}
                    columnas={[
                      { clave: 'alumno', encabezado: 'Alumno', celda: (a) => nombreAlumno(a) },
                      ...(cursoFijo ? [] : [{ clave: 'dni', encabezado: 'DNI', celda: (a: { dni: string }) => a.dni }]),
                      {
                        clave: 'nota',
                        encabezado: 'Nota',
                        celda: (a) => {
                          const v = valor(a.id);
                          const deSimulacro =
                            cursoFijo !== null &&
                            existentes.estado === 'listo' &&
                            existentes.datos.some((n) => n.alumnoId === a.id && n.simulacroId);
                          const malo = v.trim() !== '' && leerNota(v) === null;
                          return (
                            <input
                              aria-label={`Nota de ${nombreAlumno(a)}`}
                              inputMode="decimal"
                              className={`w-20 rounded-md border px-2 py-1 text-right ${malo ? 'border-error' : 'border-outline-light'}`}
                              value={v}
                              disabled={deSimulacro}
                              title={deSimulacro ? 'Nota de un simulacro: la cambia el administrador.' : undefined}
                              onChange={(e) => setValores({ ...valores, [a.id]: e.target.value })}
                            />
                          );
                        },
                      },
                    ]}
                  />
                  <Modal
                    abierto={importar}
                    alCerrar={() => setImportar(false)}
                    titulo="Importar notas"
                    tamano="lg"
                    acciones={
                      vista ? (
                        <>
                          <Button variante="ghost" onClick={() => setVista(null)}>
                            Volver
                          </Button>
                          <Button
                            icono="check"
                            disabled={!vista.some((f) => !f.error)}
                            onClick={() => {
                              const nuevos = { ...valores };
                              for (const f of vista) if (!f.error && f.uid) nuevos[f.uid] = String(f.nota);
                              setValores(nuevos);
                              setImportar(false);
                              setM({ ok: true, texto: 'Notas cargadas en la tabla. Revisa y pulsa "Guardar notas".' });
                            }}
                          >
                            Usar {vista.filter((f) => !f.error).length} filas válidas
                          </Button>
                        </>
                      ) : (
                        <Button icono="preview" disabled={!textoImport.trim()} onClick={() => previsualizar(lista)}>
                          Vista previa
                        </Button>
                      )
                    }
                  >
                    {!vista ? (
                      <div className="space-y-gutter-md">
                        <p className="text-body-sm">
                          Dos columnas: <strong>DNI</strong> y <strong>nota</strong>. Copia las celdas en Excel y
                          pégalas aquí, o elige un archivo CSV.
                        </p>
                        <input
                          type="file"
                          accept=".csv,text/csv"
                          aria-label="Archivo CSV"
                          onChange={(e) => void e.target.files?.[0]?.text().then(setTextoImport)}
                        />
                        <Textarea
                          etiqueta="Datos"
                          rows={8}
                          value={textoImport}
                          onChange={(e) => setTextoImport(e.target.value)}
                        />
                      </div>
                    ) : (
                      <Table
                        titulo="Vista previa"
                        filas={vista}
                        claveFila={(f) => String(f.linea)}
                        columnas={[
                          { clave: 'l', encabezado: 'Fila', numerica: true, celda: (f) => f.linea },
                          { clave: 'dni', encabezado: 'DNI', celda: (f) => f.dni },
                          { clave: 'n', encabezado: 'Alumno', celda: (f) => f.nombre ?? '—' },
                          { clave: 'nota', encabezado: 'Nota', celda: (f) => f.texto },
                          {
                            clave: 'e',
                            encabezado: 'Estado',
                            celda: (f) =>
                              f.error ? (
                                <span className="text-error">{f.error}</span>
                              ) : (
                                <span className="text-primary">OK</span>
                              ),
                          },
                        ]}
                      />
                    )}
                  </Modal>
                </>
              )}
            </ConDatos>
          )}
        </ConDatos>
      )}
    </Pagina>
  );
}
