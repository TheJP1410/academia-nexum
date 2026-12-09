import { useState } from 'react';
import { actualizar, fs, listar, mensajeError } from '../../admin/datos';
import { Badge, type TonoBadge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Select } from '../../components/ui/Select';
import { Table } from '../../components/ui/Table';
import { Textarea } from '../../components/ui/Textarea';
import { ConDatos } from '../../intranet/ConDatos';
import { Pagina } from '../../intranet/comunes';
import { fechaHoraCorta } from '../../intranet/formato';
import { usePerfil } from '../../intranet/usePerfil';
import { useDatos } from '../../intranet/useDatos';

type Estado = 'pendiente' | 'en_proceso' | 'respondido';
interface Reclamacion {
  id: string;
  codigo: string;
  creadoEn: Date;
  consumidor: {
    nombres: string;
    tipoDoc: string;
    numeroDoc: string;
    telefono: string;
    correo: string;
    domicilio?: string;
  };
  menorDeEdad: boolean;
  apoderado?: { nombres: string; numeroDoc: string };
  descripcionBien: string;
  montoReclamado?: number;
  tipo: 'reclamo' | 'queja';
  detalle: string;
  pedido: string;
  estado: Estado;
  respuesta?: string;
  respondidoEn?: Date;
}

const ESTADOS: Record<Estado, { etiqueta: string; tono: TonoBadge }> = {
  pendiente: { etiqueta: 'Pendiente', tono: 'warning' },
  en_proceso: { etiqueta: 'En proceso', tono: 'gold' },
  respondido: { etiqueta: 'Respondido', tono: 'success' },
};
const dias = (d: Date) => Math.floor((Date.now() - d.getTime()) / 86_400_000);

/** CU-08: Libro de Reclamaciones. Los registros no se borran ni se editan sus datos (S-17). */
export default function ReclamacionesAdminPage() {
  const { uid } = usePerfil();
  const consulta = useDatos('admin:reclamaciones', () => listar<Omit<Reclamacion, 'id'>>('reclamaciones'));
  const [abierta, setAbierta] = useState<Reclamacion | null>(null);
  const [estado, setEstado] = useState<Estado>('pendiente');
  const [respuesta, setRespuesta] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [ocupado, setOcupado] = useState(false);

  async function guardar() {
    if (!abierta) return;
    if (estado === 'respondido' && !respuesta.trim()) return setError('Escribe la respuesta enviada al consumidor.');
    setOcupado(true);
    try {
      const f = await fs();
      await actualizar(`reclamaciones/${abierta.id}`, {
        estado,
        respuesta: respuesta.trim(),
        ...(estado === 'respondido' && abierta.estado !== 'respondido'
          ? { respondidoEn: f.serverTimestamp(), respondidoPor: uid }
          : {}),
      });
      setAbierta(null);
      if (consulta.estado !== 'cargando') consulta.recargar();
    } catch (e) {
      setError(mensajeError(e));
    } finally {
      setOcupado(false);
    }
  }

  return (
    <Pagina
      titulo="Libro de Reclamaciones"
      intro="Registra aquí la respuesta que envíes al consumidor por correo. El plazo legal de respuesta figura en docs/PENDIENTES.md (§5)."
    >
      <ConDatos consulta={consulta}>
        {(lista) => (
          <Table
            titulo="Reclamaciones"
            vacio="No hay reclamaciones registradas."
            filas={[...lista].sort((a, b) => b.creadoEn.getTime() - a.creadoEn.getTime())}
            claveFila={(r) => r.id}
            columnas={[
              {
                clave: 'c',
                encabezado: 'Código',
                celda: (r) => <span className="font-mono text-mono-sm">{r.codigo}</span>,
              },
              { clave: 'f', encabezado: 'Fecha', celda: (r) => fechaHoraCorta(r.creadoEn) },
              { clave: 't', encabezado: 'Tipo', celda: (r) => (r.tipo === 'reclamo' ? 'Reclamo' : 'Queja') },
              { clave: 'n', encabezado: 'Consumidor', celda: (r) => r.consumidor.nombres },
              {
                clave: 'd',
                encabezado: 'Días',
                numerica: true,
                celda: (r) => (r.estado === 'respondido' ? '—' : dias(r.creadoEn)),
              },
              {
                clave: 'e',
                encabezado: 'Estado',
                celda: (r) => <Badge tono={ESTADOS[r.estado].tono}>{ESTADOS[r.estado].etiqueta}</Badge>,
              },
              {
                clave: 'a',
                encabezado: <span className="sr-only">Acciones</span>,
                celda: (r) => (
                  <Button
                    variante="outline"
                    tamano="sm"
                    onClick={() => {
                      setAbierta(r);
                      setEstado(r.estado);
                      setRespuesta(r.respuesta ?? '');
                      setError(null);
                    }}
                  >
                    Ver
                  </Button>
                ),
              },
            ]}
          />
        )}
      </ConDatos>
      <Modal
        abierto={abierta !== null}
        alCerrar={() => setAbierta(null)}
        titulo={abierta ? `Hoja ${abierta.codigo}` : ''}
        tamano="lg"
        acciones={
          <>
            <Button variante="ghost" onClick={() => setAbierta(null)}>
              Cerrar
            </Button>
            <Button icono="save" cargando={ocupado} onClick={() => void guardar()}>
              Guardar
            </Button>
          </>
        }
      >
        {abierta && (
          <div className="space-y-gutter-md">
            <dl className="grid gap-gutter-sm text-body-md sm:grid-cols-2">
              <div>
                <dt className="font-label text-label-sm text-muted-light">Consumidor</dt>
                <dd>
                  {abierta.consumidor.nombres} ({abierta.consumidor.tipoDoc} {abierta.consumidor.numeroDoc})
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-sm text-muted-light">Contacto</dt>
                <dd>
                  {abierta.consumidor.telefono} · {abierta.consumidor.correo}
                </dd>
              </div>
              {abierta.apoderado && (
                <div>
                  <dt className="font-label text-label-sm text-muted-light">Apoderado (menor de edad)</dt>
                  <dd>
                    {abierta.apoderado.nombres} (DNI {abierta.apoderado.numeroDoc})
                  </dd>
                </div>
              )}
              <div>
                <dt className="font-label text-label-sm text-muted-light">Servicio</dt>
                <dd>
                  {abierta.descripcionBien}
                  {abierta.montoReclamado !== undefined && ` · S/ ${abierta.montoReclamado}`}
                </dd>
              </div>
            </dl>
            <div>
              <h3 className="font-title text-title-md">Detalle</h3>
              <p className="whitespace-pre-line">{abierta.detalle}</p>
            </div>
            <div>
              <h3 className="font-title text-title-md">Pedido</h3>
              <p className="whitespace-pre-line">{abierta.pedido}</p>
            </div>
            <Select
              etiqueta="Estado"
              value={estado}
              onChange={(e) => setEstado(e.target.value as Estado)}
              opciones={(Object.keys(ESTADOS) as Estado[]).map((k) => ({ valor: k, etiqueta: ESTADOS[k].etiqueta }))}
            />
            <Textarea
              etiqueta="Respuesta enviada al consumidor"
              rows={5}
              value={respuesta}
              onChange={(e) => setRespuesta(e.target.value)}
            />
            {abierta.respondidoEn && (
              <p className="text-body-sm text-muted-light">Respondido el {fechaHoraCorta(abierta.respondidoEn)}</p>
            )}
            {error && (
              <p role="alert" className="text-error">
                {error}
              </p>
            )}
          </div>
        )}
      </Modal>
    </Pagina>
  );
}
