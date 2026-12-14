import { fs, guardarEnLote, listar } from './datos';
import { crearCuenta } from './matriculas';

/** Cuenta con acceso a un panel: docente, o admin (que puede dictar un curso). T-47. */
export interface CuentaPanel {
  id: string;
  rol: 'docente' | 'admin';
  nombre: string;
  email: string;
  activo: boolean;
  cursoSlug?: string;
}

export async function listarCuentasPanel(): Promise<CuentaPanel[]> {
  const f = await fs();
  const snap = await f.getDocs(f.query(f.collection(f.db, 'users'), f.where('rol', 'in', ['docente', 'admin'])));
  return snap.docs
    .map((d) => ({ id: d.id, ...(d.data() as Omit<CuentaPanel, 'id'>) }))
    .sort((a, b) => a.nombre.localeCompare(b.nombre));
}

/** Crea la cuenta y le envía el correo para crear su contraseña. */
export function darAccesoDocente(d: { nombre: string; correo: string; cursoSlug: string; esAdmin: boolean }) {
  return crearCuenta(d.correo, (lote, f, uid) => {
    lote.set(f.doc(f.db, 'users', uid), {
      rol: d.esAdmin ? 'admin' : 'docente',
      nombre: d.nombre.trim(),
      email: d.correo.trim(),
      activo: true,
      cursoSlug: d.cursoSlug,
      creadoEn: f.serverTimestamp(),
    });
  });
}

/** Cambia nombre, rol, curso o estado. Sin curso solo puede quedar un admin (las reglas lo exigen). */
export async function actualizarCuentaPanel(
  id: string,
  c: { nombre: string; esAdmin: boolean; cursoSlug: string; activo: boolean },
) {
  const f = await fs();
  await f.updateDoc(f.doc(f.db, 'users', id), {
    nombre: c.nombre.trim(),
    rol: c.esAdmin ? 'admin' : 'docente',
    activo: c.activo,
    cursoSlug: c.cursoSlug ? c.cursoSlug : f.deleteField(),
  });
}

interface FichaParaLista {
  nombres: string;
  apellidos: string;
  grado: string;
  estado: 'activo' | 'retirado';
}

/** Lo único de la ficha que ven los docentes (T-47). */
export const filaListaClase = (a: FichaParaLista) => ({
  nombres: a.nombres,
  apellidos: a.apellidos,
  grado: a.grado,
  activo: a.estado === 'activo',
});

/**
 * Rehace listaClase desde las fichas: sirve para los alumnos aprobados antes de T-47
 * y para corregir cualquier diferencia. Devuelve cuántos alumnos quedaron en la lista.
 */
export async function sincronizarListaClase(): Promise<number> {
  const [fichas, lista] = await Promise.all([listar<FichaParaLista>('alumnos'), listar<object>('listaClase')]);
  const ids = new Set(fichas.map((a) => a.id));
  await guardarEnLote([
    ...fichas.map((a) => ({ ruta: `listaClase/${a.id}`, datos: filaListaClase(a) })),
    ...lista
      .filter((l) => !ids.has(l.id))
      .map((l) => ({ ruta: `listaClase/${l.id}`, datos: {}, tipo: 'delete' as const })),
  ]);
  return fichas.length;
}
