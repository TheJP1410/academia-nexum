import { Badge, type TonoBadge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { Icon } from '../../components/ui/Icon';
import { StatCard } from '../../components/ui/StatCard';
import { Table } from '../../components/ui/Table';
import { instruccionesPago, textosIntranet } from '../../content/intranet';
import { ConDatos } from '../../intranet/ConDatos';
import { Pagina } from '../../intranet/comunes';
import { usePerfil } from '../../intranet/usePerfil';
import { estadoPago, fecha, soles } from '../../intranet/formato';
import type { EstadoPago } from '../../intranet/tipos';
import { useDatos } from '../../intranet/useDatos';
import { listarPagos, obtenerConfiguracion, obtenerConfiguracionPrivada } from '../../services/intranet';

const t = textosIntranet.pagos;
const TONOS: Record<EstadoPago, TonoBadge> = { pagado: 'success', pendiente: 'warning', vencido: 'danger' };

/** Estado de cuotas (sin "Subir comprobante", T-02) e instrucciones de pago (Q-03). */
export default function PagosPage() {
  const { uid } = usePerfil();
  const pagos = useDatos(`pagos:${uid}`, () => listarPagos(uid));
  const config = useDatos('config', obtenerConfiguracion);
  const privada = useDatos(`config-privada:${uid}`, obtenerConfiguracionPrivada);
  const cuentas = privada.estado === 'listo' ? (privada.datos.cuentas ?? []) : [];

  return (
    <Pagina titulo={t.titulo} intro={t.intro}>
      <div className="grid gap-gutter-lg xl:grid-cols-[2fr_1fr]">
        <div>
          <ConDatos consulta={pagos} esVacio={(l) => l.length === 0} vacio={{ titulo: t.vacio, icono: 'payments' }}>
            {(l) => (
              <>
                <StatCard
                  className="mb-gutter-md"
                  etiqueta={t.total}
                  icono="account_balance_wallet"
                  valor={soles(l.filter((p) => estadoPago(p) !== 'pagado').reduce((s, p) => s + p.monto, 0))}
                />
                <Table
                  titulo={t.titulo}
                  filas={l}
                  claveFila={(p) => p.id}
                  columnas={[
                    { clave: 'concepto', encabezado: t.concepto, celda: (p) => p.concepto },
                    { clave: 'monto', encabezado: t.monto, numerica: true, celda: (p) => soles(p.monto) },
                    { clave: 'vence', encabezado: t.vence, celda: (p) => fecha(p.vence) },
                    {
                      clave: 'estado',
                      encabezado: t.estado,
                      celda: (p) => {
                        const e = estadoPago(p);
                        return <Badge tono={TONOS[e]}>{t.estados[e]}</Badge>;
                      },
                    },
                  ]}
                />
              </>
            )}
          </ConDatos>
        </div>
        <Card variante="cream" className="h-fit">
          <h2 className="mb-gutter-sm flex items-center gap-2 font-headline text-headline-sm">
            <Icon nombre="info" className="text-primary" />
            {t.comoPagar}
          </h2>
          <div className="space-y-gutter-sm text-body-md">
            <p>{instruccionesPago.medios}</p>
            {cuentas.length > 0 ? (
              <dl className="space-y-2 rounded-md border border-outline-light bg-white px-4 py-3">
                {cuentas.map((c) => (
                  <div key={c.etiqueta}>
                    <dt className="font-label text-label-sm text-muted-light">{c.etiqueta}</dt>
                    <dd className="select-all font-mono text-body-md">{c.valor}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              privada.estado !== 'cargando' && <p>{instruccionesPago.sinCuentas}</p>
            )}
            {config.estado === 'listo' && config.datos.instruccionesPago && (
              <p className="whitespace-pre-line">{config.datos.instruccionesPago}</p>
            )}
            <p>{instruccionesPago.voucher}</p>
          </div>
        </Card>
      </div>
    </Pagina>
  );
}
