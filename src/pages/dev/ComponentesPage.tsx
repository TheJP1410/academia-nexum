import { useState, type ReactNode } from 'react';
import { FondoCuadricula, FondoFormulas, RedDeNodos } from '../../components/decor/Fondos';
import { Accordion } from '../../components/ui/Accordion';
import { Badge } from '../../components/ui/Badge';
import { Button, ButtonLink } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Checkbox } from '../../components/ui/Checkbox';
import { EmptyState } from '../../components/ui/EmptyState';
import { Input } from '../../components/ui/Input';
import { Logo } from '../../components/ui/Logo';
import { MathText } from '../../components/ui/MathText';
import { Modal } from '../../components/ui/Modal';
import { PendienteTag, Texto } from '../../components/ui/PendienteTag';
import { Select } from '../../components/ui/Select';
import { Spinner } from '../../components/ui/Spinner';
import { StatCard } from '../../components/ui/StatCard';
import { Stepper } from '../../components/ui/Stepper';
import { Table } from '../../components/ui/Table';
import { Tabs } from '../../components/ui/Tabs';
import { Textarea } from '../../components/ui/Textarea';
import { useToast } from '../../components/ui/toast-context';
import { PENDIENTE } from '../../content/pendiente';
import { useTituloPagina } from '../../hooks/useTituloPagina';

/**
 * Catálogo de componentes (solo en desarrollo, ruta /dev/componentes).
 * Todos los textos y cifras de esta página son EJEMPLOS de interfaz, no datos reales.
 */

function Seccion({ titulo, children, oscura }: { titulo: string; children: ReactNode; oscura?: boolean }) {
  return (
    <section
      className={
        oscura
          ? 'rounded-lg bg-emerald-deep p-gutter-lg text-on-emerald-deep'
          : 'rounded-lg border border-outline-light bg-white/60 p-gutter-lg'
      }
    >
      <h2 className="mb-gutter-lg font-headline text-headline-sm">{titulo}</h2>
      {children}
    </section>
  );
}

interface FilaDemo {
  id: string;
  nombre: string;
  estado: 'Pendiente' | 'Aprobada' | 'Rechazada';
  nota: number;
}

const FILAS: FilaDemo[] = [
  { id: '1', nombre: 'Alumno Demo Uno', estado: 'Pendiente', nota: 15.5 },
  { id: '2', nombre: 'Alumno Demo Dos', estado: 'Aprobada', nota: 18 },
  { id: '3', nombre: 'Alumno Demo Tres', estado: 'Rechazada', nota: 12.25 },
];

const TONO = { Pendiente: 'warning', Aprobada: 'success', Rechazada: 'danger' } as const;

export default function ComponentesPage() {
  useTituloPagina('Catálogo de componentes');
  const { mostrar } = useToast();
  const [paso, setPaso] = useState(1);
  const [pestana, setPestana] = useState('a');
  const [modal, setModal] = useState(false);

  return (
    <div className="mx-auto flex max-w-contenido flex-col gap-gutter-xl px-page-margin py-section-sm lg:px-10">
      <header>
        <p className="font-label text-label-md text-primary uppercase">Solo desarrollo</p>
        <h1 className="font-display text-display-md-mobile md:text-display-md">Catálogo de componentes</h1>
        <p className="mt-gutter-sm text-body-md text-muted-light">
          Textos y cifras de esta página son ejemplos de interfaz, no datos reales.
        </p>
      </header>

      <Seccion titulo="Tipografía">
        <div className="flex flex-col gap-gutter-sm">
          <p className="font-display text-display-md-mobile md:text-display-lg">Display</p>
          <p className="font-headline text-headline-lg-mobile md:text-headline-lg">Headline</p>
          <p className="font-title text-title-lg">Title</p>
          <p className="text-body-md">Body: texto corrido en Plus Jakarta Sans.</p>
          <p className="font-label text-label-md">Label</p>
          <p className="font-mono text-mono-lg text-emerald-deep">17.5</p>
        </div>
      </Seccion>

      <Seccion titulo="Botones">
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <Button>Primario</Button>
          <Button variante="outline">Outline</Button>
          <Button variante="ghost">Ghost</Button>
          <Button variante="gold">Dorado</Button>
          <Button variante="danger" icono="delete">
            Eliminar
          </Button>
          <Button icono="send" tamano="lg">
            Con ícono
          </Button>
          <Button cargando>Guardando</Button>
          <Button disabled>Deshabilitado</Button>
          <ButtonLink to="/" variante="outline" iconoFinal="arrow_forward" tamano="sm">
            Enlace
          </ButtonLink>
        </div>
      </Seccion>

      <Seccion titulo="Sobre fondo oscuro" oscura>
        <div className="relative overflow-hidden rounded-lg border border-outline-dark p-gutter-lg">
          <FondoCuadricula />
          <RedDeNodos />
          <FondoFormulas />
          <div className="relative flex flex-col gap-gutter-lg">
            <Logo subtitulo="Intranet Alumno" />
            <div className="flex flex-wrap gap-gutter-sm">
              <Button variante="secondary">Secundario</Button>
              <Button>Primario</Button>
              <Badge tono="gold" icono="workspace_premium">
                Insignia
              </Badge>
            </div>
            <Card variante="glass" className="max-w-md">
              <h3 className="font-headline text-headline-sm">Tarjeta de vidrio</h3>
              <p className="mt-gutter-sm text-body-md text-muted-dark">Glassmorphism leve con borde dorado.</p>
            </Card>
          </div>
        </div>
      </Seccion>

      <Seccion titulo="Tarjetas, insignias y métricas">
        <div className="grid gap-gutter-md md:grid-cols-3">
          <Card>
            <h3 className="font-headline text-headline-sm">Card light</h3>
            <p className="text-body-sm text-muted-light">Sobre fondo crema.</p>
          </Card>
          <Card interactiva>
            <h3 className="font-headline text-headline-sm">Interactiva</h3>
            <p className="text-body-sm text-muted-light">Se eleva al pasar el mouse.</p>
          </Card>
          <StatCard etiqueta="Métrica de ejemplo" valor="00.0" icono="insights" nota="Texto secundario" />
        </div>
        <div className="mt-gutter-lg flex flex-wrap gap-gutter-sm">
          <Badge tono="success">Pagado</Badge>
          <Badge tono="warning">Pendiente</Badge>
          <Badge tono="danger">Vencido</Badge>
          <Badge tono="neutral">Neutral</Badge>
          <Badge tono="dark">Oscuro</Badge>
        </div>
      </Seccion>

      <Seccion titulo="Formulario">
        <div className="grid gap-gutter-md md:grid-cols-2">
          <Input etiqueta="Nombres" placeholder="Escribe tus nombres" required />
          <Input etiqueta="DNI" inputMode="numeric" maxLength={8} error="El DNI debe tener 8 dígitos." />
          <Select
            etiqueta="Grado"
            marcador="Selecciona una opción"
            opciones={[
              { valor: '4sec', etiqueta: '4.º de secundaria' },
              { valor: '5sec', etiqueta: '5.º de secundaria' },
              { valor: 'egresado', etiqueta: 'Ya terminé el colegio' },
            ]}
          />
          <Input etiqueta="Fecha" type="date" ayuda="Formato dd/mm/aaaa" />
          <Textarea etiqueta="Mensaje" placeholder="Escribe tu mensaje" className="md:col-span-2" />
          <Checkbox etiqueta="Acepto la política de privacidad (ejemplo)" />
          <Checkbox etiqueta="Casilla con error" error="Debes aceptar para continuar." />
        </div>
      </Seccion>

      <Seccion titulo="Stepper">
        <Stepper
          pasos={['Datos del alumno', 'Datos del apoderado', 'Turno y confirmación']}
          actual={paso}
          alElegir={setPaso}
        />
        <div className="mt-gutter-md flex gap-gutter-sm">
          <Button variante="outline" disabled={paso === 0} onClick={() => setPaso((p) => p - 1)}>
            Anterior
          </Button>
          <Button disabled={paso === 2} onClick={() => setPaso((p) => p + 1)}>
            Siguiente
          </Button>
        </div>
      </Seccion>

      <Seccion titulo="Acordeón">
        <Accordion
          items={[
            { id: 'a', titulo: 'Pregunta de ejemplo 1', contenido: 'Respuesta de ejemplo.' },
            { id: 'b', titulo: 'Pregunta de ejemplo 2', contenido: 'Otra respuesta de ejemplo.' },
          ]}
        />
      </Seccion>

      <Seccion titulo="Pestañas">
        <Tabs
          titulo="Pestañas de ejemplo"
          activa={pestana}
          alCambiar={setPestana}
          pestanas={[
            { id: 'a', etiqueta: 'Álgebra', contenido: <p>Contenido A</p> },
            { id: 'b', etiqueta: 'Aritmética', contenido: <p>Contenido B</p> },
            { id: 'c', etiqueta: 'Geometría', contenido: <p>Contenido C</p> },
          ]}
        />
      </Seccion>

      <Seccion titulo="Tabla">
        <Table
          titulo="Tabla de ejemplo"
          filas={FILAS}
          claveFila={(f) => f.id}
          columnas={[
            { clave: 'nombre', encabezado: 'Alumno', celda: (f) => f.nombre },
            { clave: 'estado', encabezado: 'Estado', celda: (f) => <Badge tono={TONO[f.estado]}>{f.estado}</Badge> },
            { clave: 'nota', encabezado: 'Nota', numerica: true, celda: (f) => f.nota.toFixed(2) },
          ]}
        />
        <Table
          titulo="Tabla vacía"
          filas={[]}
          claveFila={() => ''}
          columnas={[{ clave: 'x', encabezado: 'Columna', celda: () => null }]}
          className="mt-gutter-md"
        />
      </Seccion>

      <Seccion titulo="Modal y avisos">
        <div className="flex flex-wrap gap-gutter-sm">
          <Button onClick={() => setModal(true)}>Abrir modal</Button>
          <Button variante="outline" onClick={() => mostrar('Cambios guardados (ejemplo).', 'exito')}>
            Toast de éxito
          </Button>
          <Button variante="outline" onClick={() => mostrar('No se pudo guardar (ejemplo).', 'error')}>
            Toast de error
          </Button>
        </div>
        <Modal
          abierto={modal}
          alCerrar={() => setModal(false)}
          titulo="Modal de ejemplo"
          acciones={
            <>
              <Button variante="outline" onClick={() => setModal(false)}>
                Cancelar
              </Button>
              <Button onClick={() => setModal(false)}>Confirmar</Button>
            </>
          }
        >
          <p>Se cierra con Esc, con la X o haciendo clic fuera.</p>
        </Modal>
      </Seccion>

      <Seccion titulo="Estados">
        <div className="grid gap-gutter-md md:grid-cols-3">
          <div className="flex items-center justify-center rounded-lg border border-outline-light p-gutter-lg text-primary">
            <Spinner tamano="lg" />
          </div>
          <EmptyState titulo="No hay registros" descripcion="Cuando existan aparecerán aquí." />
          <EmptyState error titulo="No se pudo cargar" accion={<Button variante="outline">Reintentar</Button>} />
        </div>
      </Seccion>

      <Seccion titulo="Matemáticas (KaTeX)">
        <p>
          En línea: <MathText latex="x + x^{-1} = 3" /> y en bloque:
        </p>
        <MathText bloque latex="E = x^3 + x^{-3} + 2\left(x^2 + x^{-2}\right)" />
        <p>
          LaTeX inválido: <MathText latex="\frac{1}{" />
        </p>
      </Seccion>

      <Seccion titulo="Dato pendiente">
        <p>
          Teléfono de contacto: <Texto valor={PENDIENTE('ejemplo de marcador')} />
        </p>
        <p className="mt-gutter-sm">
          Directo: <PendienteTag pendiente={PENDIENTE('otro ejemplo')} />
        </p>
      </Seccion>
    </div>
  );
}
