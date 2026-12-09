import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router';
import { motivoDeError, recuperarContrasena } from '../../auth/servicio';
import { FondoFormulas, RedDeNodos } from '../../components/decor/Fondos';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Emblema } from '../../components/ui/Logo';
import { mensajesAcceso } from '../../content/acceso';
import { useTituloPagina } from '../../hooks/useTituloPagina';
import { esquemaRecuperar, type FormRecuperar } from '../../schemas/acceso';

/** Envía el correo de Firebase para crear una nueva contraseña. El mensaje es neutro: no revela si el correo existe. */
export default function RecuperarContrasenaPage() {
  useTituloPagina('Recuperar contraseña', 'Recibe un enlace para crear una nueva contraseña de la intranet de NEXUM.');
  const [estado, setEstado] = useState<'editando' | 'enviado'>('editando');
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors: e, isSubmitting },
  } = useForm<FormRecuperar>({ resolver: zodResolver(esquemaRecuperar), mode: 'onTouched' });

  async function enviar(datos: FormRecuperar) {
    setError(null);
    try {
      await recuperarContrasena(datos.correo);
      setEstado('enviado');
    } catch (err) {
      const motivo = motivoDeError(err);
      setError(motivo === 'demasiadosIntentos' ? mensajesAcceso.demasiadosIntentos : mensajesAcceso.recuperarError);
    }
  }

  return (
    <section className="relative overflow-hidden bg-emerald-deep bg-math-grid-dark py-section-sm lg:py-section-lg">
      <FondoFormulas />
      <RedDeNodos className="opacity-40" />
      <div className="relative mx-auto flex max-w-md flex-col items-center gap-gutter-lg px-page-margin">
        <div className="flex flex-col items-center gap-1">
          <Emblema ancho={240} />
          <span className="font-label text-label-md text-gold">Intranet</span>
        </div>
        <Card className="w-full" padding="lg">
          <h1 className="mb-gutter-sm font-headline text-headline-md">Recuperar contraseña</h1>
          {estado === 'enviado' ? (
            <div className="flex flex-col gap-gutter-md">
              <p role="status" className="text-body-md text-muted-light">
                {mensajesAcceso.recuperarEnviado}
              </p>
              <Link to="/login" className="font-label text-label-md text-primary underline-offset-2 hover:underline">
                Volver a ingresar
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit(enviar)} noValidate className="flex flex-col gap-gutter-md">
              <p className="text-body-sm text-muted-light">
                Escribe el correo de tu cuenta y te enviaremos un enlace para crear una nueva contraseña.
              </p>
              <Input
                etiqueta="Correo electrónico"
                type="email"
                autoComplete="email"
                required
                error={e.correo?.message}
                {...register('correo')}
              />
              {error && (
                <p
                  role="alert"
                  className="rounded-md border border-error/50 bg-error/5 p-gutter-md text-body-sm text-error"
                >
                  {error}
                </p>
              )}
              <Button type="submit" anchoCompleto iconoFinal="send" cargando={isSubmitting} disabled={isSubmitting}>
                {isSubmitting ? 'Enviando…' : 'Enviar enlace'}
              </Button>
              <Link
                to="/login"
                className="self-center font-label text-label-md text-primary underline-offset-2 hover:underline"
              >
                Volver a ingresar
              </Link>
            </form>
          )}
        </Card>
      </div>
    </section>
  );
}
