import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { arbolRutas } from './arbolRutas';
import { ToastProvider } from './components/ui/Toast';
import './index.css';

const raiz = document.getElementById('root');
if (!raiz) throw new Error('No se encontró el elemento #root');

const app = (
  <StrictMode>
    <ToastProvider>
      <RouterProvider router={createBrowserRouter(arbolRutas)} />
    </ToastProvider>
  </StrictMode>
);

// dist/index.html trae la landing ya dibujada (prerender, PD-22): React la "adopta" sin volver a dibujarla.
// El resto de rutas llega con #root vacío (dist/app.html).
if (window.location.pathname === '/' && raiz.hasChildNodes()) {
  hydrateRoot(raiz, app);
} else {
  raiz.replaceChildren();
  createRoot(raiz).render(app);
}
