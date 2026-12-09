import { fireEvent, render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import RecuperarContrasenaPage from './RecuperarContrasenaPage';

const llamadas = vi.fn();
let falla = false;
vi.mock('../../auth/servicio', () => ({
  recuperarContrasena: (...a: unknown[]) => {
    llamadas(...a);
    return falla
      ? Promise.reject(Object.assign(new Error('x'), { code: 'auth/network-request-failed' }))
      : Promise.resolve();
  },
  motivoDeError: () => 'sinConexion',
}));

function renderPagina() {
  const router = createMemoryRouter([{ path: '*', element: <RecuperarContrasenaPage /> }], {
    initialEntries: ['/recuperar-contrasena'],
  });
  render(<RouterProvider router={router} />);
}

describe('RecuperarContrasenaPage', () => {
  beforeEach(() => {
    llamadas.mockClear();
    falla = false;
  });

  it('muestra un mensaje neutro tras enviar (no revela si el correo existe)', async () => {
    renderPagina();
    fireEvent.change(screen.getByLabelText(/^Correo/), { target: { value: 'quien-sea@ejemplo.test' } });
    fireEvent.click(screen.getByRole('button', { name: /Enviar enlace/ }));
    expect(await screen.findByRole('status')).toHaveTextContent('Si el correo está registrado');
    expect(llamadas).toHaveBeenCalledWith('quien-sea@ejemplo.test');
  });

  it('si falla la conexión lo dice y permite reintentar', async () => {
    falla = true;
    renderPagina();
    fireEvent.change(screen.getByLabelText(/^Correo/), { target: { value: 'quien-sea@ejemplo.test' } });
    fireEvent.click(screen.getByRole('button', { name: /Enviar enlace/ }));
    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo enviar');
    expect(screen.getByRole('button', { name: /Enviar enlace/ })).toBeInTheDocument();
  });
});
