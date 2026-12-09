import type { ReactNode } from 'react';
import { Route, Routes } from 'react-router';
import { PaginaEnConstruccion } from '../components/temporal/PaginaEnConstruccion';
import type { RutaInfo } from '../rutas';
import NotFoundPage from './public/NotFoundPage';

/** Rutas de una zona; toda ruta desconocida dentro de la zona muestra la 404. */
interface Props {
  rutas: RutaInfo[];
  /** Pantallas ya implementadas, por path; el resto muestra "En construcción". */
  paginas?: Partial<Record<string, ReactNode>>;
  extra?: ReactNode;
}

export function ZonaRutas({ rutas, paginas = {}, extra }: Props) {
  return (
    <Routes>
      {rutas.map((r) => {
        const elemento = paginas[r.path] ?? <PaginaEnConstruccion titulo={r.titulo} fase={r.fase} />;
        return r.path === '' ? (
          <Route key="index" index element={elemento} />
        ) : (
          <Route key={r.path} path={r.path} element={elemento} />
        );
      })}
      {extra}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
