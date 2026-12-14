import { convertir } from '../services/intranet';

/**
 * Lecturas y escrituras del panel admin. Las reglas validan cada escritura (firestore.rules, Fase 7).
 * Los Date se guardan como Timestamp automáticamente.
 */
export async function fs() {
  const [{ db }, f] = await Promise.all([import('../lib/firebase'), import('firebase/firestore')]);
  return { db, ...f };
}

export type ConId<T> = T & { id: string };

export async function listar<T>(coleccion: string): Promise<ConId<T>[]> {
  const f = await fs();
  const snap = await f.getDocs(f.collection(f.db, coleccion));
  return snap.docs.map((d) => ({ id: d.id, ...(convertir(d.data()) as T) }));
}

export async function listarDonde<T>(coleccion: string, campo: string, valor: unknown): Promise<ConId<T>[]> {
  const f = await fs();
  const snap = await f.getDocs(f.query(f.collection(f.db, coleccion), f.where(campo, '==', valor)));
  return snap.docs.map((d) => ({ id: d.id, ...(convertir(d.data()) as T) }));
}

/** Consulta con varias igualdades (p. ej. fecha y curso). */
export async function listarDondeTodos<T>(coleccion: string, filtros: [string, unknown][]): Promise<ConId<T>[]> {
  const f = await fs();
  const q = f.query(f.collection(f.db, coleccion), ...filtros.map(([c, v]) => f.where(c, '==', v)));
  const snap = await f.getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...(convertir(d.data()) as T) }));
}

export async function leer<T>(ruta: string): Promise<T | null> {
  const f = await fs();
  const snap = await f.getDoc(f.doc(f.db, ruta));
  return snap.exists() ? (convertir(snap.data()) as T) : null;
}

/** Crea (id null → automático) o reemplaza un documento. Devuelve el id. */
export async function guardar(coleccion: string, id: string | null, datos: Record<string, unknown>): Promise<string> {
  const f = await fs();
  if (id) {
    await f.setDoc(f.doc(f.db, coleccion, id), datos);
    return id;
  }
  const ref = await f.addDoc(f.collection(f.db, coleccion), datos);
  return ref.id;
}

export async function actualizar(ruta: string, cambios: Record<string, unknown>): Promise<void> {
  const f = await fs();
  await f.updateDoc(f.doc(f.db, ruta), cambios);
}

export async function borrar(coleccion: string, id: string): Promise<void> {
  const f = await fs();
  await f.deleteDoc(f.doc(f.db, coleccion, id));
}

/** Escribe muchos documentos en lotes de hasta 450 operaciones (límite de Firestore: 500). */
export async function guardarEnLote(
  ops: { ruta: string; datos: Record<string, unknown>; tipo?: 'set' | 'update' | 'delete' }[],
) {
  const f = await fs();
  for (let i = 0; i < ops.length; i += 450) {
    const lote = f.writeBatch(f.db);
    for (const op of ops.slice(i, i + 450)) {
      const ref = f.doc(f.db, op.ruta);
      if (op.tipo === 'delete') lote.delete(ref);
      else if (op.tipo === 'update') lote.update(ref, op.datos);
      else lote.set(ref, op.datos);
    }
    await lote.commit();
  }
}

/** Conteo agregado (1 lectura por cada 1000 documentos): KPIs del dashboard. */
export async function contar(coleccion: string, campo?: string, valor?: unknown): Promise<number> {
  const f = await fs();
  const ref = f.collection(f.db, coleccion);
  const snap = await f.getCountFromServer(campo ? f.query(ref, f.where(campo, '==', valor)) : ref);
  return snap.data().count;
}

export async function horaServidor() {
  const f = await fs();
  return f.serverTimestamp();
}

/** Mensaje para el admin según el error de Firestore. */
export function mensajeError(e: unknown): string {
  const codigo = (e as { code?: string } | null)?.code ?? '';
  if (codigo === 'permission-denied') return 'Firestore rechazó los datos: revisa que todos los campos sean válidos.';
  if (codigo === 'unavailable') return 'Sin conexión. Inténtalo de nuevo.';
  return 'No se pudo guardar. Inténtalo de nuevo.';
}
