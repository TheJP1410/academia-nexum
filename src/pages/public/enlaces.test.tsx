import { render } from '@testing-library/react';
import { createMemoryRouter, matchPath, RouterProvider } from 'react-router';
import { sitio } from '../../content/sitio';
import { describe, expect, it } from 'vitest';
import { ToastProvider } from '../../components/ui/Toast';
import { cursos } from '../../content/cursos';
import { rutasAdmin, rutasAlumno, rutasPublicas, type RutaInfo } from '../../rutas';
import sitemap from '../../../public/sitemap.xml?raw';
import PublicZone from './PublicZone';

const patron = (zona: string) => (r: RutaInfo) => (r.path ? `${zona}/${r.path}` : zona || '/');
const patrones = [
  ...rutasPublicas.map(patron('')),
  ...rutasAlumno.map(patron('/intranet')),
  ...rutasAdmin.map(patron('/admin')),
];

function rutaExiste(href: string) {
  const ruta = href.split('#')[0]!.split('?')[0]!;
  if (ruta.startsWith('/cursos/')) return cursos.some((c) => `/cursos/${c.slug}` === ruta);
  return patrones.some((p) => matchPath(p, ruta));
}

const paginas = [
  ...cursos.map((c) => `/cursos/${c.slug}`),
  ...rutasPublicas.filter((r) => !r.path.includes(':')).map((r) => `/${r.path}`),
];

describe('enlaces del sitio público', () => {
  it.each(paginas)('%s no tiene enlaces internos rotos ni anclas inexistentes', async (url) => {
    const router = createMemoryRouter([{ path: '/*', element: <PublicZone /> }], { initialEntries: [url] });
    const { container, findAllByRole } = render(
      <ToastProvider>
        <RouterProvider router={router} />
      </ToastProvider>,
    );
    await findAllByRole('link');
    const hrefs = [...container.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')!);
    for (const href of hrefs) {
      if (/^(https?:|mailto:|tel:)/.test(href)) continue;
      if (href.startsWith('#')) {
        expect(container.querySelector(href), `${url} → ${href}`).not.toBeNull();
        continue;
      }
      expect(rutaExiste(href), `${url} → ${href}`).toBe(true);
    }
  });

  it('las anclas de los menús existen en la landing', async () => {
    const router = createMemoryRouter([{ path: '/*', element: <PublicZone /> }], { initialEntries: ['/'] });
    const { container, findAllByRole } = render(
      <ToastProvider>
        <RouterProvider router={router} />
      </ToastProvider>,
    );
    await findAllByRole('link');
    const anclas = [...container.querySelectorAll('a[href^="/#"]')].map((a) => a.getAttribute('href')!.slice(2));
    expect(anclas.length).toBeGreaterThan(0);
    for (const id of anclas) expect(container.querySelector(`#${id}`), id).not.toBeNull();
  });

  it('el sitemap incluye todas las páginas públicas indexables', () => {
    for (const url of paginas.filter((p) => p !== '/recuperar-contrasena')) {
      expect(sitemap, url).toContain(`<loc>${sitio.urlBase}${url}</loc>`);
    }
  });
});
