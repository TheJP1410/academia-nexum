import { Link } from 'react-router';
import { Icon } from '../../components/ui/Icon';
import { Texto } from '../../components/ui/PendienteTag';
import type { DocumentoLegal } from '../../content/legal';
import { esPendiente } from '../../content/pendiente';
import { useTituloPagina } from '../../hooks/useTituloPagina';

/** Página de texto legal (privacidad, términos). Muestra un aviso de borrador visible. */
export default function LegalPage({ documento }: { documento: DocumentoLegal }) {
  useTituloPagina(documento.titulo);

  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-gutter-lg px-page-margin py-section-sm">
      <header className="flex flex-col gap-gutter-sm">
        <h1 className="font-headline text-display-md-mobile md:text-display-md">{documento.titulo}</h1>
        <p
          role="note"
          className="flex items-start gap-gutter-sm rounded-md border border-dashed border-gold bg-gold/10 p-gutter-md text-body-sm"
        >
          <Icon nombre="gavel" className="text-on-gold" />
          <span>
            Borrador ({documento.version}): este texto aún no ha sido revisado legalmente y puede cambiar antes del
            lanzamiento.
          </span>
        </p>
      </header>

      <ol className="flex flex-col gap-gutter-lg">
        {documento.secciones.map((s, i) => (
          <li key={s.titulo} className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-sm">
              {i + 1}. {s.titulo}
            </h2>
            {s.parrafos.map((p, j) => (
              <p key={j} className="text-body-md">
                {p.map((frag, k) => (esPendiente(frag) ? <Texto key={k} valor={frag} /> : frag))}
              </p>
            ))}
            {s.titulo === 'Reclamos' && (
              <Link to="/libro-de-reclamaciones" className="font-label text-label-md text-primary underline">
                Ir al Libro de Reclamaciones
              </Link>
            )}
          </li>
        ))}
      </ol>
    </article>
  );
}
