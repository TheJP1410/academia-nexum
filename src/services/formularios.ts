import { politicaPrivacidad } from '../content/legal';
import type { FormContacto } from '../schemas/contacto';
import type { FormMatricula } from '../schemas/matricula';
import type { FormReclamacion } from '../schemas/reclamacion';

/**
 * Envío de los formularios públicos a Firestore (docs/03_modelo_de_datos.md).
 * Firebase se carga recién al enviar, para no sumar peso a la landing.
 * Las reglas de firestore.rules validan de nuevo cada campo.
 */
async function firestore() {
  const [{ db }, fs] = await Promise.all([import('../lib/firebase'), import('firebase/firestore')]);
  return { db, ...fs };
}

/** "AAAA-MM-DD" del input date → Date al mediodía de Lima (evita correrse de día). */
function fechaLima(v: string) {
  return new Date(`${v}T12:00:00-05:00`);
}

export async function enviarMatricula(f: FormMatricula): Promise<void> {
  const { db, addDoc, collection, serverTimestamp, Timestamp } = await firestore();
  await addDoc(collection(db, 'solicitudesMatricula'), {
    alumno: (() => {
      const { correo, ...alumno } = f.alumno;
      return {
        ...alumno,
        ...(correo ? { correo } : {}),
        fechaNacimiento: Timestamp.fromDate(fechaLima(f.alumno.fechaNacimiento)),
      };
    })(),
    apoderado: f.apoderado,
    turno: f.confirmacion.turno,
    universidadObjetivo: f.confirmacion.universidadObjetivo,
    aceptaPrivacidad: true,
    versionPrivacidad: politicaPrivacidad.version,
    estado: 'pendiente',
    creadoEn: serverTimestamp(),
  });
}

/** Código de hoja "AAAA-NNNNNN" (T-06). El año es el UTC, igual que request.time en las reglas. */
export function codigoReclamacion(numero: number, fecha = new Date()): string {
  return `${fecha.getUTCFullYear()}-${String(numero).padStart(6, '0')}`;
}

export interface HojaRegistrada {
  codigo: string;
  fecha: Date;
}

/** Registra la hoja con el siguiente número correlativo, en una transacción con el contador. */
export async function registrarReclamacion(f: FormReclamacion): Promise<HojaRegistrada> {
  const { db, doc, runTransaction, serverTimestamp } = await firestore();
  const refContador = doc(db, 'contadores/reclamaciones');
  const fecha = new Date();

  const codigo = await runTransaction(db, async (tx) => {
    const contador = await tx.get(refContador);
    const numero = (contador.exists() ? (contador.data().ultimo as number) : 0) + 1;
    const codigo = codigoReclamacion(numero, fecha);
    tx.set(doc(db, 'reclamaciones', codigo), {
      codigo,
      numero,
      creadoEn: serverTimestamp(),
      consumidor: {
        nombres: f.nombres,
        tipoDoc: f.tipoDoc,
        numeroDoc: f.numeroDoc,
        telefono: f.telefono,
        correo: f.correo,
        ...(f.domicilio ? { domicilio: f.domicilio } : {}),
      },
      menorDeEdad: f.menorDeEdad,
      ...(f.menorDeEdad ? { apoderado: { nombres: f.apoderadoNombres, numeroDoc: f.apoderadoDoc } } : {}),
      bienContratado: 'servicio',
      descripcionBien: f.descripcionBien,
      ...(f.montoReclamado ? { montoReclamado: Number(f.montoReclamado) } : {}),
      tipo: f.tipo,
      detalle: f.detalle,
      pedido: f.pedido,
      estado: 'pendiente',
    });
    tx.set(refContador, { ultimo: numero, ultimoCodigo: codigo });
    return codigo;
  });

  return { codigo, fecha };
}

export async function enviarContacto(f: FormContacto): Promise<void> {
  const { db, addDoc, collection, serverTimestamp } = await firestore();
  await addDoc(collection(db, 'mensajesContacto'), {
    nombre: f.nombre,
    correo: f.correo,
    ...(f.telefono ? { telefono: f.telefono } : {}),
    mensaje: f.mensaje,
    creadoEn: serverTimestamp(),
    atendido: false,
  });
}
