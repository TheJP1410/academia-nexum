import { useState } from 'react';
import { SiNo } from '../../admin/comunes';
import { mensajeError } from '../../admin/datos';
import {
  actualizarCuentaPanel,
  darAccesoDocente,
  listarCuentasPanel,
  sincronizarListaClase,
  type CuentaPanel,
} from '../../admin/docentes';
import { opcionesCurso } from '../../admin/ganchos';
import { enviarCorreoContrasena, ErrorAlta, type MotivoAlta } from '../../admin/matriculas';
import { Button } from '../../components/ui/Button';
import { Checkbox } from '../../components/ui/Checkbox';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { Select } from '../../components/ui/Select';
import { Table } from '../../components/ui/Table';
import { textosAccesos as t } from '../../content/docente';
import { ConDatos } from '../../intranet/ConDatos';
import { nombreCurso } from '../../intranet/formato';
import { usePerfil } from '../../intranet/usePerfil';
import { useDatos } from '../../intranet/useDatos';

const ERRORES: Record<MotivoAlta, string> = {
  correoExiste: t.errorCorreoExiste,
  correoInvalido: 'El correo no es válido.',
  sinCiclo: '',
  guardar: 'No se pudieron guardar los datos; la cuenta creada se eliminó. Inténtalo de nuevo.',
  conexion: 'No se pudo crear la cuenta. Revisa tu conexión.',
};

interface Formulario {
  id: string | null;
  nombre: string;
  correo: string;
  cursoSlug: string;
  esAdmin: boolean;
  activo: boolean;
}

const rolDe = (c: CuentaPanel) =>
  c.rol === 'admin' ? (c.cursoSlug ? 'Administrador y docente' : 'Administrador') : 'Docente';

/** T-47: quién entra al panel docente y quién es administrador. */
export function AccesosDocentes() {
  const { uid } = usePerfil();
  const consulta = useDatos('admin:cuentas-panel', listarCuentasPanel);
  const [form, setForm] = useState<Formulario | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [mensaje, setMensaje] = useState<{ ok: boolean; texto: string } | null>(null);
  const [ocupado, setOcupado] = useState(false);
  const propio = form?.id === uid;
  const cambiar = (c: Partial<Formulario>) => setForm((f) => f && { ...f, ...c });

  async function guardar() {
    if (!form) return;
    if (!form.nombre.trim()) return setError('Escribe el nombre.');
    if (!form.esAdmin && !form.cursoSlug) return setError('Elige el curso del docente.');
    if (!form.id && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.correo.trim())) return setError('El correo no es válido.');
    setOcupado(true);
    setError(null);
    try {
      if (form.id) {
        await actualizarCuentaPanel(form.id, form);
        setMensaje({ ok: true, texto: t.guardado });
      } else {
        await darAccesoDocente(form);
        setMensaje({ ok: true, texto: t.creado(form.correo.trim()) });
      }
      setForm(null);
      if (consulta.estado !== 'cargando') consulta.recargar();
    } catch (e) {
      setError(e instanceof ErrorAlta ? ERRORES[e.motivo] : mensajeError(e));
    } finally {
      setOcupado(false);
    }
  }

  async function reenviar(c: CuentaPanel) {
    try {
      await enviarCorreoContrasena(c.email);
      setMensaje({ ok: true, texto: t.reenviado(c.email) });
    } catch {
      setMensaje({ ok: false, texto: 'No se pudo enviar el correo. Inténtalo de nuevo.' });
    }
  }

  async function sincronizar() {
    setOcupado(true);
    try {
      const n = await sincronizarListaClase();
      setMensaje({ ok: true, texto: t.sincronizado(n) });
    } catch (e) {
      setMensaje({ ok: false, texto: mensajeError(e) });
    } finally {
      setOcupado(false);
    }
  }

  return (
    <section className="pt-gutter-md">
      <header className="mb-gutter-md flex flex-wrap items-end justify-between gap-gutter-md">
        <div>
          <h2 className="font-headline text-headline-sm">{t.titulo}</h2>
          <p className="mt-1 max-w-prose text-body-sm text-muted-light">{t.intro}</p>
        </div>
        <div className="flex flex-wrap gap-gutter-sm">
          <Button variante="outline" icono="sync" cargando={ocupado && !form} onClick={() => void sincronizar()}>
            {t.sincronizar}
          </Button>
          <Button
            icono="person_add"
            onClick={() => {
              setError(null);
              setForm({ id: null, nombre: '', correo: '', cursoSlug: '', esAdmin: false, activo: true });
            }}
          >
            {t.darAcceso}
          </Button>
        </div>
      </header>
      {mensaje && (
        <p
          role={mensaje.ok ? 'status' : 'alert'}
          className={`mb-gutter-md ${mensaje.ok ? 'text-primary' : 'text-error'}`}
        >
          {mensaje.texto}
        </p>
      )}
      <ConDatos consulta={consulta}>
        {(lista) => (
          <Table
            titulo={t.titulo}
            filas={lista}
            claveFila={(c) => c.id}
            vacio="Aún no hay cuentas."
            columnas={[
              { clave: 'n', encabezado: 'Nombre', celda: (c) => c.nombre },
              { clave: 'e', encabezado: 'Correo', celda: (c) => c.email },
              { clave: 'r', encabezado: 'Rol', celda: rolDe },
              { clave: 'c', encabezado: 'Curso', celda: (c) => (c.cursoSlug ? nombreCurso(c.cursoSlug) : '—') },
              { clave: 'a', encabezado: 'Activo', celda: (c) => <SiNo valor={c.activo} /> },
              {
                clave: 'acc',
                encabezado: <span className="sr-only">Acciones</span>,
                celda: (c) => (
                  <span className="flex justify-end gap-1">
                    <Button
                      variante="ghost"
                      tamano="sm"
                      icono="forward_to_inbox"
                      aria-label={`Reenviar correo de contraseña a ${c.nombre}`}
                      onClick={() => void reenviar(c)}
                    />
                    <Button
                      variante="ghost"
                      tamano="sm"
                      icono="edit"
                      aria-label={`Editar a ${c.nombre}`}
                      onClick={() => {
                        setError(null);
                        setForm({
                          id: c.id,
                          nombre: c.nombre,
                          correo: c.email,
                          cursoSlug: c.cursoSlug ?? '',
                          esAdmin: c.rol === 'admin',
                          activo: c.activo,
                        });
                      }}
                    />
                  </span>
                ),
              },
            ]}
          />
        )}
      </ConDatos>

      <Modal
        abierto={form !== null}
        alCerrar={() => setForm(null)}
        titulo={form?.id ? 'Editar acceso' : t.darAcceso}
        tamano="lg"
        acciones={
          <>
            <Button variante="ghost" onClick={() => setForm(null)}>
              Cancelar
            </Button>
            <Button icono="save" cargando={ocupado} disabled={ocupado} onClick={() => void guardar()}>
              {form?.id ? 'Guardar' : 'Crear cuenta y enviar correo'}
            </Button>
          </>
        }
      >
        {form && (
          <form
            className="grid gap-gutter-md md:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              void guardar();
            }}
          >
            <Input
              etiqueta="Nombre"
              required
              value={form.nombre}
              onChange={(e) => cambiar({ nombre: e.target.value })}
            />
            <Input
              etiqueta="Correo"
              type="email"
              required
              disabled={!!form.id}
              ayuda={form.id ? 'El correo de una cuenta no se cambia aquí.' : t.ayudaCorreo}
              value={form.correo}
              onChange={(e) => cambiar({ correo: e.target.value })}
            />
            <Select
              etiqueta="Curso que dicta"
              opciones={[{ valor: '', etiqueta: 'Ninguno (solo administrador)' }, ...opcionesCurso]}
              value={form.cursoSlug}
              onChange={(e) => cambiar({ cursoSlug: e.target.value })}
            />
            <div className="space-y-gutter-sm md:pt-7">
              <Checkbox
                etiqueta="También es administrador"
                checked={form.esAdmin}
                disabled={propio}
                onChange={(e) => cambiar({ esAdmin: e.target.checked })}
              />
              {form.id && (
                <Checkbox
                  etiqueta="Acceso activo"
                  checked={form.activo}
                  disabled={propio}
                  onChange={(e) => cambiar({ activo: e.target.checked })}
                />
              )}
            </div>
            <p className="text-body-sm text-muted-light md:col-span-2">{propio ? t.avisoPropio : t.avisoAdmin}</p>
            {error && (
              <p role="alert" className="text-error md:col-span-2">
                {error}
              </p>
            )}
            <button type="submit" hidden />
          </form>
        )}
      </Modal>
    </section>
  );
}
