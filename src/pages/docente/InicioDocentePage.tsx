import { Link } from 'react-router';
import { useCursoFijo } from '../../admin/cursoFijo';
import { useAuth } from '../../auth/contexto';
import { Card } from '../../components/ui/Card';
import { Icon } from '../../components/ui/Icon';
import { textosDocente } from '../../content/docente';
import { Pagina } from '../../intranet/comunes';
import { nombreCurso } from '../../intranet/formato';

const t = textosDocente.inicio;

/** Inicio del panel docente (T-47): accesos a lo que puede hacer en su curso. */
export default function InicioDocentePage() {
  const { sesion } = useAuth();
  const curso = useCursoFijo() ?? '';
  const nombre = sesion.estado === 'con-perfil' ? sesion.perfil.nombre.split(' ')[0] : '';
  return (
    <Pagina titulo={`${t.saludo}${nombre ? `, ${nombre}` : ''}`} intro={`${t.tuCurso} ${nombreCurso(curso)}.`}>
      <ul className="grid gap-gutter-md sm:grid-cols-2">
        {t.accesos.map((a) => (
          <li key={a.ruta}>
            <Link to={`/docente/${a.ruta}`} className="block h-full rounded-lg focus-visible:outline-2">
              <Card interactiva className="flex h-full items-start gap-gutter-md">
                <Icon nombre={a.icono} className="text-[32px] text-primary" />
                <span>
                  <span className="block font-headline text-headline-sm">{a.titulo}</span>
                  <span className="mt-1 block text-body-sm text-muted-light">{a.texto}</span>
                </span>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-gutter-lg text-body-sm">
        <Link className="text-primary underline" to={`/cursos/${curso}`}>
          {t.verSilabo}
        </Link>
      </p>
      <p className="mt-gutter-md max-w-prose text-body-sm text-muted-light">{t.privacidad}</p>
    </Pagina>
  );
}
