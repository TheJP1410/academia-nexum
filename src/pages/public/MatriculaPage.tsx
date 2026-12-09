import { HorarioSemanal } from '../../components/HorarioSemanal';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm, type FieldPath } from 'react-hook-form';
import { Link } from 'react-router';
import { Button, ButtonLink } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Checkbox } from '../../components/ui/Checkbox';
import { Icon } from '../../components/ui/Icon';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Stepper } from '../../components/ui/Stepper';
import { opcionesGrado, opcionesParentesco, opcionesUniversidad, TURNO_MATRICULA } from '../../content/formularios';
import { horarios } from '../../content/landing';
import { sitio } from '../../content/sitio';
import { useTituloPagina } from '../../hooks/useTituloPagina';
import { esquemaMatricula, type FormMatricula } from '../../schemas/matricula';
import { enviarMatricula } from '../../services/formularios';

const PASOS = ['Datos del alumno', 'Datos del apoderado', 'Turno y confirmación'];
const CAMPOS_PASO: FieldPath<FormMatricula>[] = ['alumno', 'apoderado', 'confirmacion'];

export default function MatriculaPage() {
  useTituloPagina('Matrícula', `Solicita tu matrícula en el ${sitio.ciclo}.`);
  const [paso, setPaso] = useState(0);
  const [estado, setEstado] = useState<'editando' | 'enviado' | 'error'>('editando');

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<FormMatricula>({
    resolver: zodResolver(esquemaMatricula),
    mode: 'onTouched',
    defaultValues: { confirmacion: { turno: TURNO_MATRICULA } },
  });

  async function siguiente() {
    if (await trigger(CAMPOS_PASO[paso])) setPaso((p) => p + 1);
  }

  async function enviar(datos: FormMatricula) {
    try {
      await enviarMatricula(datos);
      setEstado('enviado');
    } catch {
      setEstado('error');
    }
  }

  if (estado === 'enviado') {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-gutter-lg px-page-margin py-section-sm text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-primary text-on-primary">
          <Icon nombre="check" className="text-[32px]" />
        </span>
        <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg">Recibimos tu solicitud</h1>
        <p className="text-body-md text-muted-light">
          La academia revisará la solicitud y se comunicará con el apoderado a través de los datos de contacto que
          registraste.
        </p>
        <ButtonLink to="/" variante="outline" icono="arrow_back">
          Volver al inicio
        </ButtonLink>
      </div>
    );
  }

  const e = errors;
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-gutter-lg px-page-margin py-section-sm">
      <header className="flex flex-col gap-gutter-sm">
        <p className="font-label text-label-md tracking-wider text-primary uppercase">{sitio.ciclo}</p>
        <h1 className="font-headline text-display-md-mobile md:text-display-md">Solicitud de matrícula</h1>
      </header>

      <Stepper pasos={PASOS} actual={paso} />

      <Card>
        <form onSubmit={handleSubmit(enviar)} noValidate className="flex flex-col gap-gutter-lg">
          <fieldset hidden={paso !== 0} className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
            <legend className="mb-gutter-md font-headline text-headline-sm">{PASOS[0]}</legend>
            <Input
              etiqueta="Nombres"
              autoComplete="given-name"
              required
              error={e.alumno?.nombres?.message}
              {...register('alumno.nombres')}
            />
            <Input
              etiqueta="Apellidos"
              autoComplete="family-name"
              required
              error={e.alumno?.apellidos?.message}
              {...register('alumno.apellidos')}
            />
            <Input
              etiqueta="DNI"
              inputMode="numeric"
              maxLength={8}
              required
              error={e.alumno?.dni?.message}
              {...register('alumno.dni')}
            />
            <Input
              etiqueta="Fecha de nacimiento"
              type="date"
              required
              error={e.alumno?.fechaNacimiento?.message}
              {...register('alumno.fechaNacimiento')}
            />
            <Input etiqueta="Colegio" required error={e.alumno?.colegio?.message} {...register('alumno.colegio')} />
            <Select
              etiqueta="Grado"
              marcador="Selecciona una opción"
              opciones={opcionesGrado}
              required
              error={e.alumno?.grado?.message}
              {...register('alumno.grado')}
            />
            <Input
              etiqueta="Correo del alumno (opcional)"
              type="email"
              autoComplete="off"
              ayuda="Con este correo el alumno entrará a la intranet."
              error={e.alumno?.correo?.message}
              {...register('alumno.correo')}
            />
          </fieldset>

          <fieldset hidden={paso !== 1} className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
            <legend className="mb-gutter-md font-headline text-headline-sm">{PASOS[1]}</legend>
            <Input
              etiqueta="Nombre completo"
              autoComplete="name"
              required
              error={e.apoderado?.nombre?.message}
              {...register('apoderado.nombre')}
            />
            <Select
              etiqueta="Parentesco"
              marcador="Selecciona una opción"
              opciones={opcionesParentesco}
              required
              error={e.apoderado?.parentesco?.message}
              {...register('apoderado.parentesco')}
            />
            <Input
              etiqueta="DNI"
              inputMode="numeric"
              maxLength={8}
              required
              error={e.apoderado?.dni?.message}
              {...register('apoderado.dni')}
            />
            <Input
              etiqueta="Celular"
              type="tel"
              inputMode="numeric"
              maxLength={9}
              autoComplete="tel"
              required
              error={e.apoderado?.celular?.message}
              {...register('apoderado.celular')}
            />
            <Input
              etiqueta="Correo electrónico"
              type="email"
              autoComplete="email"
              required
              error={e.apoderado?.correo?.message}
              {...register('apoderado.correo')}
            />
          </fieldset>

          <fieldset hidden={paso !== 2} className="flex flex-col gap-gutter-md">
            <legend className="mb-gutter-md font-headline text-headline-sm">{PASOS[2]}</legend>
            <div>
              <p className="font-label text-label-md">Turno</p>
              <p className="text-body-md">{horarios.turnos}</p>
              <HorarioSemanal dias={horarios.cursosPorDia} className="mt-gutter-sm" />
              <input type="hidden" {...register('confirmacion.turno')} />
            </div>
            <Select
              etiqueta="Universidad a la que postularás"
              marcador="Selecciona una opción"
              opciones={opcionesUniversidad}
              required
              error={e.confirmacion?.universidadObjetivo?.message}
              {...register('confirmacion.universidadObjetivo')}
            />
            <Checkbox
              etiqueta={
                <>
                  He leído y acepto la{' '}
                  <Link
                    to="/politica-de-privacidad"
                    target="_blank"
                    className="font-semibold text-emerald-deep underline"
                  >
                    política de privacidad
                  </Link>
                  .
                </>
              }
              error={e.confirmacion?.aceptaPrivacidad?.message}
              {...register('confirmacion.aceptaPrivacidad')}
            />
          </fieldset>

          {estado === 'error' && (
            <p
              role="alert"
              className="rounded-md border border-error/50 bg-error/5 p-gutter-md text-body-sm text-error"
            >
              No se pudo enviar la solicitud. Revisa tu conexión e inténtalo de nuevo.
            </p>
          )}

          <div className="flex flex-wrap justify-between gap-gutter-sm">
            <Button
              type="button"
              variante="outline"
              icono="arrow_back"
              disabled={paso === 0}
              onClick={() => setPaso((p) => p - 1)}
            >
              Anterior
            </Button>
            {paso < PASOS.length - 1 ? (
              <Button type="button" iconoFinal="arrow_forward" onClick={siguiente}>
                Siguiente
              </Button>
            ) : (
              <Button type="submit" icono="send" cargando={isSubmitting} disabled={isSubmitting}>
                Enviar solicitud
              </Button>
            )}
          </div>
        </form>
      </Card>
    </div>
  );
}
