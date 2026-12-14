import type { Grado } from '../../schemas/matricula';
import { useState } from 'react';
import { guardarEnLote, listar } from '../../admin/datos';
import { filaListaClase } from '../../admin/docentes';
import { enviarCorreoContrasena } from '../../admin/matriculas';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { Select } from '../../components/ui/Select';
import { Table } from '../../components/ui/Table';
import { opcionesGrado, opcionesUniversidad } from '../../content/formularios';
import { ConDatos } from '../../intranet/ConDatos';
import { Pagina } from '../../intranet/comunes';
import { useDatos } from '../../intranet/useDatos';

export interface Alumno {
  id: string;
  nombres: string;
  apellidos: string;
  dni: string;
  fechaNacimiento: Date;
  colegio: string;
  grado: Grado;
  correo?: string;
  universidadObjetivo: string;
  turno: string;
  apoderado: { nombre: string; parentesco: string; dni: string; celular: string; correo: string };
  estado: 'activo' | 'retirado';
  uid: string;
  cicloId: string;
  solicitudId: string;
  creadoEn: Date;
}
interface Usuario {
  id: string;
  rol: string;
  nombre: string;
  email: string;
  activo: boolean;
  alumnoId?: string;
  creadoEn: Date;
}

async function cargar() {
  const [alumnos, usuarios] = await Promise.all([
    listar<Omit<Alumno, 'id'>>('alumnos'),
    listar<Omit<Usuario, 'id'>>('users'),
  ]);
  const porUid = new Map(usuarios.map((u) => [u.id, u]));
  return alumnos.map((a) => ({ a, u: porUid.get(a.id) ?? null }));
}

export default function AlumnosPage() {
  const consulta = useDatos('admin:alumnos', cargar);
  const [busqueda, setBusqueda] = useState('');
  const [edicion, setEdicion] = useState<{ a: Alumno; u: Usuario | null } | null>(null);
  const [mensaje, setMensaje] = useState<{ ok: boolean; texto: string } | null>(null);
  const [ocupado, setOcupado] = useState(false);
  const recargar = () => consulta.estado !== 'cargando' && consulta.recargar();

  async function cambiarAcceso(a: Alumno, u: Usuario, activo: boolean) {
    setOcupado(true);
    try {
      await guardarEnLote([
        { ruta: `users/${u.id}`, tipo: 'update', datos: { activo } },
        { ruta: `alumnos/${a.id}`, tipo: 'update', datos: { estado: activo ? 'activo' : 'retirado' } },
        { ruta: `listaClase/${a.id}`, datos: filaListaClase({ ...a, estado: activo ? 'activo' : 'retirado' }) },
      ]);
      setMensaje({
        ok: true,
        texto: activo ? 'Acceso reactivado.' : 'Alumno dado de baja: ya no puede entrar a la intranet.',
      });
      recargar();
    } catch {
      setMensaje({ ok: false, texto: 'No se pudo guardar.' });
    } finally {
      setOcupado(false);
    }
  }

  async function guardarEdicion() {
    if (!edicion) return;
    const { a, u } = edicion;
    setOcupado(true);
    try {
      // Solo los campos editables: el resto (creadoEn, uid…) no se toca.
      const { nombres, apellidos, dni, colegio, grado, universidadObjetivo, apoderado } = a;
      const ops: Parameters<typeof guardarEnLote>[0] = [
        {
          ruta: `alumnos/${a.id}`,
          tipo: 'update',
          datos: { nombres, apellidos, dni, colegio, grado, universidadObjetivo, apoderado },
        },
        // Lo que ven los docentes (T-47): nombre y grado.
        { ruta: `listaClase/${a.id}`, datos: filaListaClase(a) },
      ];
      if (u) ops.push({ ruta: `users/${u.id}`, tipo: 'update', datos: { nombre: `${nombres} ${apellidos}` } });
      await guardarEnLote(ops);
      setEdicion(null);
      setMensaje({ ok: true, texto: 'Datos actualizados.' });
      recargar();
    } catch {
      setMensaje({ ok: false, texto: 'Firestore rechazó los datos: revisa DNI, celular (9 dígitos) y correos.' });
    } finally {
      setOcupado(false);
    }
  }

  const cambiar = (c: Partial<Alumno>) => setEdicion((e) => e && { ...e, a: { ...e.a, ...c } });
  const cambiarApo = (c: Partial<Alumno['apoderado']>) =>
    setEdicion((e) => e && { ...e, a: { ...e.a, apoderado: { ...e.a.apoderado, ...c } } });

  return (
    <Pagina
      titulo="Alumnos"
      intro="Alumnos con cuenta. El correo de acceso no se cambia aquí: se crea al aprobar la matrícula."
    >
      {mensaje && (
        <p
          role={mensaje.ok ? 'status' : 'alert'}
          className={`mb-gutter-md ${mensaje.ok ? 'text-primary' : 'text-error'}`}
        >
          {mensaje.texto}
        </p>
      )}
      <div className="mb-gutter-md w-full sm:w-72">
        <Input etiqueta="Buscar por nombre o DNI" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
      </div>
      <ConDatos consulta={consulta}>
        {(lista) => {
          const q = busqueda.trim().toLowerCase();
          const filas = lista
            .filter(({ a }) => !q || `${a.nombres} ${a.apellidos}`.toLowerCase().includes(q) || a.dni.includes(q))
            .sort((x, y) => x.a.apellidos.localeCompare(y.a.apellidos));
          return (
            <Table
              titulo="Alumnos"
              filas={filas}
              claveFila={({ a }) => a.id}
              vacio="Aún no hay alumnos. Se crean al aprobar matrículas."
              columnas={[
                { clave: 'n', encabezado: 'Alumno', celda: ({ a }) => `${a.apellidos}, ${a.nombres}` },
                { clave: 'dni', encabezado: 'DNI', celda: ({ a }) => a.dni },
                { clave: 'correo', encabezado: 'Correo de acceso', celda: ({ u }) => u?.email ?? '—' },
                { clave: 'cel', encabezado: 'Celular apoderado', celda: ({ a }) => a.apoderado.celular },
                {
                  clave: 'estado',
                  encabezado: 'Acceso',
                  celda: ({ u }) => (
                    <Badge tono={u?.activo ? 'success' : 'danger'}>{u?.activo ? 'Activo' : 'Sin acceso'}</Badge>
                  ),
                },
                {
                  clave: 'acc',
                  encabezado: <span className="sr-only">Acciones</span>,
                  celda: ({ a, u }) => (
                    <span className="flex flex-wrap justify-end gap-1">
                      <Button
                        variante="ghost"
                        tamano="sm"
                        icono="edit"
                        aria-label="Editar"
                        onClick={() => setEdicion({ a, u })}
                      />
                      {u && (
                        <Button
                          variante="ghost"
                          tamano="sm"
                          icono="key"
                          aria-label="Reenviar correo de contraseña"
                          title="Reenviar correo de contraseña"
                          onClick={() =>
                            void enviarCorreoContrasena(u.email).then(
                              () => setMensaje({ ok: true, texto: `Correo enviado a ${u.email}.` }),
                              () => setMensaje({ ok: false, texto: 'No se pudo enviar el correo.' }),
                            )
                          }
                        />
                      )}
                      {u && (
                        <Button
                          variante={u.activo ? 'outline' : 'primary'}
                          tamano="sm"
                          disabled={ocupado}
                          onClick={() => void cambiarAcceso(a, u, !u.activo)}
                        >
                          {u.activo ? 'Dar de baja' : 'Reactivar'}
                        </Button>
                      )}
                    </span>
                  ),
                },
              ]}
            />
          );
        }}
      </ConDatos>

      <Modal
        abierto={edicion !== null}
        alCerrar={() => setEdicion(null)}
        titulo="Editar alumno"
        tamano="lg"
        acciones={
          <>
            <Button variante="ghost" onClick={() => setEdicion(null)}>
              Cancelar
            </Button>
            <Button icono="save" cargando={ocupado} onClick={() => void guardarEdicion()}>
              Guardar
            </Button>
          </>
        }
      >
        {edicion && (
          <div className="grid gap-gutter-md md:grid-cols-2">
            <Input
              etiqueta="Nombres"
              value={edicion.a.nombres}
              onChange={(e) => cambiar({ nombres: e.target.value })}
            />
            <Input
              etiqueta="Apellidos"
              value={edicion.a.apellidos}
              onChange={(e) => cambiar({ apellidos: e.target.value })}
            />
            <Input
              etiqueta="DNI"
              maxLength={8}
              value={edicion.a.dni}
              onChange={(e) => cambiar({ dni: e.target.value })}
            />
            <Input
              etiqueta="Colegio"
              value={edicion.a.colegio}
              onChange={(e) => cambiar({ colegio: e.target.value })}
            />
            <Select
              etiqueta="Grado"
              opciones={opcionesGrado}
              value={edicion.a.grado}
              onChange={(e) => cambiar({ grado: e.target.value as Alumno['grado'] })}
            />
            <Select
              etiqueta="Universidad"
              opciones={opcionesUniversidad}
              value={edicion.a.universidadObjetivo}
              onChange={(e) => cambiar({ universidadObjetivo: e.target.value })}
            />
            <Input
              etiqueta="Nombre del apoderado"
              value={edicion.a.apoderado.nombre}
              onChange={(e) => cambiarApo({ nombre: e.target.value })}
            />
            <Input
              etiqueta="Celular del apoderado"
              maxLength={9}
              value={edicion.a.apoderado.celular}
              onChange={(e) => cambiarApo({ celular: e.target.value })}
            />
            <Input
              etiqueta="Correo del apoderado"
              type="email"
              value={edicion.a.apoderado.correo}
              onChange={(e) => cambiarApo({ correo: e.target.value })}
            />
          </div>
        )}
      </Modal>
    </Pagina>
  );
}
