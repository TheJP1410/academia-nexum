import { Route, Routes } from 'react-router';
import { PaginaEnConstruccion } from '../components/temporal/PaginaEnConstruccion';
import type { RutaInfo } from '../rutas';
import NotFoundPage from './public/NotFoundPage';

/** Rutas de una zona; toda ruta desconocida dentro de la zona muestra la 404. */
export function ZonaRutas({ rutas }: { rutas: RutaInfo[] }) {
  return (
    <Routes>
      {rutas.map((r) =>
        r.path === '' ? (
          <Route key="index" index element={<PaginaEnConstruccion titulo={r.titulo} fase={r.fase} />} />
        ) : (
          <Route key={r.path} path={r.path} element={<PaginaEnConstruccion titulo={r.titulo} fase={r.fase} />} />
        ),
      )}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
