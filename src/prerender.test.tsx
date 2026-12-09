import { act, StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { prerender } from 'react-dom/static';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import { arbolRutas } from './arbolRutas';
import { ToastProvider } from './components/ui/Toast';
import { htmlLanding } from './prerender';

/**
 * En la compilación el HTML se genera en otro proceso. Aquí el renderizador de servidor y el del navegador
 * comparten módulos, y el de servidor deja activos los contextos de la última tarea: un render vacío los
 * devuelve a su valor inicial antes de hidratar.
 */
async function generarHtml() {
  const html = await htmlLanding();
  await prerender(<span />);
  return html;
}

describe('prerender de la landing (PD-22)', () => {
  it('genera el hero con la cuenta regresiva en guiones', async () => {
    const html = await generarHtml();
    expect(html).toContain('id="inicio-titulo"');
    expect(html).toContain('>--<');
  });

  it('React adopta el HTML sin diferencias (hidratación limpia)', async () => {
    const raiz = document.createElement('div');
    raiz.innerHTML = await generarHtml();
    document.body.appendChild(raiz);
    // innerHTML no ejecuta <script> (y jsdom aquí no los corre): se evalúan como lo haría el navegador
    // al leer la página. Colocan el formulario de contacto, que se generó en una segunda pasada.
    for (const s of raiz.querySelectorAll('script')) (0, eval)(s.textContent ?? '');
    await new Promise((r) => setTimeout(r, 100));
    expect(raiz.querySelector('template[id^="B:"]')).toBeNull();
    const titulo = raiz.querySelector('#inicio-titulo');
    const errores = vi.fn();

    await act(async () => {
      hydrateRoot(
        raiz,
        <StrictMode>
          <ToastProvider>
            <RouterProvider router={createMemoryRouter(arbolRutas, { initialEntries: ['/'] })} />
          </ToastProvider>
        </StrictMode>,
        { onRecoverableError: errores },
      );
      await new Promise((r) => setTimeout(r, 300));
    });

    expect(errores).not.toHaveBeenCalled();
    // Mismo nodo: React no redibujó el hero.
    expect(raiz.querySelector('#inicio-titulo')).toBe(titulo);
    expect(raiz.querySelector('[role="timer"]')?.textContent).not.toContain('--');
    raiz.remove();
  });
});
