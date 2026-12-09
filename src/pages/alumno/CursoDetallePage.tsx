import { useParams } from 'react-router';
import { ButtonLink } from '../../components/ui/Button';
import { buscarCurso } from '../../content/cursos';
import { textosIntranet } from '../../content/intranet';
import { ConDatos } from '../../intranet/ConDatos';
import { Pagina } from '../../intranet/comunes';
import { usePerfil } from '../../intranet/usePerfil';
import { ListaClases, ListaMateriales } from '../../intranet/listas';
import type { CursoSlug } from '../../intranet/tipos';
import { useDatos } from '../../intranet/useDatos';
import { listarClases, listarMateriales } from '../../services/intranet';
import NotFoundPage from '../public/NotFoundPage';

const t = textosIntranet.cursos;

export default function CursoDetallePage() {
  const { slug } = useParams();
  const curso = buscarCurso(slug);
  const { uid } = usePerfil();
  const s = curso?.slug as CursoSlug;
  const clases = useDatos(curso ? `clases:${s}` : null, () => listarClases(s));
  const materiales = useDatos(curso ? `materiales:${s}` : null, () => listarMateriales(s));
  if (!curso) return <NotFoundPage />;

  return (
    <Pagina
      titulo={curso.nombre}
      acciones={
        <ButtonLink to={`/cursos/${curso.slug}`} variante="outline" icono="menu_book">
          {t.verSilabo}
        </ButtonLink>
      }
    >
      <section aria-labelledby="t-clases" className="mb-section-sm">
        <h2 id="t-clases" className="mb-gutter-md font-headline text-headline-sm">
          {t.clases}
        </h2>
        <ConDatos
          consulta={clases}
          esVacio={(l) => l.length === 0}
          vacio={{ titulo: t.sinClases, icono: 'videocam_off' }}
        >
          {(l) => <ListaClases clases={l} uid={uid} mostrarCurso={false} />}
        </ConDatos>
      </section>
      <section aria-labelledby="t-material">
        <h2 id="t-material" className="mb-gutter-md font-headline text-headline-sm">
          {t.material}
        </h2>
        <ConDatos
          consulta={materiales}
          esVacio={(l) => l.length === 0}
          vacio={{ titulo: t.sinMaterial, icono: 'folder_off' }}
        >
          {(l) => <ListaMateriales materiales={l} mostrarCurso={false} />}
        </ConDatos>
      </section>
    </Pagina>
  );
}
