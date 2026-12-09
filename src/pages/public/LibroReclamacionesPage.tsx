import type { FormEvent, ReactNode } from 'react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Checkbox } from '../../components/ui/Checkbox';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Texto } from '../../components/ui/PendienteTag';
import { Textarea } from '../../components/ui/Textarea';
import { useToast } from '../../components/ui/toast-context';
import { datosLegales } from '../../content/sitio';
import { useTituloPagina } from '../../hooks/useTituloPagina';

function Grupo({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <fieldset className="flex flex-col gap-gutter-md">
      <legend className="mb-gutter-sm font-headline text-headline-sm">{titulo}</legend>
      <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">{children}</div>
    </fieldset>
  );
}

/**
 * Libro de Reclamaciones virtual: interfaz (Fase 3). El registro en Firestore y el
 * código correlativo (T-06) se conectan en la Fase 4.
 */
export default function LibroReclamacionesPage() {
  useTituloPagina('Libro de Reclamaciones', 'Registra un reclamo o una queja en el Libro de Reclamaciones virtual.');
  const { mostrar } = useToast();

  function enviar(e: FormEvent) {
    e.preventDefault();
    mostrar('El registro en línea todavía no está habilitado.', 'error');
  }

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
        <dl className="grid grid-cols-1 gap-gutter-sm text-body-sm md:grid-cols-3">
          {(
            [
              ['Razón social', datosLegales.razonSocial],
              ['RUC', datosLegales.ruc],
              ['Domicilio', datosLegales.domicilio],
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
        <p className="mt-gutter-sm text-body-sm text-muted-light">
          El número de hoja de reclamación se genera al registrar el reclamo.
        </p>
      </Card>

      <Card>
        <form onSubmit={enviar} noValidate className="flex flex-col gap-gutter-xl">
          <Grupo titulo="1. Identificación del consumidor">
            <Input etiqueta="Nombres y apellidos" autoComplete="name" required />
            <Input etiqueta="DNI o carné de extranjería" inputMode="numeric" required />
            <div className="md:col-span-2">
              <Input etiqueta="Domicilio" autoComplete="street-address" required />
            </div>
            <Input etiqueta="Teléfono" type="tel" autoComplete="tel" required />
            <Input etiqueta="Correo electrónico" type="email" autoComplete="email" required />
            <Checkbox etiqueta="Soy menor de edad" className="md:col-span-2" />
            <div className="md:col-span-2">
              <Input etiqueta="Padre, madre o apoderado (si eres menor de edad)" ayuda="Nombre completo" />
            </div>
          </Grupo>

          <Grupo titulo="2. Identificación del bien contratado">
            <Select
              etiqueta="Tipo"
              marcador="Selecciona una opción"
              opciones={[
                { valor: 'servicio', etiqueta: 'Servicio' },
                { valor: 'producto', etiqueta: 'Producto' },
              ]}
              required
            />
            <Input etiqueta="Monto reclamado (S/)" inputMode="decimal" ayuda="Opcional" />
            <div className="md:col-span-2">
              <Textarea etiqueta="Descripción" required />
            </div>
          </Grupo>

          <Grupo titulo="3. Detalle de la reclamación">
            <div className="md:col-span-2">
              <Select
                etiqueta="Tipo de reclamación"
                marcador="Selecciona una opción"
                opciones={[
                  { valor: 'reclamo', etiqueta: 'Reclamo' },
                  { valor: 'queja', etiqueta: 'Queja' },
                ]}
                required
              />
            </div>
            <dl className="text-body-sm text-muted-light md:col-span-2">
              <dt className="inline font-label">Reclamo: </dt>
              <dd className="inline">disconformidad relacionada con los productos o servicios.</dd>
              <br />
              <dt className="inline font-label">Queja: </dt>
              <dd className="inline">
                disconformidad no relacionada con los productos o servicios, o malestar respecto a la atención al
                público.
              </dd>
            </dl>
            <div className="md:col-span-2">
              <Textarea etiqueta="Detalle" required />
            </div>
            <div className="md:col-span-2">
              <Textarea etiqueta="Pedido" required />
            </div>
          </Grupo>

          <div className="flex flex-col gap-gutter-md">
            <Checkbox etiqueta="Declaro que los datos consignados son verdaderos." required />
            <p className="text-body-sm text-muted-light">
              La formulación del reclamo no impide acudir a otras vías de solución de controversias ni es requisito
              previo para interponer una denuncia ante el INDECOPI. El proveedor debe dar respuesta en un plazo no mayor
              a quince (15) días hábiles.
            </p>
            <Button type="submit" icono="send" className="self-start">
              Registrar
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
