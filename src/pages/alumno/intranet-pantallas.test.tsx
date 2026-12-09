import { fireEvent, render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthContext } from '../../auth/contexto';
import { limpiarCache } from '../../intranet/useDatos';
import * as servicio from '../../services/intranet';
import PagosPage from './PagosPage';
import SimulacrosPage from './SimulacrosPage';

vi.mock('../../services/intranet');
const s = vi.mocked(servicio);
const H = 3600_000;

function montar(elemento: ReactNode) {
  const router = createMemoryRouter([{ path: '*', element: elemento }], { initialEntries: ['/intranet/x'] });
  render(
    <AuthContext.Provider
      value={{
        sesion: {
          estado: 'con-perfil',
          perfil: { uid: 'a', rol: 'alumno', nombre: 'Alumno Demo', email: 'a@ejemplo.test', activo: true },
        },
        cerrarSesion: vi.fn(() => Promise.resolve()),
      }}
    >
      <RouterProvider router={router} />
    </AuthContext.Provider>,
  );
}

beforeEach(() => {
  vi.resetAllMocks();
  limpiarCache();
  s.obtenerConfiguracion.mockResolvedValue({});
  s.obtenerConfiguracionPrivada.mockResolvedValue({ cuentas: [{ etiqueta: 'Cuenta demo', valor: '000-000' }] });
});

describe('Simulacros', () => {
  it('muestra "Rendir" solo en el abierto y "Ver resultados" en el publicado', async () => {
    const ahora = Date.now();
    const base = { fecha: new Date(ahora), duracionMin: 30, preguntas: [], resultadosPublicados: false };
    s.listarSimulacros.mockResolvedValue([
      {
        ...base,
        id: 'abierto',
        titulo: 'Abierto',
        disponibleDesde: new Date(ahora - H),
        disponibleHasta: new Date(ahora + H),
      },
      {
        ...base,
        id: 'publicado',
        titulo: 'Publicado',
        resultadosPublicados: true,
        disponibleDesde: new Date(ahora - 3 * H),
        disponibleHasta: new Date(ahora - 2 * H),
      },
    ]);
    s.obtenerIntento.mockResolvedValue(null);
    montar(<SimulacrosPage />);
    expect(await screen.findByRole('link', { name: /rendir simulacro/i })).toHaveAttribute(
      'href',
      '/intranet/x/abierto',
    );
    expect(screen.getByRole('link', { name: /ver resultados/i })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /rendir/i })).toHaveLength(1);
  });

  it('si falla la carga muestra el error y reintenta', async () => {
    s.listarSimulacros.mockRejectedValueOnce(new Error('sin red')).mockResolvedValueOnce([]);
    montar(<SimulacrosPage />);
    fireEvent.click(await screen.findByRole('button', { name: /reintentar/i }));
    expect(await screen.findByText(/aún no hay simulacros publicados/i)).toBeInTheDocument();
    expect(s.listarSimulacros).toHaveBeenCalledTimes(2);
  });
});

describe('Pagos', () => {
  it('consulta solo las cuotas propias y marca como vencida la pendiente atrasada', async () => {
    s.listarPagos.mockResolvedValue([
      {
        id: 'p1',
        concepto: 'Mensualidad del primer mes',
        monto: 200,
        vence: new Date(Date.now() - 30 * 24 * H),
        estado: 'pagado',
      },
      {
        id: 'p2',
        concepto: 'Mensualidad del segundo mes',
        monto: 300,
        vence: new Date(Date.now() - H),
        estado: 'pendiente',
      },
    ]);
    montar(<PagosPage />);
    expect(await screen.findByText('Vencido')).toBeInTheDocument();
    expect(s.listarPagos).toHaveBeenCalledWith('a');
    expect(await screen.findByText('Cuenta demo')).toBeInTheDocument();
  });
});
