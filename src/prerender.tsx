import { StrictMode } from 'react';
import { prerender } from 'react-dom/static';
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router';
import { arbolRutas } from './arbolRutas';
import { ToastProvider } from './components/ui/Toast';

/**
 * Genera el HTML de la landing al compilar (PD-22, T-39). Lo usa scripts/prerender.mjs.
 * Es el mismo árbol que dibuja main.tsx, para que React pueda adoptarlo (hidratación) sin redibujar.
 */
export async function htmlLanding(): Promise<string> {
  const manejador = createStaticHandler(arbolRutas);
  const contexto = await manejador.query(new Request('https://academianexum.web.app/'));
  if (contexto instanceof Response) throw new Error('La ruta / devolvió una redirección');
  const router = createStaticRouter(manejador.dataRoutes, contexto);
  const { prelude } = await prerender(
    <StrictMode>
      <ToastProvider>
        <StaticRouterProvider router={router} context={contexto} hydrate={false} />
      </ToastProvider>
    </StrictMode>,
  );
  return new Response(prelude).text();
}
