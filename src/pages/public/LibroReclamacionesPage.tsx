import { zodResolver } from '@hookform/resolvers/zod';
import { useState, type ReactNode } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Checkbox } from '../../components/ui/Checkbox';
import { Icon } from '../../components/ui/Icon';
import { Input } from '../../components/ui/Input';
import { Texto } from '../../components/ui/PendienteTag';
import { Select } from '../../components/ui/Select';
import { Textarea } from '../../components/ui/Textarea';
import { datosLegales } from '../../content/sitio';
import { useTituloPagina } from '../../hooks/useTituloPagina';
import { esquemaReclamacion, type FormReclamacion } from '../../schemas/reclamacion';
import { registrarReclamacion, type HojaRegistrada } from '../../services/formularios';

function Grupo({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <fieldset className="flex flex-col gap-gutter-md">
      <legend className="mb-gutter-sm font-headline text-headline-sm">{titulo}</legend>
      <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">{children}</div>
    </fieldset>
  );
}

function Ancho({ children }: { children: ReactNode }) {
  return <div className="md:col-span-2">{children}</div>;
}

function DatosProveedor() {
  return (
    <dl className="grid grid-cols-1 gap-gutter-sm text-body-sm sm:grid-cols-2 lg:grid-cols-3">
      {(
        [
          ['Proveedor', datosLegales.nombreComercial],
          ['Responsable', datosLegales.responsable],
          ['RUC', datosLegales.ruc ?? 'No tiene (persona natural)'],
          ['Domicilio', datosLegales.domicilio],
          ['Correo', datosLegales.correoReclamos],
        ] as const
      ).map(([etiqueta, valor]) => (
        <div key={etiqueta}>
          <dt className="font-label text-label-md text-muted-light">{etiqueta}</dt>
          <dd>
            <Texto valor={valor} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

const fechaHora = (d: Date) =>
  new Intl.DateTimeFormat('es-PE', { dateStyle: 'long', timeStyle: 'short', timeZone: 'America/Lima' }).format(d);

/** Constancia que ve el consumidor al registrar: se puede imprimir o guardar en PDF. */
function Constancia({ hoja, datos }: { hoja: HojaRegistrada; datos: FormReclamacion }) {
  const filas: [string, ReactNode][] = [
    ['Fecha', fechaHora(hoja.fecha)],
    ['Consumidor', datos.nombres],
    [datos.tipoDoc === 'DNI' ? 'DNI' : 'Carné de extranjería', datos.numeroDoc],
    ['Correo', datos.correo],
    ['Tipo', datos.tipo === 'reclamo' ? 'Reclamo' : 'Queja'],
    ['Bien contratado', `Servicio: ${datos.descripcionBien}`],
    ...(datos.montoReclamado ? ([['Monto reclamado', `S/ ${datos.montoReclamado}`]] as [string, ReactNode][]) : []),
    ['Detalle', datos.detalle],
    ['Pedido', datos.pedido],
  ];
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-gutter-lg px-page-margin py-section-sm">
      <div role="status" className="flex items-center gap-gutter-md print:hidden">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary">
          <Icon nombre="check" />
        </span>
        <p className="text-body-md">
          Tu {datos.tipo} quedó registrado. Guarda esta constancia: imprímela o guárdala como PDF.
        </p>
      </div>
      <Card className="print:border-0 print:shadow-none">
        <h1 className="font-headline text-headline-md">Hoja de reclamación N.º {hoja.codigo}</h1>
        <div className="my-gutter-md">
          <DatosProveedor />
        </div>
        <dl className="flex flex-col divide-y divide-outline-light">
          {filas.map(([k, v]) => (
            <div key={k} className="grid grid-cols-1 gap-1 py-2 sm:grid-cols-[12rem_1fr]">
              <dt className="font-label text-label-md text-muted-light">{k}</dt>
              <dd className="break-words whitespace-pre-line">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-gutter-md text-body-sm text-muted-light">
          El proveedor debe dar respuesta en un plazo no mayor a quince (15) días hábiles.
        </p>
      </Card>
      <Button icono="print" className="self-start print:hidden" onClick={() => window.print()}>
        Imprimir o guardar PDF
      </Button>
    </div>
  );
}

/** Libro de Reclamaciones virtual: registra la hoja con su número correlativo (T-06). */
export default function LibroReclamacionesPage() {
  useTituloPagina('Libro de Reclamaciones', 'Registra un reclamo o una queja en el Libro de Reclamaciones virtual.');
  const [hoja, setHoja] = useState<{ hoja: HojaRegistrada; datos: FormReclamacion } | null>(null);
  const [error, setError] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors: e, isSubmitting },
  } = useForm<FormReclamacion>({
    resolver: zodResolver(esquemaReclamacion),
    mode: 'onTouched',
    defaultValues: {
      tipoDoc: 'DNI',
      menorDeEdad: false,
      apoderadoNombres: '',
      apoderadoDoc: '',
      montoReclamado: '',
      domicilio: '',
    },
  });
  const menor = useWatch({ control, name: 'menorDeEdad' });

  async function enviar(datos: FormReclamacion) {
    setError(false);
    try {
      setHoja({ hoja: await registrarReclamacion(datos), datos });
      window.scrollTo({ top: 0 });
    } catch {
      setError(true);
    }
  }

  if (hoja) return <Constancia hoja={hoja.hoja} datos={hoja.datos} />;

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-gutter-lg px-page-margin py-section-sm">
      <header className="flex flex-col gap-gutter-sm">
        <h1 className="font-headline text-display-md-mobile md:text-display-md">Libro de Reclamaciones</h1>
        <p className="text-body-md text-muted-light">
          Conforme al Código de Protección y Defensa del Consumidor, contamos con un Libro de Reclamaciones virtual.
        </p>
      </header>

      <Card variante="cream">
        <h2 className="mb-gutter-sm font-title text-title-md">Datos del proveedor</h2>
        <DatosProveedor />
        <p className="mt-gutter-sm text-body-sm text-muted-light">
          El número de hoja de reclamación se genera al registrar el reclamo.
        </p>
      </Card>

      <Card>
        <form onSubmit={handleSubmit(enviar)} noValidate className="flex flex-col gap-gutter-xl">
          <Grupo titulo="1. Identificación del consumidor">
            <Ancho>
              <Input
                etiqueta="Nombres y apellidos"
                autoComplete="name"
                required
                error={e.nombres?.message}
                {...register('nombres')}
              />
            </Ancho>
            <Select
              etiqueta="Tipo de documento"
              opciones={[
                { valor: 'DNI', etiqueta: 'DNI' },
                { valor: 'CE', etiqueta: 'Carné de extranjería' },
              ]}
              required
              error={e.tipoDoc?.message}
              {...register('tipoDoc')}
            />
            <Input etiqueta="Número de documento" required error={e.numeroDoc?.message} {...register('numeroDoc')} />
            <Ancho>
              <Input
                etiqueta="Domicilio"
                autoComplete="street-address"
                ayuda="Opcional"
                error={e.domicilio?.message}
                {...register('domicilio')}
              />
            </Ancho>
            <Input
              etiqueta="Teléfono"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              required
              error={e.telefono?.message}
              {...register('telefono')}
            />
            <Input
              etiqueta="Correo electrónico"
              type="email"
              autoComplete="email"
              required
              error={e.correo?.message}
              {...register('correo')}
            />
            <Checkbox etiqueta="Soy menor de edad" className="md:col-span-2" {...register('menorDeEdad')} />
            {menor && (
              <>
                <Input
                  etiqueta="Nombre del padre, madre o apoderado"
                  required
                  error={e.apoderadoNombres?.message}
                  {...register('apoderadoNombres')}
                />
                <Input
                  etiqueta="DNI del padre, madre o apoderado"
                  inputMode="numeric"
                  maxLength={8}
                  required
                  error={e.apoderadoDoc?.message}
                  {...register('apoderadoDoc')}
                />
              </>
            )}
          </Grupo>

          <Grupo titulo="2. Identificación del bien contratado">
            <div>
              <p className="font-label text-label-md">Tipo</p>
              <p>Servicio</p>
            </div>
            <Input
              etiqueta="Monto reclamado (S/)"
              inputMode="decimal"
              ayuda="Opcional"
              error={e.montoReclamado?.message}
              {...register('montoReclamado')}
            />
            <Ancho>
              <Textarea
                etiqueta="Descripción del servicio"
                required
                maxLength={300}
                error={e.descripcionBien?.message}
                {...register('descripcionBien')}
              />
            </Ancho>
          </Grupo>

          <Grupo titulo="3. Detalle de la reclamación">
            <Ancho>
              <Select
                etiqueta="Tipo de reclamación"
                marcador="Selecciona una opción"
                opciones={[
                  { valor: 'reclamo', etiqueta: 'Reclamo' },
                  { valor: 'queja', etiqueta: 'Queja' },
                ]}
                required
                error={e.tipo?.message}
                {...register('tipo')}
              />
            </Ancho>
            <dl className="text-body-sm text-muted-light md:col-span-2">
              <div>
                <dt className="inline font-label">Reclamo: </dt>
                <dd className="inline">disconformidad relacionada con los productos o servicios.</dd>
              </div>
              <div>
                <dt className="inline font-label">Queja: </dt>
                <dd className="inline">
                  disconformidad no relacionada con los productos o servicios, o malestar respecto a la atención al
                  público.
                </dd>
              </div>
            </dl>
            <Ancho>
              <Textarea
                etiqueta="Detalle"
                required
                maxLength={3000}
                error={e.detalle?.message}
                {...register('detalle')}
              />
            </Ancho>
            <Ancho>
              <Textarea etiqueta="Pedido" required maxLength={3000} error={e.pedido?.message} {...register('pedido')} />
            </Ancho>
          </Grupo>

          <div className="flex flex-col gap-gutter-md">
            <Checkbox
              etiqueta="Declaro que los datos consignados son verdaderos."
              error={e.declaracion?.message}
              {...register('declaracion')}
            />
            <p className="text-body-sm text-muted-light">
              La formulación del reclamo no impide acudir a otras vías de solución de controversias ni es requisito
              previo para interponer una denuncia ante el INDECOPI. El proveedor debe dar respuesta en un plazo no mayor
              a quince (15) días hábiles.
            </p>
            {error && (
              <p
                role="alert"
                className="rounded-md border border-error/50 bg-error/5 p-gutter-md text-body-sm text-error"
              >
                No se pudo registrar la reclamación. Revisa tu conexión e inténtalo de nuevo.
              </p>
            )}
            <Button type="submit" icono="send" cargando={isSubmitting} disabled={isSubmitting} className="self-start">
              Registrar
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
