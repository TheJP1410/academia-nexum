import { useState } from 'react';
import { AvisoSinCiclo } from '../../admin/comunes';
import { opcionesCurso, useCicloActivo } from '../../admin/ganchos';
import { CampoFormulario } from '../../admin/Crud';
import { contar, fs, guardarEnLote, leer, listar, listarDonde, mensajeError } from '../../admin/datos';
import { asignarPuestos, calcularRanking, corregir } from '../../admin/simulacros';
import { aInputFechaHora, deInputFechaHora, nombreCorto } from '../../admin/utiles';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { Table } from '../../components/ui/Table';
import { ConDatos } from '../../intranet/ConDatos';
import { Pagina } from '../../intranet/comunes';
import { fechaHoraCorta, LETRAS, nombreCurso, nota } from '../../intranet/formato';
import type { CursoSlug, Intento, PreguntaSimulacro } from '../../intranet/tipos';
import { invalidar, useDatos } from '../../intranet/useDatos';

interface SimulacroDoc {
  cicloId: string;
  titulo: string;
  fecha: Date;
  disponibleDesde: Date;
  disponibleHasta: Date;
  duracionMin: number;
  publicado: boolean;
  resultadosPublicados: boolean;
  preguntas: PreguntaSimulacro[];
}
type Sim = SimulacroDoc & { id: string };
interface PreguntaEditor {
  cursoSlug: string;
  enunciado: string;
  alternativas: string[];
  respuesta: string;
  solucion: string;
}
interface Edicion {
  id: string | null;
  titulo: string;
  desde: string;
  hasta: string;
  duracion: string;
  publicado: boolean;
  preguntas: PreguntaEditor[];
  totalOriginal: number;
}
type IntentoDoc = Intento & { id: string; alumnoId: string };
type Mensaje = { ok: boolean; texto: string } | null;

const preguntaVacia = (curso = ''): PreguntaEditor => ({
  cursoSlug: curso,
  enunciado: '',
  alternativas: ['', '', '', '', ''],
  respuesta: '0',
  solucion: '',
});

/** Notas por curso del simulacro (visibles para el alumno: solo se escriben al publicar resultados). */
function opsNotas(sim: Sim, filas: { alumnoId: string; notasPorCurso: Partial<Record<CursoSlug, number>> }[]) {
  return filas.flatMap((f) =>
    (Object.entries(f.notasPorCurso) as [CursoSlug, number][]).map(([curso, n]) => ({
      ruta: `notas/${f.alumnoId}_${curso}_sim-${sim.id}`,
      datos: {
        alumnoId: f.alumnoId,
        cicloId: sim.cicloId,
        cursoSlug: curso,
        evaluacion: sim.titulo.slice(0, 60),
        nota: n,
        fecha: sim.fecha,
        simulacroId: sim.id,
      } as Record<string, unknown>,
    })),
  );
}

const cargarAlumnos = () => listar<{ nombres: string; apellidos: string; estado: string }>('alumnos');

/** CU-09: editor con clave aparte, corrección en lote, publicación de resultados y ranking. */
export default function SimulacrosAdminPage() {
  const { ciclo, listo } = useCicloActivo();
  const consulta = useDatos('admin:simulacros', () => listar<SimulacroDoc>('simulacros'));
  const [edicion, setEdicion] = useState<Edicion | null>(null);
  const [corrigiendo, setCorrigiendo] = useState<Sim | null>(null);
  const [m, setM] = useState<Mensaje>(null);
  const [ocupado, setOcupado] = useState(false);
  const recargar = () => consulta.estado !== 'cargando' && consulta.recargar();

  async function abrirEditor(s: Sim | null) {
    setM(null);
    if (!s) {
      setEdicion({
        id: null,
        titulo: '',
        desde: '',
        hasta: '',
        duracion: '120',
        publicado: false,
        preguntas: [preguntaVacia()],
        totalOriginal: 0,
      });
      return;
    }
    const clave = await leer<{ respuestas: number[]; soluciones: string[] }>(`simulacrosClaves/${s.id}`);
    setEdicion({
      id: s.id,
      titulo: s.titulo,
      desde: aInputFechaHora(s.disponibleDesde),
      hasta: aInputFechaHora(s.disponibleHasta),
      duracion: String(s.duracionMin),
      publicado: s.publicado,
      totalOriginal: s.preguntas.length,
      preguntas: s.preguntas.map((p, i) => ({
        cursoSlug: p.cursoSlug,
        enunciado: p.enunciado,
        alternativas: [...p.alternativas],
        respuesta: String(clave?.respuestas[i] ?? 0),
        solucion: clave?.soluciones[i] ?? '',
      })),
    });
  }

  async function guardarSimulacro(e: Edicion) {
    const desde = deInputFechaHora(e.desde);
    const hasta = deInputFechaHora(e.hasta);
    const duracion = Number(e.duracion);
    if (!e.titulo.trim() || !desde || !hasta || hasta <= desde)
      return setM({ ok: false, texto: 'Completa el título y una ventana válida (el cierre después de la apertura).' });
    if (!Number.isInteger(duracion) || duracion < 1 || duracion > 600)
      return setM({ ok: false, texto: 'La duración va de 1 a 600 minutos.' });
    const incompleta = e.preguntas.findIndex(
      (p) => !p.cursoSlug || !p.enunciado.trim() || p.alternativas.some((a) => !a.trim()),
    );
    if (e.preguntas.length === 0 || incompleta >= 0)
      return setM({
        ok: false,
        texto: `Completa la pregunta ${incompleta + 1}: curso, enunciado y las 5 alternativas.`,
      });
    if (e.preguntas.length > 100) return setM({ ok: false, texto: 'Máximo 100 preguntas.' });
    const cicloId = (consulta.estado === 'listo' && consulta.datos.find((s) => s.id === e.id)?.cicloId) || ciclo;
    if (!cicloId) return setM({ ok: false, texto: 'Configura primero el ciclo activo.' });
    setOcupado(true);
    try {
      const f = await fs();
      const id = e.id ?? f.doc(f.collection(f.db, 'simulacros')).id;
      if (e.id && e.preguntas.length !== e.totalOriginal && (await contar('intentos', 'simulacroId', e.id)) > 0) {
        setM({
          ok: false,
          texto: 'Ya hay alumnos que rindieron este simulacro: no se puede cambiar el número de preguntas.',
        });
        return;
      }
      const previo = consulta.estado === 'listo' ? consulta.datos.find((s) => s.id === e.id) : undefined;
      await guardarEnLote([
        {
          ruta: `simulacros/${id}`,
          datos: {
            cicloId,
            titulo: e.titulo.trim(),
            fecha: desde,
            disponibleDesde: desde,
            disponibleHasta: hasta,
            duracionMin: duracion,
            publicado: e.publicado,
            resultadosPublicados: previo?.resultadosPublicados ?? false,
            preguntas: e.preguntas.map((p) => ({
              cursoSlug: p.cursoSlug,
              enunciado: p.enunciado.trim(),
              alternativas: p.alternativas.map((a) => a.trim()),
            })),
          },
        },
        {
          ruta: `simulacrosClaves/${id}`,
          datos: {
            respuestas: e.preguntas.map((p) => Number(p.respuesta)),
            soluciones: e.preguntas.map((p) => p.solucion.trim()),
          },
        },
      ]);
      setEdicion(null);
      setM({
        ok: true,
        texto: e.publicado ? 'Simulacro guardado y visible para los alumnos.' : 'Simulacro guardado como borrador.',
      });
      recargar();
    } catch (err) {
      setM({ ok: false, texto: mensajeError(err) });
    } finally {
      setOcupado(false);
    }
  }

  async function publicarResultados(s: Sim) {
    setOcupado(true);
    try {
      const [clave, intentos] = await Promise.all([
        leer<{ respuestas: number[]; soluciones: string[] }>(`simulacrosClaves/${s.id}`),
        listarDonde<Omit<IntentoDoc, 'id'>>('intentos', 'simulacroId', s.id),
      ]);
      if (!clave) throw new Error('sin clave');
      if (intentos.some((i) => !i.corregido)) {
        setM({ ok: false, texto: 'Hay intentos sin corregir: pulsa "Corregir" antes de publicar.' });
        return;
      }
      const cursos = s.preguntas.map((p) => p.cursoSlug);
      const notas = opsNotas(
        s,
        intentos.map((i) => ({ alumnoId: i.alumnoId, ...corregir(i.respuestas, clave.respuestas, cursos) })),
      );
      const f = await fs();
      // Las notas primero; el simulacro se marca publicado en el último lote.
      await guardarEnLote(notas);
      await guardarEnLote([
        { ruta: `solucionarios/${s.id}`, datos: { ...clave, publicadoEn: f.serverTimestamp() } },
        { ruta: `simulacros/${s.id}`, tipo: 'update', datos: { resultadosPublicados: true } },
      ]);
      setM({ ok: true, texto: 'Resultados y solucionario publicados. Recuerda recalcular el ranking.' });
      recargar();
    } catch (err) {
      setM({ ok: false, texto: mensajeError(err) });
    } finally {
      setOcupado(false);
    }
  }

  async function recalcularRanking() {
    if (!ciclo || consulta.estado !== 'listo') return setM({ ok: false, texto: 'Configura primero el ciclo activo.' });
    setOcupado(true);
    try {
      const delCiclo = new Set(
        consulta.datos.filter((s) => s.cicloId === ciclo && s.resultadosPublicados).map((s) => s.id),
      );
      const [intentos, alumnos] = await Promise.all([listar<Omit<IntentoDoc, 'id'>>('intentos'), cargarAlumnos()]);
      const nombres = new Map(
        alumnos.filter((a) => a.estado === 'activo').map((a) => [a.id, nombreCorto(a.nombres, a.apellidos)]),
      );
      const lista = calcularRanking(
        intentos.filter((i) => delCiclo.has(i.simulacroId)),
        nombres,
      );
      const f = await fs();
      await f.setDoc(f.doc(f.db, 'ranking', ciclo), { actualizadoEn: f.serverTimestamp(), lista });
      invalidar('ranking');
      setM({
        ok: true,
        texto: `Ranking actualizado: ${lista.length} alumnos (solo simulacros con resultados publicados).`,
      });
    } catch (err) {
      setM({ ok: false, texto: mensajeError(err) });
    } finally {
      setOcupado(false);
    }
  }

  if (edicion) {
    return (
      <Editor
        edicion={edicion}
        setEdicion={setEdicion}
        alGuardar={() => void guardarSimulacro(edicion)}
        alCancelar={() => setEdicion(null)}
        ocupado={ocupado}
        mensaje={m}
      />
    );
  }

  return (
    <Pagina
      titulo="Simulacros"
      intro="Las respuestas correctas se guardan aparte: los alumnos nunca las ven hasta que publiques los resultados."
      acciones={
        <div className="flex flex-wrap gap-gutter-sm">
          <Button variante="outline" icono="leaderboard" cargando={ocupado} onClick={() => void recalcularRanking()}>
            Recalcular ranking
          </Button>
          <Button icono="add" onClick={() => void abrirEditor(null)}>
            Nuevo simulacro
          </Button>
        </div>
      }
    >
      <AvisoSinCiclo ciclo={ciclo} listo={listo} />
      {m && (
        <p role={m.ok ? 'status' : 'alert'} className={`mb-gutter-md ${m.ok ? 'text-primary' : 'text-error'}`}>
          {m.texto}
        </p>
      )}
      <ConDatos consulta={consulta}>
        {(lista) => (
          <Table
            titulo="Simulacros"
            vacio="Aún no hay simulacros."
            filas={[...lista].sort((a, b) => b.disponibleDesde.getTime() - a.disponibleDesde.getTime())}
            claveFila={(s) => s.id}
            columnas={[
              { clave: 't', encabezado: 'Título', celda: (s) => s.titulo },
              {
                clave: 'v',
                encabezado: 'Disponible',
                celda: (s) => (
                  <span className="whitespace-nowrap text-body-sm">
                    {fechaHoraCorta(s.disponibleDesde)}
                    <br />
                    {fechaHoraCorta(s.disponibleHasta)}
                  </span>
                ),
              },
              { clave: 'p', encabezado: 'Preguntas', numerica: true, celda: (s) => s.preguntas.length },
              {
                clave: 'e',
                encabezado: 'Estado',
                celda: (s) =>
                  s.resultadosPublicados ? (
                    <Badge tono="success">Resultados publicados</Badge>
                  ) : s.publicado ? (
                    <Badge tono="gold">Visible</Badge>
                  ) : (
                    <Badge tono="neutral">Borrador</Badge>
                  ),
              },
              {
                clave: 'a',
                encabezado: <span className="sr-only">Acciones</span>,
                celda: (s) => (
                  <span className="flex flex-wrap justify-end gap-1">
                    <Button variante="ghost" tamano="sm" icono="edit" onClick={() => void abrirEditor(s)}>
                      Editar
                    </Button>
                    {s.publicado && (
                      <Button variante="outline" tamano="sm" icono="fact_check" onClick={() => setCorrigiendo(s)}>
                        Corregir
                      </Button>
                    )}
                    {s.publicado && !s.resultadosPublicados && (
                      <Button
                        variante="outline"
                        tamano="sm"
                        icono="publish"
                        disabled={ocupado}
                        onClick={() => void publicarResultados(s)}
                      >
                        Publicar resultados
                      </Button>
                    )}
                  </span>
                ),
              },
            ]}
          />
        )}
      </ConDatos>
      {corrigiendo && (
        <Correccion
          sim={corrigiendo}
          alCerrar={() => setCorrigiendo(null)}
          alTerminar={(texto) => {
            setCorrigiendo(null);
            setM({ ok: true, texto });
          }}
        />
      )}
    </Pagina>
  );
}

function Editor({
  edicion: e,
  setEdicion,
  alGuardar,
  alCancelar,
  ocupado,
  mensaje,
}: {
  edicion: Edicion;
  setEdicion: (e: Edicion) => void;
  alGuardar: () => void;
  alCancelar: () => void;
  ocupado: boolean;
  mensaje: Mensaje;
}) {
  const cambiarP = (i: number, c: Partial<PreguntaEditor>) =>
    setEdicion({ ...e, preguntas: e.preguntas.map((p, k) => (k === i ? { ...p, ...c } : p)) });
  const acciones = (
    <div className="flex gap-gutter-sm">
      <Button variante="ghost" onClick={alCancelar}>
        Cancelar
      </Button>
      <Button icono="save" cargando={ocupado} onClick={alGuardar}>
        Guardar
      </Button>
    </div>
  );
  return (
    <Pagina titulo={e.id ? 'Editar simulacro' : 'Nuevo simulacro'} acciones={acciones}>
      <Card className="mb-gutter-lg grid gap-gutter-md md:grid-cols-2">
        <div className="md:col-span-2">
          <Input etiqueta="Título" value={e.titulo} onChange={(x) => setEdicion({ ...e, titulo: x.target.value })} />
        </div>
        <Input
          etiqueta="Se abre (Lima)"
          type="datetime-local"
          value={e.desde}
          onChange={(x) => setEdicion({ ...e, desde: x.target.value })}
        />
        <Input
          etiqueta="Se cierra (Lima)"
          type="datetime-local"
          value={e.hasta}
          onChange={(x) => setEdicion({ ...e, hasta: x.target.value })}
        />
        <Input
          etiqueta="Duración (minutos)"
          type="number"
          value={e.duracion}
          onChange={(x) => setEdicion({ ...e, duracion: x.target.value })}
        />
        <div className="self-end">
          <CampoFormulario
            campo={{ clave: 'publicado', etiqueta: 'Visible para los alumnos', tipo: 'bool' }}
            valor={e.publicado}
            alCambiar={(v) => setEdicion({ ...e, publicado: v === true })}
          />
        </div>
      </Card>
      <ol className="space-y-gutter-md">
        {e.preguntas.map((p, i) => (
          <li key={i}>
            <Card>
              <div className="mb-gutter-sm flex items-center justify-between">
                <h2 className="font-title text-title-md">Pregunta {i + 1}</h2>
                <Button
                  variante="ghost"
                  tamano="sm"
                  icono="delete"
                  aria-label={`Quitar pregunta ${i + 1}`}
                  onClick={() => setEdicion({ ...e, preguntas: e.preguntas.filter((_, k) => k !== i) })}
                />
              </div>
              <div className="grid gap-gutter-md md:grid-cols-2">
                <CampoFormulario
                  campo={{ clave: 'c', etiqueta: 'Curso', tipo: 'select', opciones: opcionesCurso, obligatorio: true }}
                  valor={p.cursoSlug}
                  alCambiar={(v) => cambiarP(i, { cursoSlug: String(v) })}
                />
                <CampoFormulario
                  campo={{
                    clave: 'r',
                    etiqueta: 'Respuesta correcta',
                    tipo: 'select',
                    opciones: LETRAS.map((l, k) => ({ valor: String(k), etiqueta: l })),
                  }}
                  valor={p.respuesta}
                  alCambiar={(v) => cambiarP(i, { respuesta: String(v) })}
                />
                <div className="md:col-span-2">
                  <CampoFormulario
                    campo={{ clave: 'e', etiqueta: 'Enunciado', tipo: 'latex', obligatorio: true }}
                    valor={p.enunciado}
                    alCambiar={(v) => cambiarP(i, { enunciado: String(v) })}
                  />
                </div>
                {p.alternativas.map((a, k) => (
                  <CampoFormulario
                    key={k}
                    campo={{
                      clave: `a${k}`,
                      etiqueta: `Alternativa ${LETRAS[k]}`,
                      tipo: 'latex',
                      obligatorio: true,
                      ayuda: ' ',
                    }}
                    valor={a}
                    alCambiar={(v) =>
                      cambiarP(i, { alternativas: p.alternativas.map((x, j) => (j === k ? String(v) : x)) })
                    }
                  />
                ))}
                <div className="md:col-span-2">
                  <CampoFormulario
                    campo={{ clave: 's', etiqueta: 'Solución (se publica con los resultados)', tipo: 'latex' }}
                    valor={p.solucion}
                    alCambiar={(v) => cambiarP(i, { solucion: String(v) })}
                  />
                </div>
              </div>
            </Card>
          </li>
        ))}
      </ol>
      <div className="mt-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
        <Button
          variante="outline"
          icono="add"
          onClick={() =>
            setEdicion({ ...e, preguntas: [...e.preguntas, preguntaVacia(e.preguntas.at(-1)?.cursoSlug)] })
          }
        >
          Agregar pregunta
        </Button>
        {acciones}
      </div>
      {mensaje && (
        <p
          role={mensaje.ok ? 'status' : 'alert'}
          className={`mt-gutter-md ${mensaje.ok ? 'text-primary' : 'text-error'}`}
        >
          {mensaje.texto}
        </p>
      )}
    </Pagina>
  );
}

/** Corrección en lote: puntaje, aciertos por curso, puesto del simulacro y notas por curso. */
function Correccion({
  sim,
  alCerrar,
  alTerminar,
}: {
  sim: Sim;
  alCerrar: () => void;
  alTerminar: (t: string) => void;
}) {
  const datos = useDatos(`admin:correccion:${sim.id}`, async () => {
    const [clave, intentos, alumnos] = await Promise.all([
      leer<{ respuestas: number[] }>(`simulacrosClaves/${sim.id}`),
      listarDonde<Omit<IntentoDoc, 'id'>>('intentos', 'simulacroId', sim.id),
      cargarAlumnos(),
    ]);
    if (!clave) throw new Error('sin clave');
    const cursos = sim.preguntas.map((p) => p.cursoSlug);
    const nombres = new Map(alumnos.map((a) => [a.id, `${a.apellidos}, ${a.nombres}`]));
    const filas = asignarPuestos(
      intentos.map((i) => {
        const c = corregir(i.respuestas, clave.respuestas, cursos);
        return { intento: i, nombre: nombres.get(i.alumnoId) ?? i.alumnoId, ...c, valor: c.puntaje };
      }),
    );
    return filas;
  });
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abierto = new Date() < sim.disponibleHasta;

  async function guardar() {
    if (datos.estado !== 'listo') return;
    setOcupado(true);
    setError(null);
    try {
      const ops: Parameters<typeof guardarEnLote>[0] = datos.datos.map((f) => ({
        ruta: `intentos/${f.intento.id}`,
        tipo: 'update' as const,
        datos: { corregido: true, puntaje: f.puntaje, aciertosPorCurso: f.aciertosPorCurso, puesto: f.puesto },
      }));
      // Si los resultados ya están publicados (corrección tardía), las notas se actualizan al momento.
      if (sim.resultadosPublicados)
        ops.push(
          ...opsNotas(
            sim,
            datos.datos.map((f) => ({ alumnoId: f.intento.alumnoId, notasPorCurso: f.notasPorCurso })),
          ),
        );
      await guardarEnLote(ops);
      invalidar('admin:notas');
      alTerminar(
        sim.resultadosPublicados
          ? `Corrección guardada y notas actualizadas (${datos.datos.length} intentos).`
          : `Corrección guardada (${datos.datos.length} intentos). Los alumnos verán su nota al publicar los resultados.`,
      );
    } catch (e) {
      setError(mensajeError(e));
    } finally {
      setOcupado(false);
    }
  }

  return (
    <Modal
      abierto
      alCerrar={alCerrar}
      titulo={`Corregir: ${sim.titulo}`}
      tamano="lg"
      acciones={
        <>
          <Button variante="ghost" onClick={alCerrar}>
            Cancelar
          </Button>
          <Button
            icono="fact_check"
            cargando={ocupado}
            disabled={datos.estado !== 'listo' || datos.datos.length === 0}
            onClick={() => void guardar()}
          >
            Guardar corrección
          </Button>
        </>
      }
    >
      {abierto && (
        <p role="note" className="mb-gutter-md rounded-md border border-gold/50 bg-gold/10 px-3 py-2 text-body-sm">
          El simulacro sigue abierto hasta el {fechaHoraCorta(sim.disponibleHasta)}: quien lo rinda después necesitará
          otra corrección.
        </p>
      )}
      <ConDatos
        consulta={datos}
        esVacio={(l) => l.length === 0}
        vacio={{ titulo: 'Nadie ha rendido este simulacro todavía.' }}
      >
        {(filas) => (
          <Table
            titulo="Resultados calculados"
            filas={filas}
            claveFila={(f) => f.intento.id}
            columnas={[
              { clave: 'p', encabezado: 'Puesto', numerica: true, celda: (f) => f.puesto },
              { clave: 'a', encabezado: 'Alumno', celda: (f) => f.nombre },
              {
                clave: 'c',
                encabezado: 'Aciertos',
                numerica: true,
                celda: (f) => `${f.aciertos}/${sim.preguntas.length}`,
              },
              { clave: 'n', encabezado: 'Puntaje', numerica: true, celda: (f) => nota(f.puntaje) },
              {
                clave: 'cur',
                encabezado: 'Por curso',
                celda: (f) =>
                  Object.entries(f.notasPorCurso)
                    .map(([c, n]) => `${nombreCurso(c)}: ${nota(n)}`)
                    .join(' · '),
              },
            ]}
          />
        )}
      </ConDatos>
      {error && (
        <p role="alert" className="mt-gutter-md text-error">
          {error}
        </p>
      )}
    </Modal>
  );
}
