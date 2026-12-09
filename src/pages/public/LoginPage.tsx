import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router';
import { destinoTrasLogin } from '../../auth/destino';
import { iniciarSesion, motivoDeError } from '../../auth/servicio';
import { FondoFormulas, RedDeNodos } from '../../components/decor/Fondos';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Emblema } from '../../components/ui/Logo';
import { mensajesAcceso } from '../../content/acceso';
import { useTituloPagina } from '../../hooks/useTituloPagina';
import { esquemaLogin, type FormLogin } from '../../schemas/acceso';

/** Acceso a la intranet: correo + contraseña (Q-13), sin pestañas Alumno/Admin (T-07). El rol decide el destino. */
export default function LoginPage() {
  useTituloPagina('Acceso a la intranet', 'Ingresa a la intranet de NEXUM con tu correo y contraseña.');
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const sesionCerrada = (useLocation().state as { sesionCerrada?: boolean } | null)?.sesionCerrada;
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    resetField,
    formState: { errors: e, isSubmitting },
  } = useForm<FormLogin>({ resolver: zodResolver(esquemaLogin), mode: 'onTouched' });

  async function enviar(datos: FormLogin) {
    setError(null);
    try {
      const perfil = await iniciarSesion(datos.correo, datos.contrasena);
      navigate(destinoTrasLogin(perfil.rol, params.get('redirigir')), { replace: true });
    } catch (err) {
      resetField('contrasena');
      setError(mensajesAcceso[motivoDeError(err)]);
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
          <h1 className="mb-gutter-lg font-headline text-headline-md">Ingresa a tu cuenta</h1>
          {sesionCerrada && !error && (
            <p role="status" className="mb-gutter-md text-body-sm text-muted-light">
              {mensajesAcceso.sesionCerrada}
            </p>
          )}
          <form onSubmit={handleSubmit(enviar)} noValidate className="flex flex-col gap-gutter-md">
            <Input
              etiqueta="Correo electrónico"
              type="email"
              autoComplete="email"
              required
              error={e.correo?.message}
              {...register('correo')}
            />
            <Input
              etiqueta="Contraseña"
              type="password"
              autoComplete="current-password"
              required
              error={e.contrasena?.message}
              {...register('contrasena')}
            />
            <Link
              to="/recuperar-contrasena"
              className="self-end font-label text-label-md text-primary underline-offset-2 hover:underline"
            >
              ¿Olvidaste tu contraseña?
            </Link>
            {error && (
              <p
                role="alert"
                className="rounded-md border border-error/50 bg-error/5 p-gutter-md text-body-sm text-error"
              >
                {error}
              </p>
            )}
            <Button type="submit" anchoCompleto iconoFinal="login" cargando={isSubmitting} disabled={isSubmitting}>
              {isSubmitting ? 'Ingresando…' : 'Ingresar'}
            </Button>
          </form>
        </Card>
        <p className="text-center text-body-sm text-muted-dark">
          ¿Aún no eres alumno?{' '}
          <Link to="/matricula" className="font-label text-gold underline-offset-2 hover:underline">
            Matricúlate
          </Link>
        </p>
      </div>
    </section>
  );
}
