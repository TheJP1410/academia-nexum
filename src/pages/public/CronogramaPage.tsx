import { FondoFormulas } from '../../components/decor/Fondos';
import { Badge } from '../../components/ui/Badge';
import { ButtonLink } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Icon } from '../../components/ui/Icon';
import { HorarioSemanal } from '../../components/HorarioSemanal';
import { PendienteTag } from '../../components/ui/PendienteTag';
import { horarios } from '../../content/landing';
import { esPendiente, type Dato } from '../../content/pendiente';
import { eventosCronograma, fechasCiclo, sitio } from '../../content/sitio';
import { useTituloPagina } from '../../hooks/useTituloPagina';
import { fechaLarga } from '../../utils/cuentaRegresiva';

const TONO = {
  clase: 'success',
  practica: 'success',
  examen: 'neutral',
  simulacro: 'gold',
  concurso: 'gold',
  otro: 'neutral',
} as const;
const ETIQUETA = {
  clase: 'Clases',
  practica: 'Práctica',
  examen: 'Examen',
  simulacro: 'Simulacro',
  concurso: 'Concurso de becas',
  otro: 'Otro',
} as const;

function Fecha({ valor }: { valor: Dato<string> }) {
  return esPendiente(valor) ? <PendienteTag pendiente={valor} /> : <span>{fechaLarga(valor)}</span>;
}

export default function CronogramaPage() {
  useTituloPagina('Cronograma', `Fechas del ${sitio.ciclo}: inicio, clases, simulacros y cierre.`);

  return (
    <>
      <section className="relative overflow-hidden bg-emerald-deep bg-math-grid-dark py-section-sm text-on-emerald-deep">
        <FondoFormulas />
        <div className="relative mx-auto flex max-w-contenido flex-col gap-gutter-sm px-page-margin lg:px-10">
          <p className="font-label text-label-md tracking-wider text-gold uppercase">{sitio.ciclo}</p>
          <h1 className="font-headline text-display-md-mobile md:text-display-md">Cronograma</h1>
        </div>
      </section>

      <div className="mx-auto flex max-w-contenido flex-col gap-gutter-lg px-page-margin py-section-sm lg:px-10">
        <div className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
          {(
            [
              ['event', 'Inicio de clases', <Fecha key="i" valor={fechasCiclo.inicio} />],
              ['event_available', 'Fin del ciclo', <Fecha key="f" valor={fechasCiclo.fin} />],
              ['schedule', 'Turnos y horarios', horarios.turnos],
              ['view_week', 'Cursos por día', <HorarioSemanal key="c" dias={horarios.cursosPorDia} />],
            ] as const
          ).map(([icono, titulo, valor]) => (
            <Card key={titulo} variante="cream">
              <Icon nombre={icono} className="text-primary" />
              <h2 className="mt-gutter-sm font-title text-title-md">{titulo}</h2>
              <div className="mt-1">{valor}</div>
            </Card>
          ))}
        </div>

        <Card>
          <h2 className="mb-gutter-md font-headline text-headline-sm">Calendario del ciclo</h2>
          {esPendiente(eventosCronograma) ? (
            <PendienteTag pendiente={eventosCronograma} />
          ) : (
            <ol className="flex flex-col divide-y divide-outline-light">
              {eventosCronograma.map((e) => (
                <li key={e.fecha + e.titulo} className="flex flex-wrap items-center gap-gutter-md py-3">
                  <span className="w-44 font-label text-label-md text-primary">{fechaLarga(e.fecha)}</span>
                  <span className="flex-1">{e.titulo}</span>
                  <Badge tono={TONO[e.tipo]}>{ETIQUETA[e.tipo]}</Badge>
                </li>
              ))}
            </ol>
          )}
        </Card>

        <ButtonLink to="/matricula" iconoFinal="arrow_forward" className="self-start">
          Matricúlate
        </ButtonLink>
      </div>
    </>
  );
}
