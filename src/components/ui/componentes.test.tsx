import { fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';
import { PENDIENTE } from '../../content/pendiente';
import { Accordion } from './Accordion';
import { Input } from './Input';
import { MathText } from './MathText';
import { Texto } from './PendienteTag';
import { Stepper } from './Stepper';
import { Tabs } from './Tabs';

describe('Accordion', () => {
  const items = [
    { id: 'a', titulo: 'Pregunta A', contenido: 'Respuesta A' },
    { id: 'b', titulo: 'Pregunta B', contenido: 'Respuesta B' },
  ];

  it('abre y cierra con aria-expanded y deja uno abierto a la vez', () => {
    render(<Accordion items={items} />);
    const a = screen.getByRole('button', { name: 'Pregunta A' });
    const b = screen.getByRole('button', { name: 'Pregunta B' });
    expect(a).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText('Respuesta A')).not.toBeVisible();

    fireEvent.click(a);
    expect(a).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('region', { name: 'Pregunta A' })).toBeVisible();

    fireEvent.click(b);
    expect(a).toHaveAttribute('aria-expanded', 'false');
    expect(b).toHaveAttribute('aria-expanded', 'true');
  });
});

describe('Tabs', () => {
  function Demo() {
    const [activa, setActiva] = useState('x');
    return (
      <Tabs
        titulo="Cursos"
        activa={activa}
        alCambiar={setActiva}
        pestanas={[
          { id: 'x', etiqueta: 'Uno', contenido: 'Panel uno' },
          { id: 'y', etiqueta: 'Dos', contenido: 'Panel dos' },
        ]}
      />
    );
  }

  it('cambia con las flechas del teclado', () => {
    render(<Demo />);
    const uno = screen.getByRole('tab', { name: 'Uno' });
    expect(uno).toHaveAttribute('aria-selected', 'true');
    fireEvent.keyDown(uno, { key: 'ArrowRight' });
    const dos = screen.getByRole('tab', { name: 'Dos' });
    expect(dos).toHaveAttribute('aria-selected', 'true');
    expect(dos).toHaveFocus();
    expect(screen.getByRole('tabpanel', { name: 'Dos' })).toHaveTextContent('Panel dos');
    fireEvent.keyDown(dos, { key: 'ArrowRight' });
    expect(screen.getByRole('tab', { name: 'Uno' })).toHaveAttribute('aria-selected', 'true');
  });
});

describe('Input', () => {
  it('asocia label y mensaje de error', () => {
    render(<Input etiqueta="DNI" error="El DNI debe tener 8 dígitos." />);
    const campo = screen.getByLabelText('DNI');
    expect(campo).toHaveAttribute('aria-invalid', 'true');
    expect(campo).toHaveAccessibleDescription('El DNI debe tener 8 dígitos.');
  });
});

describe('Stepper', () => {
  it('marca el paso actual', () => {
    render(<Stepper pasos={['Uno', 'Dos', 'Tres']} actual={1} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '2');
    expect(screen.getAllByRole('listitem')[1]).toHaveAttribute('aria-current', 'step');
  });
});

describe('MathText', () => {
  it('renderiza LaTeX válido', () => {
    const { container } = render(<MathText latex="x^2 + y^2 = r^2" />);
    expect(container.querySelector('.katex')).not.toBeNull();
  });

  it('muestra un error legible con LaTeX inválido', () => {
    render(<MathText latex="\frac{1}{" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Fórmula inválida');
  });
});

describe('Texto / PendienteTag', () => {
  it('muestra el valor real', () => {
    render(<Texto valor="Álgebra" />);
    expect(screen.getByText('Álgebra')).toBeInTheDocument();
  });

  it('muestra un marcador visible cuando el dato falta', () => {
    const { container } = render(<Texto valor={PENDIENTE('teléfono de contacto')} />);
    expect(screen.getByText('[Pendiente: teléfono de contacto]')).toBeInTheDocument();
    expect(container.querySelector('[data-pendiente]')).not.toBeNull();
  });
});
