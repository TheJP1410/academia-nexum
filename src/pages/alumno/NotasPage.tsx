import { StatCard } from '../../components/ui/StatCard';
import { Table, type ColumnaTabla } from '../../components/ui/Table';
import { cursos } from '../../content/cursos';
import { textosIntranet } from '../../content/intranet';
import { ConDatos } from '../../intranet/ConDatos';
import { Pagina } from '../../intranet/comunes';
import { usePerfil } from '../../intranet/usePerfil';
import { nota, promedio } from '../../intranet/formato';
import type { Nota } from '../../intranet/tipos';
import { useDatos } from '../../intranet/useDatos';
import { listarNotas } from '../../services/intranet';
import { cn } from '../../utils/cn';

const t = textosIntranet.notas;

interface Fila {
  slug: string;
  nombre: string;
  notas: Record<string, number>;
  promedio: number | null;
}

const celdaNota = (n: number | null | undefined) =>
  n === null || n === undefined ? '—' : <span className={cn(n < 11 && 'font-semibold text-error')}>{nota(n)}</span>;

/** Columnas dinámicas: una por evaluación registrada, en orden de fecha (docs/05). */
function Tabla({ lista }: { lista: Nota[] }) {
  const evaluaciones = [...new Set(lista.map((n) => n.evaluacion))];
  const filas: Fila[] = cursos.map((c) => {
    const propias = lista.filter((n) => n.cursoSlug === c.slug);
    return {
      slug: c.slug,
      nombre: c.nombre,
      notas: Object.fromEntries(propias.map((n) => [n.evaluacion, n.nota])),
      promedio: promedio(propias.map((n) => n.nota)),
    };
  });
  const columnas: ColumnaTabla<Fila>[] = [
    { clave: 'curso', encabezado: t.curso, celda: (f) => <span className="font-label">{f.nombre}</span> },
    ...evaluaciones.map((e) => ({
      clave: e,
      encabezado: e,
      numerica: true,
      celda: (f: Fila) => celdaNota(f.notas[e]),
    })),
    {
      clave: 'promedio',
      encabezado: t.promedio,
      numerica: true,
      celda: (f) => <strong>{celdaNota(f.promedio)}</strong>,
    },
  ];
  const general = promedio(lista.map((n) => n.nota));
  return (
    <>
      <div className="mb-gutter-lg grid gap-gutter-md sm:grid-cols-2 lg:grid-cols-5">
        <StatCard etiqueta={t.general} icono="bar_chart" valor={general === null ? '—' : nota(general)} />
        {filas.map((f) => (
          <StatCard key={f.slug} etiqueta={f.nombre} valor={f.promedio === null ? '—' : nota(f.promedio)} />
        ))}
      </div>
      <Table titulo={t.titulo} columnas={columnas} filas={filas} claveFila={(f) => f.slug} />
    </>
  );
}

export default function NotasPage() {
  const { uid } = usePerfil();
  const consulta = useDatos(`notas:${uid}`, () => listarNotas(uid));
  return (
    <Pagina titulo={t.titulo} intro={t.intro}>
      <ConDatos consulta={consulta} esVacio={(l) => l.length === 0} vacio={{ titulo: t.vacio, icono: 'bar_chart' }}>
        {(l) => <Tabla lista={l} />}
      </ConDatos>
    </Pagina>
  );
}
