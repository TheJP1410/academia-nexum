import { NavLink, useParams } from 'react-router';
import { FondoFormulas } from '../../components/decor/Fondos';
import { ButtonLink } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Icon } from '../../components/ui/Icon';
import { PendienteTag, Texto } from '../../components/ui/PendienteTag';
import { buscarCurso, cursos, type Curso } from '../../content/cursos';
import { esPendiente } from '../../content/pendiente';
import { sitio } from '../../content/sitio';
import { useTituloPagina } from '../../hooks/useTituloPagina';
import { cn } from '../../utils/cn';
import NotFoundPage from './NotFoundPage';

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
        <Card className="lg:col-span-1">
          <h2 className="mb-gutter-sm font-headline text-headline-sm">Objetivo</h2>
          <Texto valor={silabo.objetivo} />
          <h2 className="mt-gutter-lg mb-gutter-sm font-headline text-headline-sm">Número de temas</h2>
          {curso.numeroTemas === null ? (
            <p className="text-body-md">Próximamente</p>
          ) : (
            <Texto valor={curso.numeroTemas} />
          )}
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
          {silabo.semanas === null ? (
            <p className="text-body-md text-muted-light">
              Próximamente publicaremos el temario semana por semana de {curso.nombre}.
            </p>
          ) : esPendiente(silabo.semanas) ? (
            <PendienteTag pendiente={silabo.semanas} />
          ) : (
            <ol className="flex flex-col divide-y divide-outline-light">
              {silabo.semanas.map((s) => (
                <li key={s.semana} className="flex gap-gutter-md py-3">
                  <span className="w-24 shrink-0 font-label text-label-md text-primary">Semana {s.semana}</span>
                  <span>{s.tema}</span>
                </li>
              ))}
            </ol>
          )}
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
