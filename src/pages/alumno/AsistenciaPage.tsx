import { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { StatCard } from '../../components/ui/StatCard';
import { textosIntranet } from '../../content/intranet';
import { ConDatos } from '../../intranet/ConDatos';
import { Pagina } from '../../intranet/comunes';
import { usePerfil } from '../../intranet/usePerfil';
import { diaLima, mes, porcentajeAsistencia } from '../../intranet/formato';
import type { Asistencia, EstadoAsistencia } from '../../intranet/tipos';
import { useDatos } from '../../intranet/useDatos';
import { listarAsistencias } from '../../services/intranet';
import { cn } from '../../utils/cn';

const t = textosIntranet.asistencia;
const COLORES: Record<EstadoAsistencia, string> = {
  presente: 'bg-primary text-on-primary',
  tardanza: 'bg-gold text-on-gold',
  falta: 'bg-error text-on-error',
};

/** Calendario mensual (lunes a domingo) con el estado de cada día. */
function Calendario({ lista }: { lista: Asistencia[] }) {
  // Un día puede tener varias marcas (una por curso, T-47): se muestra la más seria.
  const peso: Record<EstadoAsistencia, number> = { presente: 0, tardanza: 1, falta: 2 };
  const porDia = new Map<string, EstadoAsistencia>();
  for (const a of lista) {
    const dia = diaLima(a.fecha);
    const previo = porDia.get(dia);
    if (!previo || peso[a.estado] > peso[previo]) porDia.set(dia, a.estado);
  }
  const ultimo = lista.at(-1)?.fecha ?? new Date();
  const [ref, setRef] = useState(() => {
    const [a, m] = diaLima(ultimo).split('-').map(Number);
    return { a: a!, m: m! };
  });
  const diasMes = new Date(Date.UTC(ref.a, ref.m, 0)).getUTCDate();
  const desfase = (new Date(Date.UTC(ref.a, ref.m - 1, 1)).getUTCDay() + 6) % 7;
  const mover = (d: number) => {
    const f = new Date(Date.UTC(ref.a, ref.m - 1 + d, 1));
    setRef({ a: f.getUTCFullYear(), m: f.getUTCMonth() + 1 });
  };
  const celdas = [...Array<null>(desfase).fill(null), ...Array.from({ length: diasMes }, (_, i) => i + 1)];
  const delMes = lista.filter((a) => diaLima(a.fecha).startsWith(`${ref.a}-${String(ref.m).padStart(2, '0')}`));

  return (
    <Card>
      <div className="mb-gutter-md flex items-center justify-between">
        <Button variante="ghost" icono="chevron_left" aria-label={t.mesAnterior} onClick={() => mover(-1)} />
        <h2 className="font-headline text-headline-sm first-letter:uppercase" aria-live="polite">
          {mes(new Date(Date.UTC(ref.a, ref.m - 1, 15)))}
        </h2>
        <Button variante="ghost" icono="chevron_right" aria-label={t.mesSiguiente} onClick={() => mover(1)} />
      </div>
      <div className="grid grid-cols-7 gap-1 text-center" role="grid">
        {t.dias.map((d) => (
          <div key={d} className="py-1 font-label text-label-sm text-muted-light" role="columnheader">
            {d}
          </div>
        ))}
        {celdas.map((d, i) => {
          if (d === null) return <div key={`v${i}`} />;
          const clave = `${ref.a}-${String(ref.m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
          const estado = porDia.get(clave);
          return (
            <div
              key={clave}
              role="gridcell"
              aria-label={`${d}${estado ? `: ${t.estados[estado]}` : ''}`}
              className={cn(
                'flex aspect-square items-center justify-center rounded-md text-body-sm',
                estado ? COLORES[estado] : 'bg-cream text-muted-light',
              )}
            >
              {d}
            </div>
          );
        })}
      </div>
      <ul className="mt-gutter-md flex flex-wrap gap-gutter-md text-body-sm">
        {(Object.keys(COLORES) as EstadoAsistencia[]).map((e) => (
          <li key={e} className="flex items-center gap-2">
            <span className={cn('h-3 w-3 rounded-sm', COLORES[e])} aria-hidden="true" />
            {t.estados[e]}: {delMes.filter((a) => a.estado === e).length}
          </li>
        ))}
      </ul>
    </Card>
  );
}

export default function AsistenciaPage() {
  const { uid } = usePerfil();
  const consulta = useDatos(`asistencias:${uid}`, () => listarAsistencias(uid));
  return (
    <Pagina titulo={t.titulo} intro={t.intro}>
      <ConDatos
        consulta={consulta}
        esVacio={(l) => l.length === 0}
        vacio={{ titulo: t.vacio, icono: 'event_available' }}
      >
        {(l) => (
          <div className="grid gap-gutter-lg lg:grid-cols-[1fr_2fr]">
            <div className="space-y-gutter-md">
              <StatCard
                etiqueta={t.porcentaje}
                icono="percent"
                valor={`${porcentajeAsistencia(l.map((a) => a.estado))} %`}
              />
              {(Object.keys(t.estados) as EstadoAsistencia[]).map((e) => (
                <StatCard key={e} etiqueta={t.estados[e]} valor={l.filter((a) => a.estado === e).length} />
              ))}
            </div>
            <Calendario lista={l} />
          </div>
        )}
      </ConDatos>
    </Pagina>
  );
}
