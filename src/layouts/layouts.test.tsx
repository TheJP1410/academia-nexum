import { act, fireEvent, render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
import { olvidarSesion, recordarSesion } from '../auth/sesionRecordada';
import { AdminLayout } from './AdminLayout';
import { AlumnoLayout } from './AlumnoLayout';
import { PublicLayout } from './PublicLayout';

function renderEn(elemento: React.ReactNode, url: string) {
  const router = createMemoryRouter([{ path: '*', element: elemento }], { initialEntries: [url] });
  render(<RouterProvider router={router} />);
  return router;
}

describe('PublicLayout', () => {
  it('Matricúlate lleva a /matricula e Intranet a /login', () => {
    renderEn(<PublicLayout>contenido</PublicLayout>, '/');
    expect(screen.getAllByRole('link', { name: 'Matricúlate' })[0]).toHaveAttribute('href', '/matricula');
    expect(screen.getAllByRole('link', { name: 'Intranet' })[0]).toHaveAttribute('href', '/login');
  });

  it('con una sesión abierta en el navegador, el botón lleva a la zona del rol', async () => {
    recordarSesion('alumno');
    renderEn(<PublicLayout>contenido</PublicLayout>, '/');
    expect(screen.getAllByRole('link', { name: 'Mi intranet' })[0]).toHaveAttribute('href', '/intranet');
    act(() => recordarSesion('admin'));
    expect(screen.getAllByRole('link', { name: 'Panel admin' })[0]).toHaveAttribute('href', '/admin');
    act(() => olvidarSesion());
    expect(screen.getAllByRole('link', { name: 'Intranet' })[0]).toHaveAttribute('href', '/login');
  });

  it('el menú móvil abre, cierra con Esc y se cierra al navegar', async () => {
    const router = renderEn(<PublicLayout>contenido</PublicLayout>, '/');
    const boton = screen.getByRole('button', { name: 'Abrir menú de navegación' });
    fireEvent.click(boton);
    expect(boton).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('navigation', { name: 'Navegación móvil' })).toBeVisible();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(boton).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(boton);
    await router.navigate('/cronograma');
    expect(await screen.findByRole('button', { name: 'Abrir menú de navegación' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });

  it('el footer enlaza al Libro de Reclamaciones y a los textos legales', () => {
    renderEn(<PublicLayout>contenido</PublicLayout>, '/');
    expect(screen.getByRole('link', { name: /Libro de Reclamaciones/ })).toHaveAttribute(
      'href',
      '/libro-de-reclamaciones',
    );
    expect(screen.getByRole('link', { name: 'Política de privacidad' })).toHaveAttribute(
      'href',
      '/politica-de-privacidad',
    );
  });
});

describe('PanelLayout (intranet y admin)', () => {
  it('marca la página activa en el menú', () => {
    renderEn(<AlumnoLayout>contenido</AlumnoLayout>, '/intranet/notas');
    expect(screen.getByRole('link', { name: 'Notas y progreso' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Inicio' })).not.toHaveAttribute('aria-current');
  });

  it('el cajón móvil abre, enfoca "Cerrar menú" y se cierra con Esc devolviendo el foco', () => {
    renderEn(<AdminLayout>contenido</AdminLayout>, '/admin');
    const abrir = screen.getByRole('button', { name: 'Abrir menú' });
    fireEvent.click(abrir);
    expect(abrir).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('button', { name: 'Cerrar menú' })).toHaveFocus();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(abrir).toHaveAttribute('aria-expanded', 'false');
    expect(abrir).toHaveFocus();
  });

  it('el admin muestra todas sus secciones', () => {
    renderEn(<AdminLayout>contenido</AdminLayout>, '/admin');
    const menu = screen.getByRole('navigation', { name: 'Menú de administración' });
    expect(menu.querySelectorAll('a')).toHaveLength(19);
  });

  it('muestra el contador rojo de mensajes pendientes, y nada si es 0', () => {
    renderEn(<AdminLayout avisos={{ '/admin/mensajes': 3 }}>contenido</AdminLayout>, '/admin');
    const enlace = document.querySelector('a[href="/admin/mensajes"]');
    expect(enlace).toHaveTextContent(/Mensajes3 pendientes$/);
    expect(screen.getByRole('button', { name: 'Abrir menú (hay pendientes)' })).toBeInTheDocument();
  });

  it('sin pendientes no hay contador', () => {
    renderEn(<AdminLayout avisos={{ '/admin/mensajes': 0 }}>contenido</AdminLayout>, '/admin');
    expect(document.querySelector('a[href="/admin/mensajes"]')).toHaveTextContent(/Mensajes$/);
    expect(screen.getByRole('button', { name: 'Abrir menú' })).toBeInTheDocument();
  });
});
