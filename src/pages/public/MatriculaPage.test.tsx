import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import MatriculaPage from './MatriculaPage';

// Registra las llamadas; `falla` simula un error de red sin que el mock mismo lance.
const enviarMatricula = vi.fn();
let falla = false;
vi.mock('../../services/formularios', () => ({
  enviarMatricula: (...a: unknown[]) => {
    enviarMatricula(...a);
    return falla ? Promise.reject(new Error('sin conexión')) : Promise.resolve();
  },
}));

function renderPagina() {
  const router = createMemoryRouter([{ path: '*', element: <MatriculaPage /> }], { initialEntries: ['/matricula'] });
  render(<RouterProvider router={router} />);
}

const escribir = (etiqueta: string | RegExp, valor: string, i = 0) =>
  fireEvent.change(screen.getAllByLabelText(etiqueta)[i]!, { target: { value: valor } });

async function completarPasos12() {
  escribir(/^Nombres/, 'Alumno');
  escribir(/^Apellidos/, 'Demo');
  escribir(/^DNI/, '12345678', 0);
  escribir(/^Fecha de nacimiento/, '2009-05-20');
  escribir(/^Colegio/, 'Colegio Demo');
  escribir(/^Grado/, '5sec');
  fireEvent.click(screen.getByRole('button', { name: /Siguiente/ }));
  await screen.findByRole('group', { name: 'Datos del apoderado' });
  escribir(/^Nombre completo/, 'Apoderado Demo');
  escribir(/^Parentesco/, 'madre');
  escribir(/^DNI/, '87654321', 1);
  escribir(/^Celular/, '912345678');
  escribir(/^Correo electrónico/, 'demo@example.com');
  fireEvent.click(screen.getByRole('button', { name: /Siguiente/ }));
  await screen.findByRole('group', { name: 'Turno y confirmación' });
}

describe('MatriculaPage', () => {
  beforeEach(() => {
    enviarMatricula.mockReset();
    falla = false;
  });

  it('no avanza con datos inválidos y muestra el error en el campo', async () => {
    renderPagina();
    escribir(/^DNI/, '1234567', 0);
    fireEvent.click(screen.getByRole('button', { name: /Siguiente/ }));
    expect(await screen.findByText('El DNI debe tener 8 dígitos.')).toBeInTheDocument();
    expect(screen.getByRole('group', { name: 'Datos del alumno' })).toBeVisible();
  });

  it('exige aceptar la privacidad y envía la solicitud completa', async () => {
    renderPagina();
    await completarPasos12();
    escribir(/^Universidad/, 'UNI');
    fireEvent.click(screen.getByRole('button', { name: /Enviar solicitud/ }));
    expect(await screen.findByText('Debes aceptar la política de privacidad.')).toBeInTheDocument();
    expect(enviarMatricula).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('checkbox'));
    fireEvent.click(screen.getByRole('button', { name: /Enviar solicitud/ }));
    expect(await screen.findByRole('heading', { name: 'Recibimos tu solicitud' })).toBeInTheDocument();
    expect(enviarMatricula).toHaveBeenCalledWith(
      expect.objectContaining({
        alumno: expect.objectContaining({ dni: '12345678', grado: '5sec' }),
        confirmacion: { turno: 'manana', universidadObjetivo: 'UNI', aceptaPrivacidad: true },
      }),
    );
  });

  it('si falla el envío muestra un error y permite reintentar', async () => {
    falla = true;
    renderPagina();
    await completarPasos12();
    escribir(/^Universidad/, 'PUCP');
    fireEvent.click(screen.getByRole('checkbox'));
    fireEvent.click(screen.getByRole('button', { name: /Enviar solicitud/ }));
    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo enviar la solicitud');
    await waitFor(() => expect(screen.getByRole('button', { name: /Enviar solicitud/ })).toBeEnabled());
  });
});
