import { fireEvent, render, screen } from '@testing-library/react';
import { createMemoryRouter, matchPath, RouterProvider } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as datos from '../../admin/datos';
import { CursoFijoContext } from '../../admin/cursoFijo';
import { AuthContext } from '../../auth/contexto';
import type { Perfil } from '../../auth/tipos';
import { enlacePanelAdmin, enlacePanelDocente, navDocente } from '../../content/navegacion';
import { limpiarCache } from '../../intranet/useDatos';
import { rutasAdmin, rutasDocente } from '../../rutas';
import * as servicio from '../../services/intranet';
import NotasAdminPage from '../admin/NotasAdminPage';
import DocenteZone from './DocenteZone';

vi.mock('../../admin/datos', async (original) => ({
  ...(await original<typeof datos>()),
  listar: vi.fn(),
  listarDonde: vi.fn(),
}));
vi.mock('../../services/intranet');
const d = vi.mocked(datos);

const docente: Perfil = {
  uid: 'p',
  rol: 'docente',
  nombre: 'Profe Demo',
  email: 'p@ejemplo.test',
  activo: true,
  cursoSlug: 'algebra',
};

function montar(elemento: React.ReactNode, perfil: Perfil = docente, ruta = '/docente') {
  const router = createMemoryRouter([{ path: '/docente/*', element: elemento }], { initialEntries: [ruta] });
  render(
    <AuthContext.Provider
      value={{ sesion: { estado: 'con-perfil', perfil }, cerrarSesion: vi.fn(() => Promise.resolve()) }}
    >
      <RouterProvider router={router} />
    </AuthContext.Provider>,
  );
}

beforeEach(() => {
  vi.resetAllMocks();
  limpiarCache();
  vi.mocked(servicio).obtenerConfiguracion.mockResolvedValue({ cicloActivoId: 'demo' });
});

describe('menú del panel docente', () => {
  it('cada enlace lleva a una ruta que existe', () => {
    const patrones = [
      ...rutasDocente.map((r) => (r.path ? `/docente/${r.path}` : '/docente')),
      ...rutasAdmin.map((r) => (r.path ? `/admin/${r.path}` : '/admin')),
    ];
    for (const e of [...navDocente, enlacePanelAdmin, enlacePanelDocente])
      expect(
        patrones.some((p) => matchPath(p, e.a)),
        e.a,
      ).toBe(true);
  });
});

describe('zona /docente', () => {
  it('muestra el curso del docente y no el enlace al panel admin', async () => {
    montar(<DocenteZone />);
    expect(await screen.findByText(/Tu curso: Álgebra/)).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Panel admin/ })).not.toBeInTheDocument();
  });

  it('un admin que dicta un curso ve también el enlace al panel admin', async () => {
    montar(<DocenteZone />, { ...docente, rol: 'admin', cursoSlug: 'trigonometria' });
    expect(await screen.findByText(/Tu curso: Trigonometría/)).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /Panel admin/ }).length).toBeGreaterThan(0);
  });

  it('sin curso asignado avisa en vez de abrir el panel', async () => {
    montar(<DocenteZone />, { ...docente, rol: 'admin', cursoSlug: undefined });
    expect(await screen.findByText(/aún no tiene un curso asignado/)).toBeInTheDocument();
  });
});

describe('notas en el panel docente', () => {
  it('usa la lista de clase: sin DNI, sin elegir curso y sin importar', async () => {
    d.listar.mockResolvedValue([{ id: 'a', nombres: 'Ana', apellidos: 'Demo', grado: '5sec', activo: true }] as never);
    d.listarDonde.mockResolvedValue([]);
    montar(
      <CursoFijoContext.Provider value="algebra">
        <NotasAdminPage />
      </CursoFijoContext.Provider>,
    );
    expect(await screen.findByRole('heading', { name: 'Notas de Álgebra' })).toBeInTheDocument();
    expect(screen.queryByLabelText('Curso')).not.toBeInTheDocument();
    fireEvent.change(screen.getByLabelText(/Evaluación/), { target: { value: 'Práctica 1' } });
    fireEvent.click(screen.getByRole('button', { name: /Abrir/ }));
    expect(await screen.findByLabelText('Nota de Demo, Ana')).toBeInTheDocument();
    expect(screen.queryByRole('columnheader', { name: 'DNI' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Importar/ })).not.toBeInTheDocument();
    expect(d.listar).toHaveBeenCalledWith('listaClase');
    expect(d.listarDonde).toHaveBeenCalledWith('notas', 'cursoSlug', 'algebra');
  });
});
