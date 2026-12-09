import { useState } from 'react';
import { AvisoSinCiclo } from '../../admin/comunes';
import { nombreAlumno, useAlumnos, useCicloActivo } from '../../admin/ganchos';
import { actualizar, guardarEnLote, listar, mensajeError, fs } from '../../admin/datos';
import { descargarExcel } from '../../admin/excel';
import { deInputFecha } from '../../admin/utiles';
import { Badge, type TonoBadge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { Select } from '../../components/ui/Select';
import { Table } from '../../components/ui/Table';
import { ConDatos } from '../../intranet/ConDatos';
import { Pagina } from '../../intranet/comunes';
import { estadoPago, fecha, fechaCorta, soles } from '../../intranet/formato';
import type { EstadoPago, Pago } from '../../intranet/tipos';
import { usePerfil } from '../../intranet/usePerfil';
import { useDatos } from '../../intranet/useDatos';

const TONOS: Record<EstadoPago, TonoBadge> = { pagado: 'success', pendiente: 'warning', vencido: 'danger' };
type PagoAdmin = Pago & { alumnoId: string; cicloId: string; operacion?: string };

/** CU-07: crear cuotas, registrar pagos (voucher recibido por WhatsApp) y exportar. */
export default function PagosAdminPage() {
  const { uid } = usePerfil();
  const { ciclo, listo } = useCicloActivo();
  const alumnos = useAlumnos(false);
  const pagos = useDatos('admin:pagos', () => listar<Omit<PagoAdmin, 'id'>>('pagos'));
  const [filtro, setFiltro] = useState<'' | EstadoPago>('');
  const [crear, setCrear] = useState(false);
  const [cuota, setCuota] = useState({ concepto: '', monto: '', vence: '' });
  const [registrar, setRegistrar] = useState<PagoAdmin | null>(null);
  const [registro, setRegistro] = useState({ medio: 'Yape', operacion: '' });
  const [m, setM] = useState<{ ok: boolean; texto: string } | null>(null);
  const [ocupado, setOcupado] = useState(false);
  const recargar = () => pagos.estado !== 'cargando' && pagos.recargar();

  const nombres = alumnos.estado === 'listo' ? new Map(alumnos.datos.map((a) => [a.id, a])) : new Map();
  const nombre = (id: string) => (nombres.get(id) ? nombreAlumno(nombres.get(id)) : id);

  async function crearCuotas() {
    if (alumnos.estado !== 'listo') return;
    const monto = Number(cuota.monto);
    const vence = deInputFecha(cuota.vence);
    if (!cuota.concepto.trim() || !(monto > 0) || !vence)
      return setM({ ok: false, texto: 'Completa concepto, monto y vencimiento.' });
    if (!ciclo) return setM({ ok: false, texto: 'Configura primero el ciclo activo.' });
    const activos = alumnos.datos.filter((a) => a.estado === 'activo');
    const f = await fs();
    setOcupado(true);
    try {
      await guardarEnLote(
        activos.map((a) => ({
          ruta: `pagos/${f.doc(f.collection(f.db, 'pagos')).id}`,
          datos: { alumnoId: a.id, cicloId: ciclo, concepto: cuota.concepto.trim(), monto, vence, estado: 'pendiente' },
        })),
      );
      setCrear(false);
      setM({ ok: true, texto: `Se creó la cuota para ${activos.length} alumnos activos.` });
      recargar();
    } catch (e) {
      setM({ ok: false, texto: mensajeError(e) });
    } finally {
      setOcupado(false);
    }
  }

  async function marcarPagado() {
    if (!registrar) return;
    setOcupado(true);
    try {
      const f = await fs();
      await actualizar(`pagos/${registrar.id}`, {
        estado: 'pagado',
        medio: registro.medio,
        ...(registro.operacion.trim() ? { operacion: registro.operacion.trim() } : {}),
        validadoPor: uid,
        validadoEn: f.serverTimestamp(),
      });
      setRegistrar(null);
      setM({ ok: true, texto: 'Pago registrado.' });
      recargar();
    } catch (e) {
      setM({ ok: false, texto: mensajeError(e) });
    } finally {
      setOcupado(false);
    }
  }

  function copiarAviso(p: PagoAdmin) {
    const texto = `Hola, te recordamos que la cuota "${p.concepto}" de ${soles(p.monto)} de ${nombre(p.alumnoId)} venció el ${fecha(p.vence)}. Puedes ver los datos para pagar en la intranet de NEXUM. Envía el voucher por este medio. ¡Gracias!`;
    void navigator.clipboard.writeText(texto).then(
      () => setM({ ok: true, texto: 'Aviso copiado: pégalo en WhatsApp.' }),
      () => setM({ ok: false, texto: 'No se pudo copiar.' }),
    );
  }

  return (
    <Pagina
      titulo="Pagos"
      intro="Crea las cuotas y registra los pagos cuando recibas el voucher por WhatsApp."
      acciones={
        <div className="flex gap-gutter-sm">
          <Button
            variante="outline"
            icono="download"
            disabled={pagos.estado !== 'listo'}
            onClick={() =>
              pagos.estado === 'listo' &&
              descargarExcel('pagos-nexum.xlsx', [
                ['Alumno', 'Concepto', 'Monto', 'Vence', 'Estado', 'Medio', 'Operación'],
                ...pagos.datos.map((p) => [
                  nombre(p.alumnoId),
                  p.concepto,
                  p.monto,
                  p.vence,
                  estadoPago(p),
                  p.medio ?? '',
                  p.operacion ?? '',
                ]),
              ])
            }
          >
            Exportar a Excel
          </Button>
          <Button icono="add" onClick={() => (setCrear(true), setCuota({ concepto: '', monto: '', vence: '' }))}>
            Crear cuota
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
      <div className="mb-gutter-md w-full sm:w-56">
        <Select
          etiqueta="Estado"
          value={filtro}
          onChange={(e) => setFiltro(e.target.value as typeof filtro)}
          opciones={[
            { valor: '', etiqueta: 'Todos' },
            { valor: 'pendiente', etiqueta: 'Pendientes' },
            { valor: 'vencido', etiqueta: 'Vencidos' },
            { valor: 'pagado', etiqueta: 'Pagados' },
          ]}
        />
      </div>
      <ConDatos consulta={pagos}>
        {(lista) => (
          <Table
            titulo="Cuotas"
            vacio="No hay cuotas con este filtro."
            filas={lista
              .filter((p) => !filtro || estadoPago(p) === filtro)
              .sort((a, b) => a.vence.getTime() - b.vence.getTime())}
            claveFila={(p) => p.id}
            columnas={[
              { clave: 'a', encabezado: 'Alumno', celda: (p) => nombre(p.alumnoId) },
              { clave: 'c', encabezado: 'Concepto', celda: (p) => p.concepto },
              {
                clave: 'm',
                encabezado: 'Monto',
                numerica: true,
                celda: (p) => <span className="whitespace-nowrap">{soles(p.monto)}</span>,
              },
              {
                clave: 'v',
                encabezado: 'Vence',
                celda: (p) => <span className="whitespace-nowrap">{fechaCorta(p.vence)}</span>,
              },
              {
                clave: 'e',
                encabezado: 'Estado',
                celda: (p) => <Badge tono={TONOS[estadoPago(p)]}>{estadoPago(p)}</Badge>,
              },
              {
                clave: 'acc',
                encabezado: <span className="sr-only">Acciones</span>,
                celda: (p) =>
                  p.estado !== 'pagado' ? (
                    <span className="flex justify-end gap-1">
                      {estadoPago(p) === 'vencido' && (
                        <Button variante="ghost" tamano="sm" icono="content_copy" onClick={() => copiarAviso(p)}>
                          Aviso
                        </Button>
                      )}
                      <Button
                        variante="outline"
                        tamano="sm"
                        icono="check"
                        onClick={() => (setRegistrar(p), setRegistro({ medio: 'Yape', operacion: '' }))}
                      >
                        Registrar pago
                      </Button>
                    </span>
                  ) : (
                    <span className="text-body-sm text-muted-light">
                      {p.medio}
                      {p.operacion ? ` · ${p.operacion}` : ''}
                    </span>
                  ),
              },
            ]}
          />
        )}
      </ConDatos>

      <Modal
        abierto={crear}
        alCerrar={() => setCrear(false)}
        titulo="Crear cuota para todos los alumnos activos"
        acciones={
          <>
            <Button variante="ghost" onClick={() => setCrear(false)}>
              Cancelar
            </Button>
            <Button icono="add" cargando={ocupado} onClick={() => void crearCuotas()}>
              Crear
            </Button>
          </>
        }
      >
        <div className="grid gap-gutter-md md:grid-cols-2">
          <div className="md:col-span-2">
            <Input
              etiqueta="Concepto"
              ayuda="Ej.: Mensualidad del primer mes (S/ 200) o del segundo mes (S/ 300), Q-02."
              value={cuota.concepto}
              onChange={(e) => setCuota({ ...cuota, concepto: e.target.value })}
            />
          </div>
          <Input
            etiqueta="Monto (S/)"
            type="number"
            value={cuota.monto}
            onChange={(e) => setCuota({ ...cuota, monto: e.target.value })}
          />
          <Input
            etiqueta="Vence"
            type="date"
            value={cuota.vence}
            onChange={(e) => setCuota({ ...cuota, vence: e.target.value })}
          />
        </div>
      </Modal>

      <Modal
        abierto={registrar !== null}
        alCerrar={() => setRegistrar(null)}
        titulo="Registrar pago"
        tamano="sm"
        acciones={
          <>
            <Button variante="ghost" onClick={() => setRegistrar(null)}>
              Cancelar
            </Button>
            <Button icono="check" cargando={ocupado} onClick={() => void marcarPagado()}>
              Marcar como pagado
            </Button>
          </>
        }
      >
        {registrar && (
          <div className="space-y-gutter-md">
            <p>
              {nombre(registrar.alumnoId)} · {registrar.concepto} · {soles(registrar.monto)}
            </p>
            <Select
              etiqueta="Medio"
              value={registro.medio}
              onChange={(e) => setRegistro({ ...registro, medio: e.target.value })}
              opciones={['Yape', 'Plin', 'Transferencia', 'Otro'].map((x) => ({ valor: x, etiqueta: x }))}
            />
            <Input
              etiqueta="N.º de operación (opcional)"
              value={registro.operacion}
              onChange={(e) => setRegistro({ ...registro, operacion: e.target.value })}
            />
          </div>
        )}
      </Modal>
    </Pagina>
  );
}
