import type { FormEvent } from 'react';
import { Link } from 'react-router';
import { FondoFormulas, RedDeNodos } from '../../components/decor/Fondos';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Logo } from '../../components/ui/Logo';
import { useToast } from '../../components/ui/toast-context';
import { useTituloPagina } from '../../hooks/useTituloPagina';

/**
 * Acceso a la intranet: interfaz (Fase 3). Correo + contraseña, sin pestañas Alumno/Admin (T-07);
 * la autenticación con Firebase se conecta en la Fase 5. "Continuar con Google" depende de Q-13.
 */
export default function LoginPage() {
  useTituloPagina('Acceso a la intranet', 'Ingresa a la intranet de NEXUM con tu correo y contraseña.');
  const { mostrar } = useToast();

  function enviar(e: FormEvent) {
    e.preventDefault();
    mostrar('El acceso a la intranet todavía no está habilitado.', 'error');
  }

  return (
    <section className="relative overflow-hidden bg-emerald-deep bg-math-grid-dark py-section-sm lg:py-section-lg">
      <FondoFormulas />
      <RedDeNodos className="opacity-40" />
      <div className="relative mx-auto flex max-w-md flex-col items-center gap-gutter-lg px-page-margin">
        <Logo subtitulo="Intranet" />
        <Card className="w-full" padding="lg">
          <h1 className="mb-gutter-lg font-headline text-headline-md">Ingresa a tu cuenta</h1>
          <form onSubmit={enviar} noValidate className="flex flex-col gap-gutter-md">
            <Input etiqueta="Correo electrónico" type="email" autoComplete="email" required />
            <Input etiqueta="Contraseña" type="password" autoComplete="current-password" required />
            <Link
              to="/recuperar-contrasena"
              className="self-end font-label text-label-md text-primary underline-offset-2 hover:underline"
            >
              ¿Olvidaste tu contraseña?
            </Link>
            <Button type="submit" anchoCompleto iconoFinal="login">
              Ingresar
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
