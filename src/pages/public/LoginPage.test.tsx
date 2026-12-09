import { fireEvent, render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider, useLocation } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { MotivoError } from '../../content/acceso';
import LoginPage from './LoginPage';

// El mock devuelve promesas (no lanza desde vi.fn) para que Vitest no lo cuente como fallo.
const llamadas = vi.fn();
let resultado: { rol: 'alumno' | 'admin' } | { error: MotivoError } = { rol: 'alumno' };
vi.mock('../../auth/servicio', () => ({
  iniciarSesion: (...a: unknown[]) => {
    llamadas(...a);
    return 'error' in resultado
      ? Promise.reject(Object.assign(new Error('x'), { motivo: resultado.error }))
      : Promise.resolve({ uid: 'u', nombre: 'Demo', email: 'demo@ejemplo.test', activo: true, ...resultado });
  },
  motivoDeError: (e: { motivo: MotivoError }) => e.motivo,
}));

function DondeEstoy() {
  return <p>en {useLocation().pathname}</p>;
}

function renderLogin(url = '/login') {
  const router = createMemoryRouter(
    [
      { path: '/login', element: <LoginPage /> },
      { path: '*', element: <DondeEstoy /> },
    ],
    { initialEntries: [url] },
  );
  render(<RouterProvider router={router} />);
}

function ingresar(correo = 'demo@ejemplo.test', contrasena = 'secreta-demo') {
  fireEvent.change(screen.getByLabelText(/^Correo/), { target: { value: correo } });
  fireEvent.change(screen.getByLabelText(/^Contraseña/), { target: { value: contrasena } });
  fireEvent.click(screen.getByRole('button', { name: /Ingresar/ }));
}

describe('LoginPage', () => {
  beforeEach(() => {
    llamadas.mockClear();
    resultado = { rol: 'alumno' };
  });

  it('valida los campos antes de llamar a Firebase', async () => {
    renderLogin();
    ingresar('no-es-correo', '');
    expect(await screen.findByText('Ingresa un correo válido.')).toBeInTheDocument();
    expect(screen.getByText('Ingresa tu contraseña.')).toBeInTheDocument();
    expect(llamadas).not.toHaveBeenCalled();
  });

  it('un alumno entra y va a /intranet', async () => {
    renderLogin();
    ingresar();
    expect(await screen.findByText('en /intranet')).toBeInTheDocument();
    expect(llamadas).toHaveBeenCalledWith('demo@ejemplo.test', 'secreta-demo');
  });

  it('un admin entra y va a /admin', async () => {
    resultado = { rol: 'admin' };
    renderLogin();
    ingresar();
    expect(await screen.findByText('en /admin')).toBeInTheDocument();
  });

  it('respeta la ruta pedida si es de su zona', async () => {
    renderLogin('/login?redirigir=%2Fintranet%2Fnotas');
    ingresar();
    expect(await screen.findByText('en /intranet/notas')).toBeInTheDocument();
  });

  it('credenciales incorrectas: mensaje neutro y se queda en el login', async () => {
    resultado = { error: 'credenciales' };
    renderLogin();
    ingresar();
    expect(await screen.findByRole('alert')).toHaveTextContent('Correo o contraseña incorrectos.');
    expect(screen.getByLabelText(/^Contraseña/)).toHaveValue('');
  });

  it('un alumno inactivo no entra', async () => {
    resultado = { error: 'inactivo' };
    renderLogin();
    ingresar();
    expect(await screen.findByRole('alert')).toHaveTextContent('suspendido');
    expect(screen.queryByText(/^en \//)).not.toBeInTheDocument();
  });
});
