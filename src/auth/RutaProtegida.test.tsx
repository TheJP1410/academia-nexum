import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider, useLocation } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import { AuthContext } from './contexto';
import { RutaProtegida } from './RutaProtegida';
import type { Perfil, Sesion } from './tipos';

const alumno: Perfil = { uid: 'a', rol: 'alumno', nombre: 'Alumno Demo', email: 'a@ejemplo.test', activo: true };
const admin: Perfil = { uid: 'b', rol: 'admin', nombre: 'Admin Demo', email: 'b@ejemplo.test', activo: true };

function DondeEstoy() {
  const { pathname, search } = useLocation();
  return <p>en {pathname + search}</p>;
}

function renderCon(sesion: Sesion, url: string) {
  const router = createMemoryRouter(
    [
      { path: '/intranet/*', element: <RutaProtegida rol="alumno">zona alumno</RutaProtegida> },
      { path: '/admin/*', element: <RutaProtegida rol="admin">zona admin</RutaProtegida> },
      { path: '*', element: <DondeEstoy /> },
    ],
    { initialEntries: [url] },
  );
  render(
    <AuthContext.Provider value={{ sesion, cerrarSesion: vi.fn(() => Promise.resolve()) }}>
      <RouterProvider router={router} />
    </AuthContext.Provider>,
  );
  return router;
}

describe('RutaProtegida', () => {
  it('sin sesión, /intranet y /admin redirigen a /login guardando la ruta pedida', () => {
    renderCon({ estado: 'anonimo' }, '/intranet/notas');
    expect(screen.getByText('en /login?redirigir=%2Fintranet%2Fnotas')).toBeInTheDocument();
  });

  it('sin sesión, /admin también redirige a /login', () => {
    renderCon({ estado: 'anonimo' }, '/admin');
    expect(screen.getByText('en /login?redirigir=%2Fadmin')).toBeInTheDocument();
  });

  it('tras "Cerrar sesión" va a /login sin guardar la ruta', () => {
    renderCon({ estado: 'anonimo', porSalida: true }, '/intranet/notas');
    expect(screen.getByText('en /login')).toBeInTheDocument();
  });

  it('mientras carga muestra un indicador y no el contenido', () => {
    renderCon({ estado: 'cargando' }, '/admin');
    expect(screen.getByRole('status')).toHaveTextContent('Verificando tu sesión');
    expect(screen.queryByText('zona admin')).not.toBeInTheDocument();
  });

  it('un alumno no entra a /admin: vuelve a su intranet', () => {
    renderCon({ estado: 'con-perfil', perfil: alumno }, '/admin/alumnos');
    expect(screen.getByText('zona alumno')).toBeInTheDocument();
    expect(screen.queryByText('zona admin')).not.toBeInTheDocument();
  });

  it('un admin en /intranet va a /admin', () => {
    renderCon({ estado: 'con-perfil', perfil: admin }, '/intranet');
    expect(screen.getByText('zona admin')).toBeInTheDocument();
  });

  it('cada rol ve su zona', () => {
    renderCon({ estado: 'con-perfil', perfil: alumno }, '/intranet');
    expect(screen.getByText('zona alumno')).toBeInTheDocument();
  });

  it('un alumno inactivo ve "Acceso suspendido" y no el contenido', () => {
    renderCon({ estado: 'con-perfil', perfil: { ...alumno, activo: false } }, '/intranet');
    expect(screen.getByRole('heading', { name: 'Acceso suspendido' })).toBeInTheDocument();
    expect(screen.queryByText('zona alumno')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Cerrar sesión/ })).toBeInTheDocument();
  });

  it('una cuenta sin perfil no entra', () => {
    renderCon({ estado: 'sin-perfil', uid: 'x' }, '/admin');
    expect(screen.getByRole('heading', { name: 'Cuenta sin acceso' })).toBeInTheDocument();
    expect(screen.queryByText('zona admin')).not.toBeInTheDocument();
  });

  it('si no se pudo leer el perfil, ofrece reintentar', () => {
    renderCon({ estado: 'error', uid: 'x' }, '/intranet');
    expect(screen.getByRole('alert')).toHaveTextContent('No se pudo cargar tu cuenta');
    expect(screen.getByRole('button', { name: /Reintentar/ })).toBeInTheDocument();
  });
});
