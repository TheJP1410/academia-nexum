import { useParams } from 'react-router';
import { Badge } from '../../components/ui/Badge';
import { ButtonLink } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { EmptyState } from '../../components/ui/EmptyState';
import { StatCard } from '../../components/ui/StatCard';
import { cursos } from '../../content/cursos';
import { textosIntranet } from '../../content/intranet';
import { Alternativas } from '../../intranet/Alternativas';
import { ConDatos } from '../../intranet/ConDatos';
import { Pagina, TextoConFormulas } from '../../intranet/comunes';
import { usePerfil } from '../../intranet/usePerfil';
import { LETRAS, nota } from '../../intranet/formato';
import { aciertos } from '../../intranet/simulacros';
import type { CursoSlug } from '../../intranet/tipos';
import { useDatos } from '../../intranet/useDatos';
import { obtenerIntento, obtenerSimulacro, obtenerSolucionario } from '../../services/intranet';

const t = textosIntranet.resultados;

async function cargar(id: string, uid: string) {
  const s = await obtenerSimulacro(id);
  if (!s?.resultadosPublicados) return { s, intento: null, solucionario: null };
  const [intento, solucionario] = await Promise.all([obtenerIntento(id, uid), obtenerSolucionario(id)]);
  return { s, intento, solucionario };
}

export default function ResultadosSimulacroPage() {
  const { id = '' } = useParams();
  const { uid } = usePerfil();
  const consulta = useDatos(`resultados:${id}:${uid}`, () => cargar(id, uid));
  const volver = <ButtonLink to="/intranet/simulacros">{textosIntranet.rendir.volver}</ButtonLink>;
  const titulo = consulta.estado === 'listo' && consulta.datos.s ? `${t.titulo}: ${consulta.datos.s.titulo}` : t.titulo;

  return (
    <Pagina titulo={titulo}>
      <ConDatos consulta={consulta}>
        {({ s, intento, solucionario }) => {
          if (!s || !s.resultadosPublicados || !solucionario) {
            return (
              <EmptyState
                icono="hourglass_top"
                titulo={t.noPublicados}
                descripcion={t.noPublicadosDesc}
                accion={volver}
              />
            );
          }
          const total = s.preguntas.length;
          const respuestas = intento?.respuestas ?? s.preguntas.map(() => null);
          const correctas = aciertos(respuestas, solucionario);
          const porCurso = cursos
            .map((c) => {
              const idx = s.preguntas.map((p, i) => (p.cursoSlug === c.slug ? i : -1)).filter((i) => i >= 0);
              const ok = idx.filter((i) => respuestas[i] === solucionario.respuestas[i]).length;
              return { slug: c.slug as CursoSlug, nombre: c.nombre, ok, total: idx.length };
            })
            .filter((c) => c.total > 0);

          return (
            <>
              {!intento ? (
                <EmptyState icono="event_busy" titulo={t.sinIntento} className="mb-gutter-lg" />
              ) : (
                <>
                  <div className="grid gap-gutter-md sm:grid-cols-3">
                    <StatCard
                      etiqueta={t.puntaje}
                      icono="grade"
                      valor={intento.puntaje !== undefined ? nota(intento.puntaje) : '—'}
                      nota={!intento.corregido ? t.porCorregir : undefined}
                    />
                    <StatCard etiqueta={t.aciertos} icono="check_circle" valor={`${correctas} / ${total}`} />
                    <StatCard
                      etiqueta={t.puesto}
                      icono="emoji_events"
                      valor={intento.puesto ? `${intento.puesto}.°` : '—'}
                    />
                  </div>
                  <Card className="mt-gutter-lg">
                    <h2 className="mb-gutter-md font-headline text-headline-sm">{t.porCurso}</h2>
                    <ul className="space-y-3">
                      {porCurso.map((c) => (
                        <li key={c.slug}>
                          <div className="mb-1 flex justify-between text-body-sm">
                            <span>{c.nombre}</span>
                            <span className="font-label">
                              {c.ok} / {c.total}
                            </span>
                          </div>
                          <div className="h-2 overflow-hidden rounded-full bg-cream" aria-hidden="true">
                            <div className="h-full bg-primary" style={{ width: `${(c.ok / c.total) * 100}%` }} />
                          </div>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </>
              )}

              <h2 className="mb-gutter-md mt-section-sm font-headline text-headline-sm">{t.solucionario}</h2>
              <ol className="space-y-gutter-md">
                {s.preguntas.map((p, i) => {
                  const r = respuestas[i] ?? null;
                  const correcta = solucionario.respuestas[i] ?? 0;
                  return (
                    <li key={i}>
                      <Card>
                        <div className="mb-gutter-sm flex flex-wrap items-center gap-2">
                          <span className="font-label text-label-sm text-muted-light">
                            {textosIntranet.banco.pregunta(i + 1, total)}
                          </span>
                          <Badge tono={r === correcta ? 'success' : r === null ? 'neutral' : 'danger'}>
                            {t.tuRespuesta}: {r === null ? t.sinRespuesta : LETRAS[r]}
                          </Badge>
                          <Badge tono="gold">
                            {t.correcta}: {LETRAS[correcta]}
                          </Badge>
                        </div>
                        <p className="mb-gutter-md text-body-lg">
                          <TextoConFormulas texto={p.enunciado} />
                        </p>
                        <Alternativas
                          etiqueta={textosIntranet.banco.pregunta(i + 1, total)}
                          alternativas={p.alternativas}
                          elegida={r}
                          correcta={correcta}
                          deshabilitado
                        />
                        {solucionario.soluciones[i] && (
                          <div className="mt-gutter-md rounded-md border-l-4 border-gold bg-cream px-4 py-3">
                            <p className="font-label text-label-md text-primary">{textosIntranet.banco.solucion}</p>
                            <TextoConFormulas texto={solucionario.soluciones[i]} />
                          </div>
                        )}
                      </Card>
                    </li>
                  );
                })}
              </ol>
              <div className="mt-gutter-lg">{volver}</div>
            </>
          );
        }}
      </ConDatos>
    </Pagina>
  );
}
