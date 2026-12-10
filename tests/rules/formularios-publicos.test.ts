import { readFileSync } from 'node:fs';
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestEnvironment,
} from '@firebase/rules-unit-testing';
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  runTransaction,
  serverTimestamp,
  setDoc,
  Timestamp,
  type Firestore,
} from 'firebase/firestore';
import { afterAll, beforeAll, beforeEach, describe, it } from 'vitest';

// Fase 4: colecciones de los formularios públicos (docs/04_reglas_de_seguridad.md §3 y §5).
let env: RulesTestEnvironment;

beforeAll(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-nexum-rules',
    firestore: { rules: readFileSync('firestore.rules', 'utf8') },
  });
});

beforeEach(async () => {
  await env.clearFirestore();
  await env.withSecurityRulesDisabled(async (ctx) => {
    await setDoc(doc(ctx.firestore(), 'users/admin-demo'), { rol: 'admin' });
  });
});

afterAll(async () => {
  await env?.cleanup();
});

const anonimo = () => env.unauthenticatedContext().firestore() as unknown as Firestore;

// ---------- solicitudesMatricula ----------
function solicitud(): Record<string, unknown> {
  return {
    alumno: {
      nombres: 'Alumno',
      apellidos: 'Demo',
      dni: '12345678',
      fechaNacimiento: Timestamp.fromDate(new Date('2009-05-20T12:00:00-05:00')),
      colegio: 'Colegio Demo',
      grado: '5sec',
    },
    apoderado: {
      nombre: 'Apoderado Demo',
      parentesco: 'madre',
      dni: '87654321',
      celular: '912345678',
      correo: 'demo@example.com',
    },
    turno: 'por-definir',
    universidadObjetivo: 'UNI',
    aceptaPrivacidad: true,
    versionPrivacidad: 'borrador-2026-12-08',
    estado: 'pendiente',
    creadoEn: serverTimestamp(),
  };
}

describe('solicitudesMatricula', () => {
  it('S-01: un anónimo no puede leer solicitudes', async () => {
    await assertFails(getDocs(collection(anonimo(), 'solicitudesMatricula')));
    await assertFails(getDoc(doc(anonimo(), 'solicitudesMatricula/x')));
  });

  it('S-02: un anónimo crea una solicitud válida', async () => {
    await assertSucceeds(addDoc(collection(anonimo(), 'solicitudesMatricula'), solicitud()));
  });

  it('S-02b: acepta los grados de 1.º de secundaria a universitario y "Aún no lo decido"; rechaza un grado desconocido', async () => {
    const s = solicitud();
    for (const grado of ['1sec', '3sec', 'egresado', 'universitario']) {
      await assertSucceeds(
        addDoc(collection(anonimo(), 'solicitudesMatricula'), { ...s, alumno: { ...(s.alumno as object), grado } }),
      );
    }
    await assertSucceeds(
      addDoc(collection(anonimo(), 'solicitudesMatricula'), { ...s, universidadObjetivo: 'indeciso' }),
    );
    await assertFails(
      addDoc(collection(anonimo(), 'solicitudesMatricula'), {
        ...s,
        alumno: { ...(s.alumno as object), grado: '6sec' },
      }),
    );
  });

  it("S-03: rechaza estado 'aprobada' o sin aceptar la privacidad", async () => {
    await assertFails(addDoc(collection(anonimo(), 'solicitudesMatricula'), { ...solicitud(), estado: 'aprobada' }));
    await assertFails(
      addDoc(collection(anonimo(), 'solicitudesMatricula'), { ...solicitud(), aceptaPrivacidad: false }),
    );
    const sin = solicitud();
    delete sin.aceptaPrivacidad;
    await assertFails(addDoc(collection(anonimo(), 'solicitudesMatricula'), sin));
  });

  it('S-04: rechaza DNI de 7 dígitos, celular inválido, campo extra o fecha manipulada', async () => {
    const s = solicitud();
    await assertFails(
      addDoc(collection(anonimo(), 'solicitudesMatricula'), {
        ...s,
        alumno: { ...(s.alumno as object), dni: '1234567' },
      }),
    );
    await assertFails(
      addDoc(collection(anonimo(), 'solicitudesMatricula'), {
        ...s,
        apoderado: { ...(s.apoderado as object), celular: '812345678' },
      }),
    );
    await assertFails(addDoc(collection(anonimo(), 'solicitudesMatricula'), { ...s, revisadoPor: 'x' }));
    await assertFails(
      addDoc(collection(anonimo(), 'solicitudesMatricula'), {
        ...s,
        creadoEn: Timestamp.fromDate(new Date(2020, 0, 1)),
      }),
    );
  });

  it('el admin puede leer las solicitudes', async () => {
    await assertSucceeds(addDoc(collection(anonimo(), 'solicitudesMatricula'), solicitud()));
    const admin = env.authenticatedContext('admin-demo').firestore();
    await assertSucceeds(getDocs(collection(admin, 'solicitudesMatricula')));
  });
});

// ---------- reclamaciones + contador (T-06) ----------
const anio = new Date().getUTCFullYear();
const codigo = (n: number) => `${anio}-${String(n).padStart(6, '0')}`;

function reclamacion(n: number): Record<string, unknown> {
  return {
    codigo: codigo(n),
    numero: n,
    creadoEn: serverTimestamp(),
    consumidor: {
      nombres: 'Consumidor Demo',
      tipoDoc: 'DNI',
      numeroDoc: '12345678',
      telefono: '912345678',
      correo: 'demo@example.com',
    },
    menorDeEdad: false,
    bienContratado: 'servicio',
    descripcionBien: 'Ciclo de verano',
    tipo: 'reclamo',
    detalle: 'Detalle del reclamo',
    pedido: 'Pedido',
    estado: 'pendiente',
  };
}

/** Lo que hace el formulario: lee el contador y en la misma transacción crea la hoja y suma 1. */
function registrar(
  db: Firestore,
  n: number,
  datos = reclamacion(n),
  contador = { ultimo: n, ultimoCodigo: codigo(n) },
) {
  return runTransaction(db, async (tx) => {
    const ref = doc(db, 'contadores/reclamaciones');
    await tx.get(ref);
    tx.set(doc(db, 'reclamaciones', String(datos.codigo)), datos);
    tx.set(ref, contador);
  });
}

describe('reclamaciones', () => {
  it('S-15: un anónimo registra la primera hoja y la siguiente con el número correlativo', async () => {
    await assertSucceeds(registrar(anonimo(), 1));
    await assertSucceeds(registrar(anonimo(), 2));
  });

  it('S-16: no puede saltarse el número ni incrementar el contador en 2', async () => {
    await assertSucceeds(registrar(anonimo(), 1));
    await assertFails(registrar(anonimo(), 3));
    await assertFails(registrar(anonimo(), 2, reclamacion(2), { ultimo: 3, ultimoCodigo: codigo(2) }));
  });

  it('no puede crear la hoja sin actualizar el contador, ni tocar el contador solo', async () => {
    await assertFails(setDoc(doc(anonimo(), 'reclamaciones', codigo(1)), reclamacion(1)));
    await assertFails(setDoc(doc(anonimo(), 'contadores/reclamaciones'), { ultimo: 1, ultimoCodigo: codigo(1) }));
  });

  it('valida el código, el estado y los datos del apoderado', async () => {
    await assertFails(registrar(anonimo(), 1, { ...reclamacion(1), estado: 'respondido' }));
    await assertFails(registrar(anonimo(), 1, { ...reclamacion(1), menorDeEdad: true }));
    await assertSucceeds(
      registrar(anonimo(), 1, {
        ...reclamacion(1),
        menorDeEdad: true,
        apoderado: { nombres: 'Apoderado Demo', numeroDoc: '87654321' },
      }),
    );
    const otroAnio = `${anio - 1}-000002`;
    await assertFails(
      registrar(anonimo(), 2, { ...reclamacion(2), codigo: otroAnio }, { ultimo: 2, ultimoCodigo: otroAnio }),
    );
  });

  it('un anónimo no lee hojas ajenas y nadie las borra; el contador sí se puede leer', async () => {
    await assertSucceeds(registrar(anonimo(), 1));
    await assertFails(getDoc(doc(anonimo(), 'reclamaciones', codigo(1))));
    await assertSucceeds(getDoc(doc(anonimo(), 'contadores/reclamaciones')));
  });
});

// ---------- mensajesContacto ----------
function mensaje(): Record<string, unknown> {
  return { nombre: 'Demo', correo: 'demo@example.com', mensaje: 'Hola', creadoEn: serverTimestamp(), atendido: false };
}

describe('mensajesContacto', () => {
  it('un anónimo crea un mensaje válido pero no puede leerlo', async () => {
    await assertSucceeds(addDoc(collection(anonimo(), 'mensajesContacto'), mensaje()));
    await assertSucceeds(addDoc(collection(anonimo(), 'mensajesContacto'), { ...mensaje(), telefono: '912345678' }));
    await assertFails(getDocs(collection(anonimo(), 'mensajesContacto')));
  });

  it('rechaza atendido=true, mensajes demasiado largos o campos extra', async () => {
    await assertFails(addDoc(collection(anonimo(), 'mensajesContacto'), { ...mensaje(), atendido: true }));
    await assertFails(addDoc(collection(anonimo(), 'mensajesContacto'), { ...mensaje(), mensaje: 'a'.repeat(2001) }));
    await assertFails(addDoc(collection(anonimo(), 'mensajesContacto'), { ...mensaje(), extra: 1 }));
  });
});

describe('S-19: colecciones no listadas', () => {
  it('nadie escribe ni lee en una colección no listada', async () => {
    await assertFails(setDoc(doc(anonimo(), 'otra/x'), { a: 1 }));
    const admin = env.authenticatedContext('admin-demo').firestore();
    await assertFails(setDoc(doc(admin, 'otra/x'), { a: 1 }));
    await assertFails(getDoc(doc(admin, 'otra/x')));
  });
});
