import { useState } from 'react';
import { listar, mensajeError } from '../../admin/datos';
import { descargarExcel } from '../../admin/excel';
import { aInputFecha } from '../../admin/utiles';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Pagina } from '../../intranet/comunes';
import { estadoPago, nombreCurso, porcentajeAsistencia, promedio } from '../../intranet/formato';

interface A {
  id: string;
  nombres: string;
  apellidos: string;
  dni: string;
  estado: string;
}
const nombre = (a: A | undefined, id: string) => (a ? `${a.apellidos}, ${a.nombres}` : id);

/** Reportes en Excel (.xlsx). Contienen datos personales: guárdalos con cuidado. */
const REPORTES = [
  {
    id: 'notas',
    titulo: 'Notas',
    descripcion: 'Todas las notas: alumno, curso, evaluación, nota y fecha.',
    generar: async (alumnos: Map<string, A>) => {
      const l = await listar<{ alumnoId: string; cursoSlug: string; evaluacion: string; nota: number; fecha: Date }>(
        'notas',
      );
      return [
        ['Alumno', 'DNI', 'Curso', 'Evaluación', 'Nota', 'Fecha'],
        ...l.map((n) => [
          nombre(alumnos.get(n.alumnoId), n.alumnoId),
          alumnos.get(n.alumnoId)?.dni ?? '',
          nombreCurso(n.cursoSlug),
          n.evaluacion,
          n.nota,
          n.fecha,
        ]),
      ];
    },
  },
  {
    id: 'resumen',
    titulo: 'Resumen por alumno',
    descripcion: 'Promedio general, % de asistencia y cuotas pendientes o vencidas.',
    generar: async (alumnos: Map<string, A>) => {
      const [notas, asis, pagos] = await Promise.all([
        listar<{ alumnoId: string; nota: number }>('notas'),
        listar<{ alumnoId: string; estado: string }>('asistencias'),
        listar<{ alumnoId: string; estado: 'pendiente' | 'pagado' | 'vencido'; vence: Date }>('pagos'),
      ]);
      return [
        ['Alumno', 'DNI', 'Estado', 'Promedio', 'Asistencia %', 'Cuotas pendientes', 'Cuotas vencidas'],
        ...[...alumnos.values()].map((a) => {
          const p = promedio(notas.filter((n) => n.alumnoId === a.id).map((n) => n.nota));
          const pa = porcentajeAsistencia(asis.filter((x) => x.alumnoId === a.id).map((x) => x.estado));
          const propios = pagos.filter((x) => x.alumnoId === a.id).map((x) => estadoPago(x));
          return [
            nombre(a, a.id),
            a.dni,
            a.estado,
            p === null ? '' : Math.round(p * 10) / 10,
            pa ?? '',
            propios.filter((e) => e === 'pendiente').length,
            propios.filter((e) => e === 'vencido').length,
          ];
        }),
      ];
    },
  },
  {
    id: 'asistencia',
    titulo: 'Asistencia',
    descripcion: 'Registro diario de asistencia.',
    generar: async (alumnos: Map<string, A>) => {
      const l = await listar<{ alumnoId: string; fecha: Date; estado: string }>('asistencias');
      return [
        ['Alumno', 'Fecha', 'Estado'],
        ...l
          .sort((x, y) => x.fecha.getTime() - y.fecha.getTime())
          .map((x) => [nombre(alumnos.get(x.alumnoId), x.alumnoId), x.fecha, x.estado]),
      ];
    },
  },
];

export default function ReportesPage() {
  const [ocupado, setOcupado] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function descargar(r: (typeof REPORTES)[number]) {
    setOcupado(r.id);
    setError(null);
    try {
      const alumnos = new Map((await listar<Omit<A, 'id'>>('alumnos')).map((a) => [a.id, a]));
      descargarExcel(`nexum-${r.id}-${aInputFecha(new Date())}.xlsx`, await r.generar(alumnos), r.titulo);
    } catch (e) {
      setError(mensajeError(e));
    } finally {
      setOcupado(null);
    }
  }

  return (
    <Pagina
      titulo="Reportes"
      intro="Descargas en Excel (.xlsx). Incluyen datos de menores de edad: no los compartas ni los subas a sitios públicos."
    >
      {error && (
        <p role="alert" className="mb-gutter-md text-error">
          {error}
        </p>
      )}
      <ul className="grid gap-gutter-md md:grid-cols-3">
        {REPORTES.map((r) => (
          <li key={r.id}>
            <Card className="flex h-full flex-col gap-gutter-sm">
              <h2 className="font-title text-title-lg">{r.titulo}</h2>
              <p className="text-body-sm text-muted-light">{r.descripcion}</p>
              <Button
                variante="outline"
                icono="download"
                className="mt-auto self-start"
                cargando={ocupado === r.id}
                disabled={ocupado !== null}
                onClick={() => void descargar(r)}
              >
                Descargar Excel
              </Button>
            </Card>
          </li>
        ))}
      </ul>
    </Pagina>
  );
}
