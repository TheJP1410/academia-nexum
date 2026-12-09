import { Badge, type TonoBadge } from '../../components/ui/Badge';
import { ButtonLink } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { textosIntranet } from '../../content/intranet';
import { ConDatos } from '../../intranet/ConDatos';
import { Pagina } from '../../intranet/comunes';
import { usePerfil } from '../../intranet/usePerfil';
import { fechaHoraCorta } from '../../intranet/formato';
import { estadoSimulacro, type EstadoSimulacro } from '../../intranet/simulacros';
import type { Intento, Simulacro } from '../../intranet/tipos';
import { useDatos } from '../../intranet/useDatos';
import { listarSimulacros, obtenerIntento } from '../../services/intranet';

const t = textosIntranet.simulacros;
const TONOS: Record<EstadoSimulacro, TonoBadge> = {
  proximo: 'neutral',
  abierto: 'success',
  rendido: 'gold',
  cerrado: 'neutral',
  resultados: 'dark',
};

/** Simulacros publicados con el intento propio de cada uno (un get por simulacro). */
async function cargar(uid: string) {
  const sims = await listarSimulacros();
  const intentos = await Promise.all(sims.map((s) => obtenerIntento(s.id, uid)));
  return sims.map((s, i) => ({ s, intento: intentos[i] ?? null }));
}

function Fila({ s, intento }: { s: Simulacro; intento: Intento | null }) {
  const estado = estadoSimulacro(s, intento);
  return (
    <Card className="flex flex-wrap items-center gap-gutter-md">
      <div className="min-w-0 flex-1">
        <div className="mb-1 flex flex-wrap items-center gap-2">
          <h2 className="font-title text-title-lg">{s.titulo}</h2>
          <Badge tono={TONOS[estado]}>{t.estados[estado]}</Badge>
        </div>
        <p className="text-body-sm text-muted-light">
          {t.disponible(fechaHoraCorta(s.disponibleDesde), fechaHoraCorta(s.disponibleHasta))}
        </p>
        <p className="text-body-sm text-muted-light">{t.duracion(s.duracionMin, s.preguntas.length)}</p>
        {estado === 'rendido' && <p className="mt-1 text-body-sm">{t.esperaResultados}</p>}
      </div>
      {estado === 'abierto' && (
        <ButtonLink to={s.id} icono="edit_note">
          {t.rendir}
        </ButtonLink>
      )}
      {estado === 'resultados' && (
        <ButtonLink to={`${s.id}/resultados`} variante="outline" icono="insights">
          {t.verResultados}
        </ButtonLink>
      )}
    </Card>
  );
}

export default function SimulacrosPage() {
  const { uid } = usePerfil();
  const consulta = useDatos(`simulacros:${uid}`, () => cargar(uid));
  return (
    <Pagina titulo={t.titulo} intro={t.intro}>
      <ConDatos consulta={consulta} esVacio={(l) => l.length === 0} vacio={{ titulo: t.vacio, icono: 'assignment' }}>
        {(l) => (
          <ul className="space-y-gutter-md">
            {l.map(({ s, intento }) => (
              <li key={s.id}>
                <Fila s={s} intento={intento} />
              </li>
            ))}
          </ul>
        )}
      </ConDatos>
    </Pagina>
  );
}
