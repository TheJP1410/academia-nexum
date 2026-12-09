import { fireEvent, render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import { codigoReclamacion } from '../../services/formularios';
import LibroReclamacionesPage from './LibroReclamacionesPage';

const registrar = vi.fn();
vi.mock('../../services/formularios', async (original) => ({
  ...(await original<typeof import('../../services/formularios')>()),
  registrarReclamacion: (...a: unknown[]) => {
    registrar(...a);
    return Promise.resolve({ codigo: '2027-000007', fecha: new Date('2027-01-15T15:00:00Z') });
  },
}));

const escribir = (etiqueta: RegExp, valor: string) =>
  fireEvent.change(screen.getByLabelText(etiqueta), { target: { value: valor } });

describe('LibroReclamacionesPage', () => {
  it('pide los datos del apoderado solo si el consumidor es menor de edad', async () => {
    render(<RouterProvider router={createMemoryRouter([{ path: '*', element: <LibroReclamacionesPage /> }])} />);
    expect(screen.queryByLabelText(/DNI del padre/)).toBeNull();
    fireEvent.click(screen.getByRole('checkbox', { name: 'Soy menor de edad' }));
    expect(await screen.findByLabelText(/DNI del padre/)).toBeInTheDocument();
  });

  it('registra y muestra la constancia con el código de la hoja', async () => {
    render(<RouterProvider router={createMemoryRouter([{ path: '*', element: <LibroReclamacionesPage /> }])} />);
    escribir(/^Nombres y apellidos/, 'Consumidor Demo');
    escribir(/^Número de documento/, '12345678');
    escribir(/^Teléfono/, '912345678');
    escribir(/^Correo/, 'demo@example.com');
    escribir(/^Descripción del servicio/, 'Ciclo de verano');
    escribir(/^Tipo de reclamación/, 'queja');
    escribir(/^Detalle/, 'Detalle');
    escribir(/^Pedido/, 'Pedido');
    fireEvent.click(screen.getByRole('checkbox', { name: /Declaro/ }));
    fireEvent.click(screen.getByRole('button', { name: /Registrar/ }));
    expect(await screen.findByRole('heading', { name: 'Hoja de reclamación N.º 2027-000007' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Imprimir/ })).toBeInTheDocument();
    expect(registrar).toHaveBeenCalledWith(expect.objectContaining({ tipo: 'queja', menorDeEdad: false }));
  });
});

describe('codigoReclamacion', () => {
  it('usa el año UTC y 6 dígitos', () => {
    expect(codigoReclamacion(148, new Date('2027-03-01T12:00:00Z'))).toBe('2027-000148');
  });
});
