import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router';
import { esquemaContacto, type FormContacto } from '../schemas/contacto';
import { enviarContacto } from '../services/formularios';
import { Button } from './ui/Button';
import { Checkbox } from './ui/Checkbox';
import { Input } from './ui/Input';
import { Textarea } from './ui/Textarea';

/** Formulario de contacto de la landing → mensajesContacto. */
export function FormularioContacto() {
  const [estado, setEstado] = useState<'editando' | 'enviado' | 'error'>('editando');
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors: e, isSubmitting },
  } = useForm<FormContacto>({
    resolver: zodResolver(esquemaContacto),
    mode: 'onTouched',
    defaultValues: { telefono: '' },
  });

  async function enviar(datos: FormContacto) {
    try {
      await enviarContacto(datos);
      reset();
      setEstado('enviado');
    } catch {
      setEstado('error');
    }
  }

  if (estado === 'enviado') {
    return (
      <div role="status" className="flex flex-col items-start gap-gutter-md">
        <h3 className="font-headline text-headline-sm">Mensaje enviado</h3>
        <p className="text-body-md text-muted-light">Gracias por escribirnos. Te responderemos por correo.</p>
        <Button variante="outline" onClick={() => setEstado('editando')}>
          Enviar otro mensaje
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(enviar)} noValidate className="flex flex-col gap-gutter-md">
      <h3 className="font-headline text-headline-sm">Escríbenos</h3>
      <Input etiqueta="Nombre" autoComplete="name" required error={e.nombre?.message} {...register('nombre')} />
      <Input
        etiqueta="Correo electrónico"
        type="email"
        autoComplete="email"
        required
        error={e.correo?.message}
        {...register('correo')}
      />
      <Input
        etiqueta="Celular"
        type="tel"
        inputMode="numeric"
        maxLength={9}
        autoComplete="tel"
        ayuda="Opcional"
        error={e.telefono?.message}
        {...register('telefono')}
      />
      <Textarea etiqueta="Mensaje" required maxLength={2000} error={e.mensaje?.message} {...register('mensaje')} />
      <Checkbox
        etiqueta={
          <>
            He leído y acepto la{' '}
            <Link to="/politica-de-privacidad" className="font-semibold text-emerald-deep underline">
              política de privacidad
            </Link>
            .
          </>
        }
        error={e.aceptaPrivacidad?.message}
        {...register('aceptaPrivacidad')}
      />
      {estado === 'error' && (
        <p role="alert" className="rounded-md border border-error/50 bg-error/5 p-gutter-md text-body-sm text-error">
          No se pudo enviar el mensaje. Inténtalo de nuevo.
        </p>
      )}
      <Button type="submit" icono="send" cargando={isSubmitting} disabled={isSubmitting} className="self-start">
        Enviar mensaje
      </Button>
    </form>
  );
}
