import { Link } from 'react-router';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { Icon } from '../../components/ui/Icon';
import { Spinner } from '../../components/ui/Spinner';
import { StatCard } from '../../components/ui/StatCard';
import { textosIntranet } from '../../content/intranet';
import { navAlumno } from '../../content/navegacion';
import { ConDatos } from '../../intranet/ConDatos';
import { Pagina } from '../../intranet/comunes';
import { usePerfil } from '../../intranet/usePerfil';
import {
  estadoPago,
  fechaCorta,
  fechaHora,
  nota,
  porcentajeAsistencia,
  promedio,
  soles,
  nombreCurso,
} from '../../intranet/formato';

import { useDatos, type EstadoDatos } from '../../intranet/useDatos';
import {
  listarAsistencias,
  listarComunicados,
  listarNotas,
  listarPagos,
  obtenerConfiguracion,
  obtenerRanking,
  proximasClasesEnVivo,
} from '../../services/intranet';

const t = textosIntranet.inicio;

/** Valor de un KPI según el estado de su consulta (los errores se muestran como "—"). */
function kpi<T>(c: EstadoDatos<T>, valor: (d: T) => string) {
  if (c.estado === 'cargando') return <Spinner tamano="sm" etiqueta={textosIntranet.cargando} />;
  if (c.estado === 'error') return '—';
  return valor(c.datos);
}

export default function InicioPage() {
  const { uid, nombre } = usePerfil();
  const enVivo = useDatos('envivo', () => proximasClasesEnVivo());
  const notas = useDatos(`notas:${uid}`, () => listarNotas(uid));
  const asistencias = useDatos(`asistencias:${uid}`, () => listarAsistencias(uid));
  const pagos = useDatos(`pagos:${uid}`, () => listarPagos(uid));
  const comunicados = useDatos('comunicados', () => listarComunicados());
  const config = useDatos('config', obtenerConfiguracion);
  const ciclo = config.estado === 'listo' ? (config.datos.cicloActivoId ?? '') : null;
  const ranking = useDatos(ciclo ? `ranking:${ciclo}` : null, () => obtenerRanking(ciclo ?? ''));

  return (
    <Pagina titulo={t.saludo(nombre.split(' ')[0] ?? nombre)} intro={t.intro}>
      <div className="grid gap-gutter-md sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          etiqueta={t.promedio}
          icono="bar_chart"
          valor={kpi(notas, (l) => {
            const p = promedio(l.map((n) => n.nota));
            return p === null ? '—' : nota(p);
          })}
        />
        <StatCard
          etiqueta={t.asistencia}
          icono="event_available"
          valor={kpi(asistencias, (l) => {
            const p = porcentajeAsistencia(l.map((a) => a.estado));
            return p === null ? '—' : `${p} %`;
          })}
        />
        <StatCard
          etiqueta={t.puesto}
          icono="emoji_events"
          valor={
            ciclo === '' || config.estado === 'error'
              ? '—'
              : kpi(ranking, (r) => {
                  const fila = r?.lista.find((f) => f.alumnoId === uid);
                  return fila ? `${fila.puesto}.° de ${r?.lista.length}` : '—';
                })
          }
        />
        <StatCard
          etiqueta={t.pagoPendiente}
          icono="payments"
          valor={kpi(pagos, (l) => {
            const p = l.find((x) => estadoPago(x) !== 'pagado');
            return p ? soles(p.monto) : t.alDia;
          })}
          nota={
            pagos.estado === 'listo' &&
            (() => {
              const p = pagos.datos.find((x) => estadoPago(x) !== 'pagado');
              return p && `${p.concepto} · ${fechaCorta(p.vence)}`;
            })()
          }
        />
      </div>

      <div className="mt-section-sm grid gap-gutter-lg lg:grid-cols-[3fr_2fr]">
        <section aria-labelledby="t-envivo">
          <h2 id="t-envivo" className="mb-gutter-md font-headline text-headline-sm">
            {t.enVivo}
          </h2>
          <ConDatos
            consulta={enVivo}
            esVacio={(l) => l.length === 0}
            vacio={{ titulo: t.sinEnVivo, icono: 'videocam_off' }}
          >
            {([proxima, ...resto]) => (
              <Card variante="glass" className="text-on-emerald-glass">
                <Badge tono="gold" icono="videocam">
                  {nombreCurso(proxima!.cursoSlug)}
                </Badge>
                <p className="mt-gutter-sm font-title text-title-lg">
                  {proxima!.titulo ?? nombreCurso(proxima!.cursoSlug)}
                </p>
                <p className="mt-1 text-body-md first-letter:uppercase">{fechaHora(proxima!.fechaHora)}</p>
                <a
                  href={proxima!.enlace}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-gutter-md inline-flex items-center gap-2 rounded-md bg-gold px-5 py-3 font-label text-label-md text-on-gold hover:brightness-105"
                >
                  <Icon nombre="video_call" className="text-[20px]" />
                  {t.unirse}
                  <span className="sr-only">(Google Meet, se abre en otra pestaña)</span>
                </a>
                <p className="mt-gutter-sm text-body-sm opacity-80">{t.enlaceAntes}</p>
                {resto.length > 0 && (
                  <ul className="mt-gutter-md space-y-1 border-t border-gold/30 pt-gutter-sm text-body-sm">
                    {resto.map((c) => (
                      <li key={c.id} className="first-letter:uppercase">
                        {nombreCurso(c.cursoSlug)}: {fechaHora(c.fechaHora)}
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            )}
          </ConDatos>
        </section>

        <section aria-labelledby="t-comunicados">
          <div className="mb-gutter-md flex items-baseline justify-between">
            <h2 id="t-comunicados" className="font-headline text-headline-sm">
              {t.comunicados}
            </h2>
            <Link to="comunicados" className="font-label text-label-md text-primary hover:underline">
              {t.verTodos}
            </Link>
          </div>
          <ConDatos
            consulta={comunicados}
            esVacio={(l) => l.length === 0}
            vacio={{ titulo: textosIntranet.comunicados.vacio, icono: 'campaign' }}
          >
            {(l) => (
              <ul className="space-y-gutter-sm">
                {l.slice(0, 3).map((c) => (
                  <li key={c.id}>
                    <Card padding="sm">
                      <p className="text-label-sm text-muted-light">{fechaCorta(c.visibleDesde)}</p>
                      <p className="font-title text-title-md">{c.titulo}</p>
                    </Card>
                  </li>
                ))}
              </ul>
            )}
          </ConDatos>
        </section>
      </div>

      <section aria-labelledby="t-accesos" className="mt-section-sm">
        <h2 id="t-accesos" className="mb-gutter-md font-headline text-headline-sm">
          {t.accesos}
        </h2>
        <ul className="grid grid-cols-2 gap-gutter-sm sm:grid-cols-3 lg:grid-cols-5">
          {navAlumno
            .filter((e) => !e.exacto && e.a !== '/intranet/perfil')
            .map((e) => (
              <li key={e.a}>
                <Link
                  to={e.a}
                  className="flex h-full flex-col items-center gap-2 rounded-lg border border-outline-light bg-cream-dark p-gutter-md text-center font-label text-label-md transition-colors hover:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <Icon nombre={e.icono} className="text-[28px] text-primary" />
                  {e.etiqueta}
                </Link>
              </li>
            ))}
        </ul>
      </section>
    </Pagina>
  );
}
