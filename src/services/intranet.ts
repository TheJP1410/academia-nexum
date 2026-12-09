import type {
  Asistencia,
  Clase,
  ClaseEnVivo,
  Comunicado,
  Configuracion,
  ConfiguracionPrivada,
  CursoSlug,
  FichaAlumno,
  Intento,
  Material,
  Nota,
  Pago,
  PreguntaBanco,
  Ranking,
  Simulacro,
  Solucionario,
} from '../intranet/tipos';

/**
 * Lecturas de la intranet del alumno (docs/03 y 04). Firebase se carga bajo demanda.
 * Las consultas de datos personales filtran por alumnoId == uid: las reglas rechazan cualquier otra.
 * Se evitan índices compuestos: se filtra por un solo campo y se ordena en el navegador.
 */
async function fs() {
  const [{ db }, f] = await Promise.all([import('../lib/firebase'), import('firebase/firestore')]);
  return { db, ...f };
}

/** Convierte los Timestamp de Firestore en Date, recorriendo listas y mapas. */
export function convertir(v: unknown): unknown {
  if (v && typeof v === 'object') {
    if ('toDate' in v && typeof (v as { toDate: unknown }).toDate === 'function') {
      return (v as { toDate: () => Date }).toDate();
    }
    if (Array.isArray(v)) return v.map(convertir);
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, convertir(x)]));
  }
  return v;
}

type Snap = { id: string; data: () => Record<string, unknown> };
const conId = <T>(d: Snap) => ({ id: d.id, ...(convertir(d.data()) as object) }) as T;

async function listar<T>(coleccion: string, campo?: string, valor?: unknown): Promise<T[]> {
  const f = await fs();
  const ref = f.collection(f.db, coleccion);
  const snap = await f.getDocs(campo ? f.query(ref, f.where(campo, '==', valor)) : ref);
  return snap.docs.map((d) => conId<T>(d));
}

async function leer<T>(ruta: string): Promise<T | null> {
  const f = await fs();
  const snap = await f.getDoc(f.doc(f.db, ruta));
  return snap.exists() ? (convertir(snap.data()) as T) : null;
}

const porFecha =
  <T>(clave: keyof T, desc = false) =>
  (a: T, b: T) =>
    ((a[clave] as Date).getTime() - (b[clave] as Date).getTime()) * (desc ? -1 : 1);

export const obtenerConfiguracion = () => leer<Configuracion>('configuracion/general').then((c) => c ?? {});
export const obtenerConfiguracionPrivada = () =>
  leer<ConfiguracionPrivada>('configuracion/privada').then((c) => c ?? {});
export const obtenerFicha = (uid: string) => leer<FichaAlumno>(`alumnos/${uid}`);

export async function listarClases(cursoSlug?: CursoSlug): Promise<Clase[]> {
  const lista = await listar<Clase>('clases', cursoSlug && 'cursoSlug', cursoSlug);
  return lista.sort((a, b) => b.semana - a.semana || b.fecha.getTime() - a.fecha.getTime());
}

export async function listarMateriales(cursoSlug?: CursoSlug): Promise<Material[]> {
  const lista = await listar<Material>('materiales', cursoSlug && 'cursoSlug', cursoSlug);
  return lista.sort((a, b) => a.semana - b.semana || a.titulo.localeCompare(b.titulo));
}

/** Clases en vivo que no terminaron (se muestran hasta 3 h después de empezar). */
export async function proximasClasesEnVivo(ahora = new Date()): Promise<ClaseEnVivo[]> {
  const f = await fs();
  const desde = f.Timestamp.fromMillis(ahora.getTime() - 3 * 3600_000);
  const snap = await f.getDocs(
    f.query(f.collection(f.db, 'clasesEnVivo'), f.where('fechaHora', '>=', desde), f.orderBy('fechaHora'), f.limit(6)),
  );
  return snap.docs.map((d) => conId<ClaseEnVivo>(d));
}

export const listarBanco = (cursoSlug: CursoSlug) => listar<PreguntaBanco>('bancoPreguntas', 'cursoSlug', cursoSlug);

export async function listarSimulacros(): Promise<Simulacro[]> {
  const lista = await listar<Simulacro>('simulacros', 'publicado', true);
  return lista.sort(porFecha<Simulacro>('disponibleDesde', true));
}

export async function obtenerSimulacro(id: string): Promise<Simulacro | null> {
  try {
    const s = await leer<Omit<Simulacro, 'id'>>(`simulacros/${id}`);
    return s && { id, ...s };
  } catch (e) {
    // Un borrador (no publicado) se trata como inexistente.
    if ((e as { code?: string }).code === 'permission-denied') return null;
    throw e;
  }
}

export const obtenerIntento = (simulacroId: string, uid: string) => leer<Intento>(`intentos/${simulacroId}_${uid}`);

export async function obtenerSolucionario(simulacroId: string): Promise<Solucionario | null> {
  try {
    return await leer<Solucionario>(`solucionarios/${simulacroId}`);
  } catch (e) {
    if ((e as { code?: string }).code === 'permission-denied') return null;
    throw e;
  }
}

/** Envío único del intento (las reglas rechazan un segundo envío y los envíos fuera de la ventana). */
export async function enviarIntento(
  simulacroId: string,
  uid: string,
  respuestas: (number | null)[],
  iniciadoEn: Date,
): Promise<void> {
  const f = await fs();
  await f.setDoc(f.doc(f.db, 'intentos', `${simulacroId}_${uid}`), {
    simulacroId,
    alumnoId: uid,
    respuestas,
    iniciadoEn: f.Timestamp.fromDate(new Date(Math.min(iniciadoEn.getTime(), Date.now()))),
    enviadoEn: f.serverTimestamp(),
    corregido: false,
  });
}

export const listarNotas = (uid: string) =>
  listar<Nota>('notas', 'alumnoId', uid).then((l) => l.sort(porFecha<Nota>('fecha')));
export const listarAsistencias = (uid: string) =>
  listar<Asistencia>('asistencias', 'alumnoId', uid).then((l) => l.sort(porFecha<Asistencia>('fecha')));
export const listarPagos = (uid: string) =>
  listar<Pago>('pagos', 'alumnoId', uid).then((l) => l.sort(porFecha<Pago>('vence')));

export const obtenerRanking = (cicloId: string) => leer<Ranking>(`ranking/${cicloId}`);

/**
 * Comunicados ya visibles, del más reciente al más antiguo. La regla compara con la hora del servidor:
 * se resta un margen para que un reloj del navegador algo adelantado no haga rechazar la consulta.
 */
const MARGEN_RELOJ = 10 * 60_000;

export async function listarComunicados(ahora = new Date(Date.now() - MARGEN_RELOJ)): Promise<Comunicado[]> {
  const f = await fs();
  const snap = await f.getDocs(
    f.query(
      f.collection(f.db, 'comunicados'),
      f.where('visibleDesde', '<=', f.Timestamp.fromDate(ahora)),
      f.orderBy('visibleDesde', 'desc'),
      f.limit(30),
    ),
  );
  return snap.docs.map((d) => conId<Comunicado>(d));
}
