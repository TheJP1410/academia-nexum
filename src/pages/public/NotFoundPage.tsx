import { Link } from 'react-router';
import { useTituloPagina } from '../../hooks/useTituloPagina';

export default function NotFoundPage() {
  useTituloPagina('Página no encontrada');
  return (
    <div className="mx-auto max-w-contenido px-page-margin py-section-lg text-center md:px-10">
      <p className="font-mono text-mono-lg text-primary">404</p>
      <h1 className="mt-gutter-sm font-display text-display-md-mobile md:text-display-md">Página no encontrada</h1>
      <p className="mt-gutter-md text-body-lg text-muted-light">La dirección que buscas no existe o fue movida.</p>
      <Link
        to="/"
        className="mt-gutter-xl inline-block rounded-lg bg-primary px-gutter-lg py-gutter-md font-label text-label-lg text-on-primary transition-colors duration-state-change ease-state-change hover:bg-emerald-deep"
      >
        Volver al inicio
      </Link>
    </div>
  );
}
