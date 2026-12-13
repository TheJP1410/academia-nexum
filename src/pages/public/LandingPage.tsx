import { lazy, Suspense, type ReactNode } from 'react';
import { Link } from 'react-router';
import { CuentaRegresiva } from '../../components/CuentaRegresiva';
import { HorarioSemanal } from '../../components/HorarioSemanal';
import { FondoFormulas, RedDeNodos } from '../../components/decor/Fondos';
import { ButtonLink } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { EmptyState } from '../../components/ui/EmptyState';
import { Icon } from '../../components/ui/Icon';
import { Spinner } from '../../components/ui/Spinner';
import { PendienteTag, Texto } from '../../components/ui/PendienteTag';
import flyerBecas from '../../assets/becas/flyer-concurso-becas.webp';
import { concursoBecas } from '../../content/becas';
import { cursos } from '../../content/cursos';
import {
  docentes,
  hero,
  horarios,
  material,
  metodologia,
  nosotros,
  pagos,
  perfiles,
  preguntasFrecuentes,
  universidades,
} from '../../content/landing';
import { esPendiente } from '../../content/pendiente';
import { contacto, fechasCiclo, sitio } from '../../content/sitio';
import { Accordion } from '../../components/ui/Accordion';
import { useAncla } from '../../hooks/useAncla';
import { useTituloPagina } from '../../hooks/useTituloPagina';
import { cn } from '../../utils/cn';

// El formulario de contacto (React Hook Form + Zod) se carga aparte para no pesar en la landing.
const FormularioContacto = lazy(() =>
  import('../../components/FormularioContacto').then((m) => ({ default: m.FormularioContacto })),
);

const CONTENEDOR = 'mx-auto max-w-contenido px-page-margin lg:px-10';

function Seccion({
  id,
  titulo,
  bajada,
  fondo = 'crema',
  children,
}: {
  id: string;
  titulo: string;
  bajada?: ReactNode;
  fondo?: 'crema' | 'crema-oscuro' | 'oscuro';
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className={cn(
        'scroll-mt-20 py-section-sm lg:py-section-lg',
        fondo === 'crema' && 'bg-cream text-on-cream',
        fondo === 'crema-oscuro' && 'bg-cream-dark text-on-cream-dark',
        fondo === 'oscuro' && 'bg-emerald-deep text-on-emerald-deep',
      )}
    >
      <div className={cn(CONTENEDOR, 'flex flex-col gap-gutter-xl')}>
        <div className="flex max-w-2xl flex-col gap-gutter-sm">
          <h2 id={`${id}-titulo`} className="font-headline text-headline-lg-mobile text-balance lg:text-headline-lg">
            {titulo}
          </h2>
          {bajada && (
            <p className={cn('text-body-md', fondo === 'oscuro' ? 'text-muted-dark' : 'text-muted-light')}>{bajada}</p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}

function IconoCaja({ nombre }: { nombre: string }) {
  return (
    <div className="flex size-11 items-center justify-center rounded-lg bg-emerald-deep text-gold">
      <Icon nombre={nombre} />
    </div>
  );
}

// Texto plano (sin KaTeX) para no cargar ~260 kB en la landing.
const FORMULAS_HERO = ['(a + b)² = a² + 2ab + b²', 'sen²θ + cos²θ = 1', 'A = ½ · b · h', 'MCD · MCM = a · b'];

/** Imagen del hero: composición local (sin imágenes de Stitch, PD-20). */
function PizarraHero() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full max-w-[460px] overflow-hidden rounded-xl border border-gold/40 bg-emerald-glass/60 p-gutter-lg shadow-lg backdrop-blur-md"
    >
      <RedDeNodos className="opacity-60" />
      <ul className="relative flex flex-col gap-gutter-md font-headline text-headline-sm text-on-emerald-deep">
        {FORMULAS_HERO.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
    </div>
  );
}

export default function LandingPage() {
  useTituloPagina('');
  useAncla();

  return (
    <>
      {/* Hero */}
      <section
        id="inicio"
        aria-labelledby="inicio-titulo"
        className="relative scroll-mt-20 overflow-hidden bg-emerald-deep bg-math-grid-dark py-section-sm text-on-emerald-deep lg:py-section-lg"
      >
        <FondoFormulas />
        <div className={cn(CONTENEDOR, 'relative grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12')}>
          <div className="flex flex-col items-start gap-gutter-lg lg:col-span-7">
            <span className="inline-flex items-center gap-gutter-sm rounded-full border border-gold bg-emerald-glass px-3 py-1 text-on-emerald-glass">
              <span className="size-2 rounded-full bg-emerald-bright" aria-hidden="true" />
              <span className="font-label text-label-sm">{hero.insignia}</span>
            </span>
            <h1
              id="inicio-titulo"
              className="font-headline text-display-lg-mobile text-balance text-on-emerald-deep lg:text-display-lg"
            >
              {hero.titulo}
            </h1>
            <p className="max-w-prose text-body-lg text-pretty text-muted-dark">{hero.bajada}</p>
            <Texto valor={hero.lema} />
            <div className="flex flex-wrap items-center gap-gutter-md pt-2">
              <ButtonLink to="/matricula" tamano="lg" iconoFinal="arrow_forward">
                Matricúlate ahora
              </ButtonLink>
              <ButtonLink to="/#cursos" variante="secondary" tamano="lg">
                Ver cursos
              </ButtonLink>
            </div>
            <Link
              to="/#becas"
              className="inline-flex items-center gap-2 rounded-lg border border-gold/60 bg-emerald-glass px-4 py-2 text-on-emerald-glass transition-colors duration-state-change hover:border-gold"
            >
              <Icon nombre="emoji_events" className="text-gold" />
              <span className="text-body-sm">{concursoBecas.avisoHero}</span>
              <Icon nombre="arrow_forward" className="text-[18px] text-gold" />
            </Link>
          </div>
          <div className="flex justify-center lg:col-span-5">
            <PizarraHero />
          </div>
        </div>
      </section>

      {/* Cuenta regresiva */}
      <section aria-label="Cuenta regresiva" className="border-b border-outline-light bg-cream py-section-sm">
        <div className={CONTENEDOR}>
          <CuentaRegresiva fecha={fechasCiclo.inicio} ciclo={sitio.ciclo} />
        </div>
      </section>

      {/* Universidades (T-10) */}
      <section
        id="universidades"
        aria-labelledby="universidades-titulo"
        className="scroll-mt-20 border-b border-outline-light bg-cream-dark py-8 text-on-cream-dark"
      >
        <div className={cn(CONTENEDOR, 'flex flex-col items-center gap-gutter-md text-center')}>
          <h2 id="universidades-titulo" className="font-label text-label-md tracking-wider text-muted-light uppercase">
            Prepárate para postular a
          </h2>
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {universidades.map((u) => (
              <li key={u.sigla} className="font-headline text-headline-sm text-emerald-deep">
                {u.sigla}
                {u.nombre && <span className="ml-1 font-body text-body-sm text-muted-light">({u.nombre})</span>}
              </li>
            ))}
            <li className="font-title text-title-md text-muted-light italic">y más</li>
          </ul>
        </div>
      </section>

      <Seccion id="becas" titulo={concursoBecas.titulo} bajada={concursoBecas.bajada} fondo="oscuro">
        <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
          <div className="flex flex-col gap-gutter-lg">
            <p className="font-label text-label-md tracking-wider text-gold uppercase">{concursoBecas.etiqueta}</p>
            <ul className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
              {concursoBecas.premios.map((p) => (
                <li key={p.puesto}>
                  <Card variante="glass" className="flex h-full items-center gap-gutter-md">
                    <Icon nombre="emoji_events" className="text-[32px] text-gold" />
                    <div>
                      <p className="font-label text-label-md text-muted-dark">{p.puesto}</p>
                      <p className="font-headline text-headline-sm">{p.premio}</p>
                    </div>
                  </Card>
                </li>
              ))}
            </ul>
            <dl className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
              {concursoBecas.datos.map((d) => (
                <div key={d.etiqueta}>
                  <dt className="flex items-center gap-gutter-sm font-label text-label-md text-muted-dark">
                    <Icon nombre={d.icono} className="text-gold" />
                    {d.etiqueta}
                  </dt>
                  <dd className="pl-8">{d.valor}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-col gap-gutter-sm">
              <p>{concursoBecas.temario}</p>
              <ul className="flex flex-wrap gap-gutter-sm">
                {cursos.map((c) => (
                  <li key={c.slug}>
                    <Link
                      to={`/cursos/${c.slug}`}
                      className="inline-flex min-h-11 items-center rounded-full border border-outline-dark px-4 font-label text-label-md transition-colors duration-state-change hover:border-gold hover:text-gold"
                    >
                      Sílabo de {c.nombre}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col items-start gap-gutter-sm">
              <a
                href={concursoBecas.formulario}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gold px-6 font-label text-label-lg text-on-gold transition-colors duration-state-change hover:bg-gold/90"
              >
                {concursoBecas.textoFormulario}
                <Icon nombre="open_in_new" className="text-[20px]" />
                <span className="sr-only"> (se abre en otra pestaña)</span>
              </a>
              <p className="text-body-sm text-muted-dark">{concursoBecas.aviso}</p>
            </div>
          </div>
          <img
            src={flyerBecas}
            alt={concursoBecas.flyerAlt}
            width={640}
            height={803}
            loading="lazy"
            decoding="async"
            className="mx-auto h-auto w-full max-w-sm rounded-lg border border-gold/50 shadow-lg"
          />
        </div>
      </Seccion>

      <Seccion id="dirigido" titulo="¿A quién va dirigido el ciclo?">
        <ul className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
          {perfiles.map((p) => (
            <li key={p.titulo}>
              <Card variante="cream" className="flex h-full items-center gap-gutter-md">
                <IconoCaja nombre={p.icono} />
                <h3 className="font-title text-title-md">{p.titulo}</h3>
              </Card>
            </li>
          ))}
        </ul>
      </Seccion>

      <Seccion id="nosotros" titulo="Sobre NEXUM" bajada={sitio.tipo} fondo="crema-oscuro">
        <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
          <Card>
            <h3 className="mb-gutter-sm font-headline text-headline-sm">Nuestra misión</h3>
            <Texto valor={nosotros.mision} />
          </Card>
          <Card>
            <h3 className="mb-gutter-sm font-headline text-headline-sm">Nuestra visión</h3>
            <Texto valor={nosotros.vision} />
          </Card>
          <div className="flex flex-col gap-gutter-md md:col-span-2">
            <h3 className="font-headline text-headline-sm">¿Por qué NEXUM?</h3>
            <ul className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {nosotros.porQue.map((b) => (
                <li key={b.titulo}>
                  <Card className="h-full">
                    <h4 className="font-title text-title-md">{b.titulo}</h4>
                    <p className="mt-1 text-body-sm text-muted-light">{b.texto}</p>
                  </Card>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Seccion>

      <Seccion id="cursos" titulo="Cursos del ciclo">
        <ul className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
          {cursos.map((c) => (
            <li key={c.slug}>
              <Card interactiva className="flex h-full flex-col gap-gutter-md">
                <IconoCaja nombre={c.icono} />
                <h3 className="font-headline text-headline-md">{c.nombre}</h3>
                <p className="text-body-sm text-muted-light">
                  <Texto valor={c.descripcion} />
                </p>
                <p className="text-label-md">{c.numeroTemas} temas en 8 semanas</p>
                <ButtonLink to={`/cursos/${c.slug}`} variante="outline" iconoFinal="arrow_forward" className="mt-auto">
                  Ver sílabo<span className="sr-only"> de {c.nombre}</span>
                </ButtonLink>
              </Card>
            </li>
          ))}
        </ul>
      </Seccion>

      <Seccion id="metodologia" titulo="Metodología" fondo="oscuro">
        <ol className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
          {metodologia.map((m) => (
            <li key={m.titulo}>
              <Card variante="glass" className="h-full">
                <p className="font-label text-label-md tracking-wider text-muted-dark uppercase">{m.paso}</p>
                <h3 className="mt-1 font-headline text-headline-sm">{m.titulo}</h3>
                <p className="mt-gutter-sm text-body-sm text-muted-dark">{m.texto}</p>
              </Card>
            </li>
          ))}
        </ol>
      </Seccion>

      <Seccion id="horarios" titulo="Modalidad y horarios">
        <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-3">
          <Card variante="cream">
            <IconoCaja nombre="laptop_chromebook" />
            <h3 className="mt-gutter-md font-title text-title-md">Modalidad</h3>
            <p className="text-body-md">{horarios.modalidad}</p>
          </Card>
          <Card variante="cream">
            <IconoCaja nombre="schedule" />
            <h3 className="mt-gutter-md font-title text-title-md">Turnos y horarios</h3>
            <p className="text-body-md">{horarios.turnos}</p>
            <HorarioSemanal dias={horarios.cursosPorDia} className="mt-gutter-sm" />
          </Card>
          <Card variante="cream">
            <IconoCaja nombre="videocam" />
            <h3 className="mt-gutter-md font-title text-title-md">Clases en vivo</h3>
            <p className="text-body-md">{horarios.plataforma}</p>
          </Card>
        </div>
        <ButtonLink to="/cronograma" variante="outline" iconoFinal="calendar_month" className="self-start">
          Ver cronograma
        </ButtonLink>
      </Seccion>

      <Seccion id="docentes" titulo="Plana docente" fondo="crema-oscuro">
        {esPendiente(docentes) ? (
          <Card>
            <PendienteTag pendiente={docentes} />
          </Card>
        ) : (
          <ul className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
            {docentes.map((d) => (
              <li key={d.nombre}>
                <Card className="flex h-full flex-col gap-gutter-sm">
                  <div>
                    <h3 className="font-title text-title-lg">{d.nombre}</h3>
                    <p className="text-label-md text-primary">
                      {d.curso} · {d.formacion}
                    </p>
                  </div>
                  {d.presentacion.map((p) => (
                    <p key={p} className="text-body-sm">
                      {p}
                    </p>
                  ))}
                  {d.porQue && (
                    <>
                      <p className="font-label text-label-md">{d.porQue.titulo}</p>
                      <ol className="flex list-decimal flex-col gap-2 pl-5 text-body-sm">
                        {d.porQue.puntos.map((r) => (
                          <li key={r.titulo}>
                            <strong className="font-semibold">{r.titulo}:</strong>{' '}
                            <span className="text-muted-light">{r.texto}</span>
                          </li>
                        ))}
                      </ol>
                    </>
                  )}
                  {d.cierre && <p className="mt-auto pt-gutter-sm font-semibold text-primary">{d.cierre}</p>}
                </Card>
              </li>
            ))}
          </ul>
        )}
      </Seccion>

      <Seccion
        id="material"
        titulo="Material académico"
        bajada="Disponible para los alumnos matriculados en la intranet."
      >
        <ul className="grid grid-cols-1 gap-gutter-lg md:grid-cols-3">
          {material.map((m) => (
            <li key={m.titulo}>
              <Card variante="cream" className="h-full">
                <IconoCaja nombre={m.icono} />
                <h3 className="mt-gutter-md font-title text-title-lg">{m.titulo}</h3>
                <p className="text-body-sm text-muted-light">{m.texto}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Seccion>

      <Seccion id="pagos" titulo="Medios de pago" fondo="crema-oscuro">
        <Card className="flex flex-col gap-gutter-sm">
          <p className="text-body-md">{pagos.general}</p>
          <Texto valor={pagos.medios} />
        </Card>
      </Seccion>

      <Seccion id="noticias" titulo="Noticias y comunicados">
        <EmptyState icono="campaign" titulo="Aún no hay noticias publicadas" />
      </Seccion>

      <Seccion id="preguntas" titulo="Preguntas frecuentes" fondo="crema-oscuro">
        {esPendiente(preguntasFrecuentes) ? (
          <Card>
            <PendienteTag pendiente={preguntasFrecuentes} />
          </Card>
        ) : (
          <Accordion
            items={preguntasFrecuentes.map((p, i) => ({ id: String(i), titulo: p.pregunta, contenido: p.respuesta }))}
          />
        )}
      </Seccion>

      <Seccion id="contacto" titulo="Contacto" fondo="oscuro">
        <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-2">
          <Card variante="glass">
            <h3 className="mb-gutter-md font-headline text-headline-sm">Atención directa</h3>
            <dl className="flex flex-col gap-gutter-md">
              {(
                [
                  ['mail', 'Correo', contacto.correo],
                  ['call', 'Teléfono', contacto.telefono],
                  ['schedule', 'Horario de atención', contacto.horario],
                ] as const
              ).map(([icono, etiqueta, valor]) => (
                <div key={etiqueta}>
                  <dt className="flex items-center gap-gutter-sm font-label text-label-md text-muted-dark">
                    <Icon nombre={icono} className="text-gold" />
                    {etiqueta}
                  </dt>
                  <dd className="pl-8">
                    <Texto valor={valor} />
                  </dd>
                </div>
              ))}
              <div>
                <dt className="flex items-center gap-gutter-sm font-label text-label-md text-muted-dark">
                  <Icon nombre="photo_camera" className="text-gold" />
                  Instagram
                </dt>
                <dd className="pl-8">
                  <a
                    href={contacto.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-gold"
                  >
                    {contacto.instagram.usuario}
                    <span className="sr-only"> (se abre en otra pestaña)</span>
                  </a>
                </dd>
              </div>
            </dl>
          </Card>
          <Card>
            <Suspense fallback={<Spinner />}>
              <FormularioContacto />
            </Suspense>
          </Card>
        </div>
      </Seccion>
    </>
  );
}
