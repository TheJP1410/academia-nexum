import { NavLink, useParams } from 'react-router';
import { FondoFormulas } from '../../components/decor/Fondos';
import { ButtonLink } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Icon } from '../../components/ui/Icon';
import { Badge, type TonoBadge } from '../../components/ui/Badge';
import { Texto } from '../../components/ui/PendienteTag';
import { buscarCurso, cursos, type Curso, type NivelTema } from '../../content/cursos';
import { esPendiente } from '../../content/pendiente';
import { sitio } from '../../content/sitio';
import { useTituloPagina } from '../../hooks/useTituloPagina';
import { cn } from '../../utils/cn';
import NotFoundPage from './NotFoundPage';

const NIVELES: NivelTema[] = ['basico', 'intermedio', 'avanzado'];

const NIVEL: Record<NivelTema, { etiqueta: string; publico: string; tono: TonoBadge }> = {
  basico: { etiqueta: 'Básico', publico: '1.° a 5.° de secundaria', tono: 'neutral' },
  intermedio: { etiqueta: 'Intermedio', publico: '3.° a 5.° de secundaria', tono: 'success' },
  avanzado: { etiqueta: 'Avanzado', publico: '4.° y 5.° de secundaria', tono: 'dark' },
};

export default function SilaboPage() {
  const { slug } = useParams();
  const curso = buscarCurso(slug);
  if (!curso) return <NotFoundPage />;
  return <Silabo curso={curso} />;
}

function Silabo({ curso }: { curso: Curso }) {
  const { silabo } = curso;
  useTituloPagina(`Sílabo de ${curso.nombre}`, `Sílabo del curso de ${curso.nombre} del ${sitio.ciclo}.`);

  return (
    <>
      <section className="relative overflow-hidden bg-emerald-deep bg-math-grid-dark py-section-sm text-on-emerald-deep">
        <FondoFormulas />
        <div className="relative mx-auto flex max-w-contenido flex-col gap-gutter-lg px-page-margin lg:px-10">
          <p className="font-label text-label-md tracking-wider text-gold uppercase">Sílabo · {sitio.ciclo}</p>
          <h1 className="flex items-center gap-gutter-md font-headline text-display-md-mobile md:text-display-md">
            <Icon nombre={curso.icono} className="text-gold" />
            {curso.nombre}
          </h1>
          <nav aria-label="Cursos" className="flex flex-wrap gap-gutter-sm">
            {cursos.map((c) => (
              <NavLink
                key={c.slug}
                to={`/cursos/${c.slug}`}
                className={({ isActive }) =>
                  cn(
                    'inline-flex min-h-11 items-center rounded-full border px-4 font-label text-label-md transition-colors duration-state-change',
                    isActive
                      ? 'border-gold bg-gold text-on-gold'
                      : 'border-outline-dark text-muted-dark hover:border-gold hover:text-on-emerald-deep',
                  )
                }
              >
                {c.nombre}
              </NavLink>
            ))}
          </nav>
        </div>
      </section>

      <div className="mx-auto grid max-w-contenido grid-cols-1 gap-gutter-lg px-page-margin py-section-sm lg:grid-cols-3 lg:px-10">
        <Card className="lg:col-span-1 lg:self-start">
          <h2 className="mb-gutter-sm font-headline text-headline-sm">Objetivo</h2>
          <Texto valor={silabo.objetivo} />
          <h2 className="mt-gutter-lg mb-gutter-sm font-headline text-headline-sm">Sumilla</h2>
          <p className="text-body-sm text-muted-light">{silabo.sumilla}</p>
          <h2 className="mt-gutter-lg mb-gutter-sm font-headline text-headline-sm">Número de temas</h2>
          <p className="text-body-md">
            {curso.numeroTemas} temas en {silabo.semanas.length} semanas
          </p>
          <h2 className="mt-gutter-lg mb-gutter-sm font-headline text-headline-sm">Niveles</h2>
          <dl className="grid grid-cols-[auto_1fr] items-center gap-x-gutter-sm gap-y-2 text-body-sm">
            {NIVELES.map((n) => (
              <div key={n} className="contents">
                <dt>
                  <Badge tono={NIVEL[n].tono}>{NIVEL[n].etiqueta}</Badge>
                </dt>
                <dd className="text-muted-light">{NIVEL[n].publico}</dd>
              </div>
            ))}
          </dl>
          {silabo.pdf && !esPendiente(silabo.pdf) && (
            <a
              href={silabo.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-gutter-lg inline-flex items-center gap-2 font-label text-label-md text-primary underline"
            >
              <Icon nombre="download" /> Descargar sílabo (PDF)
            </a>
          )}
        </Card>

        <Card className="lg:col-span-2">
          <h2 className="mb-gutter-md font-headline text-headline-sm">Temario por semana</h2>
          <ol className="flex flex-col divide-y divide-outline-light">
            {silabo.semanas.map((s) => (
              <li key={s.semana} className="py-gutter-md first:pt-0">
                <h3 className="mb-gutter-sm font-headline text-headline-sm">
                  <span className="mr-2 font-label text-label-md text-primary">Semana {s.semana}</span>
                  {s.tema}
                </h3>
                <ul className="flex flex-col gap-3">
                  {s.contenidos.map((c) => (
                    <li key={c.titulo} className="text-body-sm">
                      <span className="flex flex-wrap items-center gap-2">
                        <strong className="font-semibold">{c.titulo}</strong>
                        <Badge tono={NIVEL[c.nivel].tono}>{NIVEL[c.nivel].etiqueta}</Badge>
                      </span>
                      <span className="mt-0.5 block text-muted-light">{c.detalle}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          {silabo.nota && <p className="mt-gutter-md text-body-sm text-muted-light">{silabo.nota}</p>}
        </Card>

        <div className="flex flex-wrap gap-gutter-sm lg:col-span-3">
          <ButtonLink to="/matricula" iconoFinal="arrow_forward">
            Matricúlate
          </ButtonLink>
          <ButtonLink to="/#cursos" variante="outline" icono="arrow_back">
            Ver todos los cursos
          </ButtonLink>
        </div>
      </div>
    </>
  );
}
