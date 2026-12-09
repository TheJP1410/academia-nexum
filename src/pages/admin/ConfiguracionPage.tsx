import { useState } from 'react';
import { fs, leer, mensajeError } from '../../admin/datos';
import { aInputFecha, deInputFecha } from '../../admin/utiles';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Textarea } from '../../components/ui/Textarea';
import { ConDatos } from '../../intranet/ConDatos';
import { Pagina } from '../../intranet/comunes';
import type { Configuracion, ConfiguracionPrivada, CuentaPago } from '../../intranet/tipos';
import { invalidar, useDatos } from '../../intranet/useDatos';

interface Ciclo {
  nombre: string;
  fechaInicio: Date;
  fechaFin: Date;
  activo: boolean;
}

async function cargar() {
  const general = (await leer<Configuracion>('configuracion/general')) ?? {};
  const privada = (await leer<ConfiguracionPrivada>('configuracion/privada')) ?? {};
  const ciclo = general.cicloActivoId ? await leer<Ciclo>(`ciclos/${general.cicloActivoId}`) : null;
  return { general, privada, ciclo };
}

function Aviso({ m }: { m: { ok: boolean; texto: string } | null }) {
  if (!m) return null;
  return (
    <p role={m.ok ? 'status' : 'alert'} className={m.ok ? 'text-primary' : 'text-error'}>
      {m.texto}
    </p>
  );
}

function FormCiclo({ id, ciclo, alGuardar }: { id: string; ciclo: Ciclo | null; alGuardar: () => void }) {
  const [v, setV] = useState({
    id: id || 'verano-2027',
    nombre: ciclo?.nombre ?? '',
    inicio: aInputFecha(ciclo?.fechaInicio),
    fin: aInputFecha(ciclo?.fechaFin),
  });
  const [m, setM] = useState<{ ok: boolean; texto: string } | null>(null);
  const [ocupado, setOcupado] = useState(false);

  async function guardar() {
    const inicio = deInputFecha(v.inicio);
    const fin = deInputFecha(v.fin);
    if (!/^[a-z0-9-]{3,40}$/.test(v.id))
      return setM({ ok: false, texto: 'El código solo lleva minúsculas, números y guiones.' });
    if (!v.nombre.trim() || !inicio || !fin || fin <= inicio)
      return setM({ ok: false, texto: 'Completa el nombre y fechas válidas (el fin después del inicio).' });
    setOcupado(true);
    try {
      const f = await fs();
      const lote = f.writeBatch(f.db);
      lote.set(f.doc(f.db, 'ciclos', v.id), {
        nombre: v.nombre.trim(),
        fechaInicio: inicio,
        fechaFin: fin,
        activo: true,
      });
      lote.set(f.doc(f.db, 'configuracion', 'general'), { cicloActivoId: v.id }, { merge: true });
      await lote.commit();
      invalidar('config');
      setM({ ok: true, texto: 'Ciclo guardado y marcado como activo.' });
      alGuardar();
    } catch (e) {
      setM({ ok: false, texto: mensajeError(e) });
    } finally {
      setOcupado(false);
    }
  }

  return (
    <Card>
      <h2 className="mb-gutter-md font-headline text-headline-sm">Ciclo activo</h2>
      <div className="grid gap-gutter-md md:grid-cols-2">
        <Input
          etiqueta="Código del ciclo"
          ayuda="Ej.: verano-2027. No lo cambies una vez que haya clases y notas cargadas."
          value={v.id}
          onChange={(e) => setV({ ...v, id: e.target.value.trim() })}
        />
        <Input etiqueta="Nombre" value={v.nombre} onChange={(e) => setV({ ...v, nombre: e.target.value })} />
        <Input
          etiqueta="Inicio"
          type="date"
          value={v.inicio}
          onChange={(e) => setV({ ...v, inicio: e.target.value })}
        />
        <Input etiqueta="Fin" type="date" value={v.fin} onChange={(e) => setV({ ...v, fin: e.target.value })} />
      </div>
      <div className="mt-gutter-md flex items-center gap-gutter-md">
        <Button icono="save" cargando={ocupado} onClick={() => void guardar()}>
          Guardar ciclo
        </Button>
        <Aviso m={m} />
      </div>
    </Card>
  );
}

function FormPagos({ general, privada }: { general: Configuracion; privada: ConfiguracionPrivada }) {
  const [instrucciones, setInstrucciones] = useState(general.instruccionesPago ?? '');
  const [cuentas, setCuentas] = useState<CuentaPago[]>(privada.cuentas ?? []);
  const [m, setM] = useState<{ ok: boolean; texto: string } | null>(null);
  const [ocupado, setOcupado] = useState(false);

  async function guardar() {
    const limpias = cuentas
      .map((c) => ({ etiqueta: c.etiqueta.trim(), valor: c.valor.trim() }))
      .filter((c) => c.etiqueta || c.valor);
    if (limpias.some((c) => !c.etiqueta || !c.valor))
      return setM({ ok: false, texto: 'Cada cuenta necesita nombre y número.' });
    setOcupado(true);
    try {
      const f = await fs();
      const lote = f.writeBatch(f.db);
      lote.set(f.doc(f.db, 'configuracion', 'privada'), { cuentas: limpias });
      lote.set(
        f.doc(f.db, 'configuracion', 'general'),
        instrucciones.trim() ? { instruccionesPago: instrucciones.trim() } : { instruccionesPago: f.deleteField() },
        { merge: true },
      );
      await lote.commit();
      invalidar('config');
      setCuentas(limpias);
      setM({ ok: true, texto: 'Datos de pago guardados.' });
    } catch (e) {
      setM({ ok: false, texto: mensajeError(e) });
    } finally {
      setOcupado(false);
    }
  }

  return (
    <Card>
      <h2 className="mb-1 font-headline text-headline-sm">Datos de pago</h2>
      <p className="mb-gutter-md text-body-sm text-muted-light">
        Las cuentas solo las ven los alumnos activos dentro de la intranet (T-33). No aparecen en el sitio público.
      </p>
      <ul className="space-y-gutter-sm">
        {cuentas.map((c, i) => (
          <li key={i} className="grid items-end gap-gutter-sm sm:grid-cols-[1fr_1fr_auto]">
            <Input
              etiqueta="Nombre"
              ayuda={i === 0 ? 'Ej.: Cuenta BCP Soles' : undefined}
              value={c.etiqueta}
              onChange={(e) => setCuentas(cuentas.map((x, k) => (k === i ? { ...x, etiqueta: e.target.value } : x)))}
            />
            <Input
              etiqueta="Número"
              value={c.valor}
              onChange={(e) => setCuentas(cuentas.map((x, k) => (k === i ? { ...x, valor: e.target.value } : x)))}
            />
            <Button
              variante="ghost"
              icono="delete"
              aria-label={`Quitar ${c.etiqueta || 'cuenta'}`}
              onClick={() => setCuentas(cuentas.filter((_, k) => k !== i))}
            />
          </li>
        ))}
      </ul>
      {cuentas.length < 10 && (
        <Button
          variante="outline"
          tamano="sm"
          icono="add"
          className="mt-gutter-sm"
          onClick={() => setCuentas([...cuentas, { etiqueta: '', valor: '' }])}
        >
          Agregar cuenta
        </Button>
      )}
      <div className="mt-gutter-md">
        <Textarea
          etiqueta="Indicaciones adicionales (opcional)"
          rows={3}
          ayuda="Se muestran en la pantalla de pagos, debajo de las cuentas."
          value={instrucciones}
          onChange={(e) => setInstrucciones(e.target.value)}
        />
      </div>
      <div className="mt-gutter-md flex items-center gap-gutter-md">
        <Button icono="save" cargando={ocupado} onClick={() => void guardar()}>
          Guardar datos de pago
        </Button>
        <Aviso m={m} />
      </div>
    </Card>
  );
}

export default function ConfiguracionPage() {
  const consulta = useDatos('admin:configuracion', cargar);
  return (
    <Pagina titulo="Configuración" intro="Ciclo activo y datos de pago.">
      <ConDatos consulta={consulta}>
        {({ general, privada, ciclo }) => (
          <div className="grid gap-gutter-lg xl:grid-cols-2">
            <FormCiclo
              id={general.cicloActivoId ?? ''}
              ciclo={ciclo}
              alGuardar={() => consulta.estado !== 'cargando' && consulta.recargar()}
            />
            <FormPagos general={general} privada={privada} />
          </div>
        )}
      </ConDatos>
    </Pagina>
  );
}
