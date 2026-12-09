import { useState } from 'react';
import { AvisoSinCiclo } from '../../admin/comunes';
import { useCicloActivo } from '../../admin/ganchos';
import { listar } from '../../admin/datos';
import {
  aprobarMatricula,
  ErrorAlta,
  rechazarMatricula,
  type MotivoAlta,
  type Solicitud,
} from '../../admin/matriculas';
import { Badge, type TonoBadge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { Select } from '../../components/ui/Select';
import { Table } from '../../components/ui/Table';
import { Textarea } from '../../components/ui/Textarea';
import { opcionesGrado, opcionesParentesco, opcionesUniversidad } from '../../content/formularios';
import { ConDatos } from '../../intranet/ConDatos';
import { Pagina } from '../../intranet/comunes';
import { fecha, fechaHoraCorta } from '../../intranet/formato';
import { usePerfil } from '../../intranet/usePerfil';
import { invalidar, useDatos } from '../../intranet/useDatos';

const TONOS: Record<Solicitud['estado'], TonoBadge> = {
  pendiente: 'warning',
  aprobada: 'success',
  rechazada: 'danger',
};
const ERRORES: Record<MotivoAlta, string> = {
  correoExiste: 'Ese correo ya tiene una cuenta. Usa otro o revisa la lista de alumnos. No se guardó nada.',
  correoInvalido: 'El correo no es válido.',
  sinCiclo: 'Configura primero el ciclo activo (Configuración).',
  guardar: 'No se pudieron guardar los datos; la cuenta creada se eliminó. Inténtalo de nuevo.',
  conexion: 'No se pudo crear la cuenta. Revisa tu conexión.',
};
const etiqueta = (ops: { valor: string; etiqueta: string }[], v: string) =>
  ops.find((o) => o.valor === v)?.etiqueta ?? v;

function Dato({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="font-label text-label-sm text-muted-light">{k}</dt>
      <dd>{v}</dd>
    </div>
  );
}

export default function MatriculasPage() {
  const { uid } = usePerfil();
  const { ciclo, listo } = useCicloActivo();
  const consulta = useDatos('admin:solicitudesMatricula', () => listar<Omit<Solicitud, 'id'>>('solicitudesMatricula'));
  const [estado, setEstado] = useState<'' | Solicitud['estado']>('pendiente');
  const [busqueda, setBusqueda] = useState('');
  const [abierta, setAbierta] = useState<Solicitud | null>(null);
  const [modo, setModo] = useState<'ver' | 'aprobar' | 'rechazar'>('ver');
  const [correo, setCorreo] = useState('');
  const [motivo, setMotivo] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);
  const [ocupado, setOcupado] = useState(false);

  function abrir(s: Solicitud) {
    setAbierta(s);
    setModo('ver');
    setCorreo(s.alumno.correo ?? '');
    setMotivo('');
    setError(null);
  }

  async function confirmar() {
    if (!abierta) return;
    setOcupado(true);
    setError(null);
    try {
      if (modo === 'aprobar') {
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(correo.trim())) throw new ErrorAlta('correoInvalido');
        await aprobarMatricula(abierta, correo, ciclo, uid);
        setAviso(
          `Cuenta creada para ${abierta.alumno.nombres}. Se envió el correo para crear la contraseña a ${correo.trim()}.`,
        );
        invalidar('admin:alumnos');
      } else {
        if (!motivo.trim()) {
          setError('Escribe el motivo del rechazo.');
          return;
        }
        await rechazarMatricula(abierta.id, motivo, uid);
        setAviso('Solicitud rechazada.');
      }
      setAbierta(null);
      if (consulta.estado !== 'cargando') consulta.recargar();
    } catch (e) {
      setError(e instanceof ErrorAlta ? ERRORES[e.motivo] : 'No se pudo guardar. Inténtalo de nuevo.');
    } finally {
      setOcupado(false);
    }
  }

  return (
    <Pagina
      titulo="Matrículas"
      intro="Solicitudes enviadas desde el formulario público. Al aprobar se crea la cuenta del alumno."
    >
      <AvisoSinCiclo ciclo={ciclo} listo={listo} />
      {aviso && (
        <p role="status" className="mb-gutter-md rounded-md border border-primary/40 bg-primary/10 px-4 py-3">
          {aviso}
        </p>
      )}
      <div className="mb-gutter-md flex flex-wrap gap-gutter-md">
        <div className="w-full sm:w-56">
          <Select
            etiqueta="Estado"
            value={estado}
            onChange={(e) => setEstado(e.target.value as typeof estado)}
            opciones={[
              { valor: '', etiqueta: 'Todas' },
              { valor: 'pendiente', etiqueta: 'Pendientes' },
              { valor: 'aprobada', etiqueta: 'Aprobadas' },
              { valor: 'rechazada', etiqueta: 'Rechazadas' },
            ]}
          />
        </div>
        <div className="w-full sm:w-72">
          <Input etiqueta="Buscar por nombre o DNI" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
        </div>
      </div>
      <ConDatos consulta={consulta}>
        {(lista) => {
          const q = busqueda.trim().toLowerCase();
          const filas = lista
            .filter((s) => !estado || s.estado === estado)
            .filter(
              (s) =>
                !q || `${s.alumno.nombres} ${s.alumno.apellidos}`.toLowerCase().includes(q) || s.alumno.dni.includes(q),
            )
            .sort((a, b) => b.creadoEn.getTime() - a.creadoEn.getTime());
          return (
            <Table
              titulo="Solicitudes de matrícula"
              filas={filas}
              claveFila={(s) => s.id}
              vacio="No hay solicitudes con estos filtros."
              columnas={[
                { clave: 'fecha', encabezado: 'Recibida', celda: (s) => fechaHoraCorta(s.creadoEn) },
                { clave: 'alumno', encabezado: 'Alumno', celda: (s) => `${s.alumno.nombres} ${s.alumno.apellidos}` },
                { clave: 'dni', encabezado: 'DNI', celda: (s) => s.alumno.dni },
                { clave: 'grado', encabezado: 'Grado', celda: (s) => etiqueta(opcionesGrado, s.alumno.grado) },
                {
                  clave: 'estado',
                  encabezado: 'Estado',
                  celda: (s) => <Badge tono={TONOS[s.estado]}>{s.estado}</Badge>,
                },
                {
                  clave: 'ver',
                  encabezado: <span className="sr-only">Acciones</span>,
                  celda: (s) => (
                    <Button variante="outline" tamano="sm" onClick={() => abrir(s)}>
                      Ver
                    </Button>
                  ),
                },
              ]}
            />
          );
        }}
      </ConDatos>

      <Modal
        abierto={abierta !== null}
        alCerrar={() => setAbierta(null)}
        titulo={abierta ? `${abierta.alumno.nombres} ${abierta.alumno.apellidos}` : ''}
        tamano="lg"
        acciones={
          abierta?.estado === 'pendiente' &&
          (modo === 'ver' ? (
            <>
              <Button variante="danger" icono="block" onClick={() => setModo('rechazar')}>
                Rechazar
              </Button>
              <Button icono="how_to_reg" onClick={() => setModo('aprobar')}>
                Aprobar
              </Button>
            </>
          ) : (
            <>
              <Button variante="ghost" onClick={() => setModo('ver')}>
                Volver
              </Button>
              <Button
                variante={modo === 'rechazar' ? 'danger' : 'primary'}
                cargando={ocupado}
                disabled={ocupado}
                onClick={() => void confirmar()}
              >
                {modo === 'aprobar' ? 'Crear cuenta y aprobar' : 'Rechazar solicitud'}
              </Button>
            </>
          ))
        }
      >
        {abierta && modo === 'ver' && (
          <div className="space-y-gutter-md">
            <dl className="grid gap-gutter-sm sm:grid-cols-2">
              <Dato k="DNI" v={abierta.alumno.dni} />
              <Dato k="Nacimiento" v={fecha(abierta.alumno.fechaNacimiento)} />
              <Dato k="Colegio" v={abierta.alumno.colegio} />
              <Dato k="Grado" v={etiqueta(opcionesGrado, abierta.alumno.grado)} />
              <Dato k="Correo del alumno" v={abierta.alumno.correo ?? '—'} />
              <Dato k="Universidad" v={etiqueta(opcionesUniversidad, abierta.universidadObjetivo)} />
            </dl>
            <h3 className="font-title text-title-md">Apoderado</h3>
            <dl className="grid gap-gutter-sm sm:grid-cols-2">
              <Dato
                k="Nombre"
                v={`${abierta.apoderado.nombre} (${etiqueta(opcionesParentesco, abierta.apoderado.parentesco)})`}
              />
              <Dato k="DNI" v={abierta.apoderado.dni} />
              <Dato k="Celular" v={abierta.apoderado.celular} />
              <Dato k="Correo" v={abierta.apoderado.correo} />
            </dl>
            <p className="text-body-sm text-muted-light">
              Recibida el {fechaHoraCorta(abierta.creadoEn)} · Privacidad aceptada: versión {abierta.versionPrivacidad}
              {abierta.motivoRechazo && ` · Motivo del rechazo: ${abierta.motivoRechazo}`}
            </p>
          </div>
        )}
        {abierta && modo === 'aprobar' && (
          <div className="space-y-gutter-md">
            <p>
              Se creará la cuenta del alumno y se le enviará un correo para que cree su contraseña (Q-11: correo del
              alumno).
            </p>
            <Input
              etiqueta="Correo del alumno"
              type="email"
              required
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              ayuda={
                abierta.alumno.correo ? undefined : 'La solicitud no trae correo del alumno: pídeselo por WhatsApp.'
              }
            />
          </div>
        )}
        {abierta && modo === 'rechazar' && (
          <Textarea
            etiqueta="Motivo del rechazo"
            required
            rows={3}
            value={motivo}
            onChange={(e) => setMotivo(e.target.value)}
          />
        )}
        {error && (
          <p role="alert" className="mt-gutter-md text-error">
            {error}
          </p>
        )}
      </Modal>
    </Pagina>
  );
}
