import { useState, type ReactNode } from 'react';
import { Button } from '../components/ui/Button';
import { Checkbox } from '../components/ui/Checkbox';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { Select, type OpcionSelect } from '../components/ui/Select';
import { Table, type ColumnaTabla } from '../components/ui/Table';
import { Textarea } from '../components/ui/Textarea';
import { ConDatos } from '../intranet/ConDatos';
import { Pagina, TextoConFormulas } from '../intranet/comunes';
import { useDatos } from '../intranet/useDatos';
import { borrar, guardar, listar, listarDonde, mensajeError, type ConId } from './datos';

export type Valores = Record<string, string | boolean>;

export interface CampoCrud {
  clave: string;
  etiqueta: string;
  tipo?: 'texto' | 'textarea' | 'numero' | 'fecha' | 'fechaHora' | 'select' | 'bool' | 'latex';
  opciones?: OpcionSelect[];
  obligatorio?: boolean;
  ayuda?: string;
  /** Ocupa las dos columnas del formulario. */
  ancho?: boolean;
}

interface Props<T> {
  titulo: string;
  intro?: ReactNode;
  coleccion: string;
  campos: CampoCrud[];
  columnas: ColumnaTabla<ConId<T>>[];
  /** Valores del formulario para un registro nuevo. */
  nuevo: () => Valores;
  deDocumento: (d: ConId<T>) => Valores;
  /** Convierte el formulario en documento; un string es un mensaje de error. */
  aDocumento: (v: Valores, previo?: ConId<T>) => Record<string, unknown> | string;
  ordenar?: (a: ConId<T>, b: ConId<T>) => number;
  /** Filtros encima de la tabla (reciben la lista completa). */
  filtrar?: (l: ConId<T>[]) => ConId<T>[];
  filtros?: ReactNode;
  etiquetaNuevo?: string;
  vacio?: string;
  /** Dentro de otra página (pestañas): título h2 en vez de una página completa. */
  incrustado?: boolean;
  /** Solo los documentos con campo == valor (panel docente: su curso). Las reglas exigen este filtro. */
  filtro?: { campo: string; valor: string };
}

/** Lista + formulario modal + borrado con confirmación. Las reglas validan cada escritura. */
export function Crud<T>(p: Props<T>) {
  const { filtro } = p;
  const consulta = useDatos(
    filtro ? `admin:${p.coleccion}:${filtro.campo}=${filtro.valor}` : `admin:${p.coleccion}`,
    () => (filtro ? listarDonde<T>(p.coleccion, filtro.campo, filtro.valor) : listar<T>(p.coleccion)),
  );
  const [edicion, setEdicion] = useState<{ id: string | null; valores: Valores; previo?: ConId<T> } | null>(null);
  const [aBorrar, setABorrar] = useState<ConId<T> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [ocupado, setOcupado] = useState(false);

  const recargar = () => consulta.estado !== 'cargando' && consulta.recargar();

  async function enviar() {
    if (!edicion) return;
    const faltan = p.campos.filter(
      (c) => c.obligatorio && c.tipo !== 'bool' && !String(edicion.valores[c.clave] ?? '').trim(),
    );
    if (faltan.length) return setError(`Completa: ${faltan.map((c) => c.etiqueta).join(', ')}.`);
    const doc = p.aDocumento(edicion.valores, edicion.previo);
    if (typeof doc === 'string') return setError(doc);
    setOcupado(true);
    setError(null);
    try {
      await guardar(p.coleccion, edicion.id, doc);
      setEdicion(null);
      recargar();
    } catch (e) {
      setError(mensajeError(e));
    } finally {
      setOcupado(false);
    }
  }

  async function confirmarBorrado() {
    if (!aBorrar) return;
    setOcupado(true);
    try {
      await borrar(p.coleccion, aBorrar.id);
      setABorrar(null);
      recargar();
    } catch (e) {
      setError(mensajeError(e));
    } finally {
      setOcupado(false);
    }
  }

  const cambiar = (clave: string, valor: string | boolean) =>
    setEdicion((e) => e && { ...e, valores: { ...e.valores, [clave]: valor } });

  const columnas: ColumnaTabla<ConId<T>>[] = [
    ...p.columnas,
    {
      clave: 'acciones',
      encabezado: <span className="sr-only">Acciones</span>,
      celda: (d) => (
        <span className="flex justify-end gap-1">
          <Button
            variante="ghost"
            tamano="sm"
            icono="edit"
            aria-label="Editar"
            onClick={() => {
              setError(null);
              setEdicion({ id: d.id, valores: p.deDocumento(d), previo: d });
            }}
          />
          <Button variante="ghost" tamano="sm" icono="delete" aria-label="Eliminar" onClick={() => setABorrar(d)} />
        </span>
      ),
    },
  ];

  const botonNuevo = (
    <Button
      icono="add"
      onClick={() => {
        setError(null);
        setEdicion({ id: null, valores: p.nuevo() });
      }}
    >
      {p.etiquetaNuevo ?? 'Agregar'}
    </Button>
  );

  return (
    <Contenedor titulo={p.titulo} intro={p.intro} acciones={botonNuevo} incrustado={p.incrustado}>
      {p.filtros && <div className="mb-gutter-md flex flex-wrap gap-gutter-md">{p.filtros}</div>}
      <ConDatos consulta={consulta}>
        {(lista) => {
          const filas = (p.filtrar ? p.filtrar(lista) : lista).slice().sort(p.ordenar ?? (() => 0));
          return (
            <Table
              titulo={p.titulo}
              columnas={columnas}
              filas={filas}
              claveFila={(d) => d.id}
              vacio={p.vacio ?? 'Aún no hay registros.'}
            />
          );
        }}
      </ConDatos>

      <Modal
        abierto={edicion !== null}
        alCerrar={() => setEdicion(null)}
        titulo={edicion?.id ? 'Editar' : (p.etiquetaNuevo ?? 'Agregar')}
        tamano="lg"
        acciones={
          <>
            <Button variante="ghost" onClick={() => setEdicion(null)}>
              Cancelar
            </Button>
            <Button icono="save" cargando={ocupado} disabled={ocupado} onClick={() => void enviar()}>
              Guardar
            </Button>
          </>
        }
      >
        {edicion && (
          <form
            className="grid gap-gutter-md md:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              void enviar();
            }}
          >
            {p.campos.map((c) => (
              <div
                key={c.clave}
                className={c.ancho || c.tipo === 'textarea' || c.tipo === 'latex' ? 'md:col-span-2' : ''}
              >
                <CampoFormulario
                  campo={c}
                  valor={edicion.valores[c.clave] ?? ''}
                  alCambiar={(v) => cambiar(c.clave, v)}
                />
              </div>
            ))}
            {error && (
              <p role="alert" className="text-error md:col-span-2">
                {error}
              </p>
            )}
            <button type="submit" hidden />
          </form>
        )}
      </Modal>

      <Modal
        abierto={aBorrar !== null}
        alCerrar={() => setABorrar(null)}
        titulo="¿Eliminar este registro?"
        tamano="sm"
        acciones={
          <>
            <Button variante="ghost" onClick={() => setABorrar(null)}>
              Cancelar
            </Button>
            <Button variante="danger" icono="delete" cargando={ocupado} onClick={() => void confirmarBorrado()}>
              Eliminar
            </Button>
          </>
        }
      >
        <p>Esta acción no se puede deshacer.</p>
        {error && (
          <p role="alert" className="mt-2 text-error">
            {error}
          </p>
        )}
      </Modal>
    </Contenedor>
  );
}

function Contenedor({
  incrustado,
  titulo,
  intro,
  acciones,
  children,
}: {
  incrustado?: boolean;
  titulo: string;
  intro?: ReactNode;
  acciones: ReactNode;
  children: ReactNode;
}) {
  if (!incrustado) {
    return (
      <Pagina titulo={titulo} intro={intro} acciones={acciones}>
        {children}
      </Pagina>
    );
  }
  return (
    <section className="pt-gutter-md">
      <header className="mb-gutter-md flex flex-wrap items-end justify-between gap-gutter-md">
        <div>
          <h2 className="font-headline text-headline-sm">{titulo}</h2>
          {intro && <div className="mt-1 max-w-prose text-body-sm text-muted-light">{intro}</div>}
        </div>
        {acciones}
      </header>
      {children}
    </section>
  );
}

export function CampoFormulario({
  campo: c,
  valor,
  alCambiar,
}: {
  campo: CampoCrud;
  valor: string | boolean;
  alCambiar: (v: string | boolean) => void;
}) {
  const comun = { etiqueta: c.etiqueta, ayuda: c.ayuda, required: c.obligatorio };
  switch (c.tipo) {
    case 'bool':
      return <Checkbox etiqueta={c.etiqueta} checked={valor === true} onChange={(e) => alCambiar(e.target.checked)} />;
    case 'select':
      return (
        <Select
          {...comun}
          opciones={c.opciones ?? []}
          marcador="Selecciona"
          value={String(valor)}
          onChange={(e) => alCambiar(e.target.value)}
        />
      );
    case 'textarea':
      return <Textarea {...comun} rows={5} value={String(valor)} onChange={(e) => alCambiar(e.target.value)} />;
    case 'latex':
      return (
        <div>
          <Textarea
            {...comun}
            rows={3}
            ayuda={c.ayuda ?? 'Escribe las fórmulas entre $…$, por ejemplo: $x^2 + 1$.'}
            value={String(valor)}
            onChange={(e) => alCambiar(e.target.value)}
          />
          {String(valor).trim() && (
            <div className="mt-2 rounded-md border border-dashed border-outline-light bg-white px-3 py-2 text-body-md">
              <span className="mr-2 font-label text-label-sm text-muted-light">Vista previa:</span>
              <TextoConFormulas texto={String(valor)} />
            </div>
          )}
        </div>
      );
    default:
      return (
        <Input
          {...comun}
          type={
            c.tipo === 'numero'
              ? 'number'
              : c.tipo === 'fecha'
                ? 'date'
                : c.tipo === 'fechaHora'
                  ? 'datetime-local'
                  : 'text'
          }
          step={c.tipo === 'numero' ? 'any' : undefined}
          value={String(valor)}
          onChange={(e) => alCambiar(e.target.value)}
        />
      );
  }
}
