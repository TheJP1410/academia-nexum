import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { ErrorCambio, cambiarContrasena } from '../../auth/servicio';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { opcionesUniversidad } from '../../content/formularios';
import { textosIntranet } from '../../content/intranet';
import { ConDatos } from '../../intranet/ConDatos';
import { Pagina } from '../../intranet/comunes';
import { usePerfil } from '../../intranet/usePerfil';
import { useDatos } from '../../intranet/useDatos';
import { esquemaCambioContrasena, type FormCambioContrasena } from '../../schemas/acceso';
import { obtenerFicha } from '../../services/intranet';

const t = textosIntranet.perfil;

function Dato({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  return (
    <div>
      <dt className="font-label text-label-sm text-muted-light">{etiqueta}</dt>
      <dd className="text-body-md">{valor}</dd>
    </div>
  );
}

function CambioContrasena() {
  const [resultado, setResultado] = useState<{ ok: boolean; texto: string } | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors: e, isSubmitting },
  } = useForm<FormCambioContrasena>({ resolver: zodResolver(esquemaCambioContrasena), mode: 'onTouched' });

  async function enviar(d: FormCambioContrasena) {
    setResultado(null);
    try {
      await cambiarContrasena(d.actual, d.nueva);
      reset();
      setResultado({ ok: true, texto: t.cambiada });
    } catch (err) {
      setResultado({ ok: false, texto: t.errores[err instanceof ErrorCambio ? err.motivo : 'conexion'] });
    }
  }

  return (
    <Card>
      <h2 className="mb-gutter-md font-headline text-headline-sm">{t.contrasena}</h2>
      <form onSubmit={handleSubmit(enviar)} noValidate className="flex flex-col gap-gutter-md">
        <Input
          etiqueta={t.actual}
          type="password"
          autoComplete="current-password"
          required
          error={e.actual?.message}
          {...register('actual')}
        />
        <Input
          etiqueta={t.nueva}
          type="password"
          autoComplete="new-password"
          required
          error={e.nueva?.message}
          {...register('nueva')}
        />
        <Input
          etiqueta={t.repetir}
          type="password"
          autoComplete="new-password"
          required
          error={e.repetir?.message}
          {...register('repetir')}
        />
        <div aria-live="polite">
          {resultado && (
            <p role={resultado.ok ? 'status' : 'alert'} className={resultado.ok ? 'text-primary' : 'text-error'}>
              {resultado.texto}
            </p>
          )}
        </div>
        <Button type="submit" icono="key" cargando={isSubmitting} disabled={isSubmitting} className="self-start">
          {t.guardar}
        </Button>
      </form>
    </Card>
  );
}

/** Datos propios (solo lectura: los cambios los hace el admin) y cambio de contraseña. */
export default function PerfilPage() {
  const perfil = usePerfil();
  const ficha = useDatos(`ficha:${perfil.uid}`, () => obtenerFicha(perfil.uid));
  const universidad = (c: string) => opcionesUniversidad.find((o) => o.valor === c)?.etiqueta ?? c;

  return (
    <Pagina titulo={t.titulo} intro={t.intro}>
      <div className="grid gap-gutter-lg lg:grid-cols-2">
        <Card>
          <h2 className="mb-gutter-md font-headline text-headline-sm">{t.datos}</h2>
          <dl className="grid gap-gutter-md sm:grid-cols-2">
            <Dato etiqueta={t.nombre} valor={perfil.nombre} />
            <Dato etiqueta={t.correo} valor={perfil.email} />
            <ConDatos consulta={ficha} esVacio={(f) => !f} vacio={{ titulo: t.sinFicha, icono: 'badge' }}>
              {(f) => (
                <>
                  <Dato etiqueta={t.colegio} valor={f!.colegio} />
                  <Dato etiqueta={t.grado} valor={t.grados[f!.grado] ?? f!.grado} />
                  <Dato etiqueta={t.universidad} valor={universidad(f!.universidadObjetivo)} />
                  <Dato etiqueta={t.apoderado} valor={`${f!.apoderado.nombre} (${f!.apoderado.parentesco})`} />
                </>
              )}
            </ConDatos>
          </dl>
        </Card>
        <CambioContrasena />
      </div>
    </Pagina>
  );
}
