import { useParams } from 'react-router';
import { useTituloPagina } from '../../hooks/useTituloPagina';

interface Props {
  titulo: string;
  fase: number;
}

/**
 * Pantalla aún no implementada: solo muestra su título.
 * Cada pantalla real la reemplaza en la fase indicada.
 */
export function PaginaEnConstruccion({ titulo, fase }: Props) {
  useTituloPagina(titulo);
  const params = useParams();
  const parametros = Object.entries(params).filter(([clave]) => clave !== '*');

  return (
    <div className="mx-auto max-w-contenido px-page-margin py-section-sm md:px-10">
      <p className="font-label text-label-md uppercase tracking-wide text-primary">En construcción · Fase {fase}</p>
      <h1 className="mt-gutter-sm font-display text-display-md-mobile md:text-display-md">{titulo}</h1>
      {parametros.length > 0 && (
        <p className="mt-gutter-md font-mono text-mono-sm text-muted-light">
          {parametros.map(([clave, valor]) => `${clave} = ${valor}`).join(' · ')}
        </p>
      )}
    </div>
  );
}
