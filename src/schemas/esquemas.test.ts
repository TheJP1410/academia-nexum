import { describe, expect, it } from 'vitest';
import { esquemaContacto } from './contacto';
import { esquemaMatricula } from './matricula';
import { esquemaReclamacion } from './reclamacion';

const matricula = () => ({
  alumno: {
    nombres: 'Alumno',
    apellidos: 'Demo',
    dni: '12345678',
    fechaNacimiento: '2009-05-20',
    colegio: 'Colegio Demo',
    grado: '5sec',
  },
  apoderado: {
    nombre: 'Apoderado Demo',
    parentesco: 'madre',
    dni: '87654321',
    celular: '912345678',
    correo: 'demo@example.com',
  },
  confirmacion: { turno: 'por-definir', universidadObjetivo: 'UNI', aceptaPrivacidad: true },
});

const errores = (r: { success: boolean; error?: { issues: { path: PropertyKey[] }[] } }) =>
  r.success ? [] : r.error!.issues.map((i) => i.path.join('.'));

describe('esquemaMatricula', () => {
  it('acepta una solicitud válida', () => {
    expect(esquemaMatricula.safeParse(matricula()).success).toBe(true);
  });

  it.each(['1234567', '123456789', '1234567a'])('rechaza el DNI %s', (valor) => {
    const d = matricula();
    d.alumno.dni = valor;
    expect(errores(esquemaMatricula.safeParse(d))).toContain('alumno.dni');
  });

  it.each(['812345678', '91234567', '9123456789'])('rechaza el celular %s', (valor) => {
    const d = matricula();
    d.apoderado.celular = valor;
    expect(errores(esquemaMatricula.safeParse(d))).toContain('apoderado.celular');
  });

  it('rechaza un correo inválido', () => {
    const d = matricula();
    d.apoderado.correo = 'no-es-correo';
    expect(errores(esquemaMatricula.safeParse(d))).toContain('apoderado.correo');
  });

  it.each(['2999-01-01', '2009-02-30', '20-05-2009', '1900-01-01'])('rechaza la fecha de nacimiento %s', (valor) => {
    const d = matricula();
    d.alumno.fechaNacimiento = valor;
    expect(errores(esquemaMatricula.safeParse(d))).toContain('alumno.fechaNacimiento');
  });

  it('la política de privacidad es obligatoria', () => {
    const d = matricula() as unknown as { confirmacion: { aceptaPrivacidad: boolean } };
    d.confirmacion.aceptaPrivacidad = false;
    expect(errores(esquemaMatricula.safeParse(d))).toContain('confirmacion.aceptaPrivacidad');
  });
});

describe('esquemaReclamacion', () => {
  const base = () => ({
    nombres: 'Consumidor Demo',
    tipoDoc: 'DNI' as 'DNI' | 'CE',
    numeroDoc: '12345678',
    domicilio: '',
    telefono: '912345678',
    correo: 'demo@example.com',
    menorDeEdad: false,
    apoderadoNombres: '',
    apoderadoDoc: '',
    descripcionBien: 'Ciclo de verano',
    montoReclamado: '',
    tipo: 'reclamo',
    detalle: 'Detalle',
    pedido: 'Pedido',
    declaracion: true,
  });

  it('acepta una reclamación válida', () => {
    expect(esquemaReclamacion.safeParse(base()).success).toBe(true);
  });

  it('si es menor de edad exige los datos del apoderado', () => {
    expect(errores(esquemaReclamacion.safeParse({ ...base(), menorDeEdad: true }))).toEqual(
      expect.arrayContaining(['apoderadoNombres', 'apoderadoDoc']),
    );
  });

  it('valida el documento según su tipo y el monto', () => {
    expect(errores(esquemaReclamacion.safeParse({ ...base(), numeroDoc: '123' }))).toContain('numeroDoc');
    expect(esquemaReclamacion.safeParse({ ...base(), tipoDoc: 'CE', numeroDoc: 'X1234567' }).success).toBe(true);
    expect(errores(esquemaReclamacion.safeParse({ ...base(), montoReclamado: '-5' }))).toContain('montoReclamado');
  });
});

describe('esquemaContacto', () => {
  const base = { nombre: 'Demo', correo: 'demo@example.com', telefono: '', mensaje: 'Hola', aceptaPrivacidad: true };

  it('el teléfono es opcional pero, si va, debe ser un celular válido', () => {
    expect(esquemaContacto.safeParse(base).success).toBe(true);
    expect(esquemaContacto.safeParse({ ...base, telefono: '12345' }).success).toBe(false);
  });

  it('rechaza mensajes de más de 2000 caracteres', () => {
    expect(esquemaContacto.safeParse({ ...base, mensaje: 'a'.repeat(2001) }).success).toBe(false);
  });
});
