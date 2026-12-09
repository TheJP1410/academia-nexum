import { Badge } from '../../components/ui/Badge';
import { Table } from '../../components/ui/Table';
import { textosIntranet } from '../../content/intranet';
import { ConDatos } from '../../intranet/ConDatos';
import { Pagina } from '../../intranet/comunes';
import { usePerfil } from '../../intranet/usePerfil';
import { fecha, nota } from '../../intranet/formato';
import type { Ranking } from '../../intranet/tipos';
import { useDatos } from '../../intranet/useDatos';
import { obtenerConfiguracion, obtenerRanking } from '../../services/intranet';
import { cn } from '../../utils/cn';

const t = textosIntranet.ranking;

async function cargar(): Promise<Ranking | null> {
  const { cicloActivoId } = await obtenerConfiguracion();
  return cicloActivoId ? obtenerRanking(cicloActivoId) : null;
}

/** Cuadro de mérito: nombre corto (Q-12) y el propio alumno resaltado. */
export default function RankingPage() {
  const { uid } = usePerfil();
  const consulta = useDatos('ranking:activo', cargar);
  return (
    <Pagina titulo={t.titulo} intro={t.intro}>
      <ConDatos
        consulta={consulta}
        esVacio={(r) => !r || r.lista.length === 0}
        vacio={{ titulo: t.vacio, icono: 'emoji_events' }}
      >
        {(r) => (
          <>
            <p className="mb-gutter-md text-body-sm text-muted-light">{t.actualizado(fecha(r!.actualizadoEn))}</p>
            <Table
              titulo={t.titulo}
              filas={[...r!.lista].sort((a, b) => a.puesto - b.puesto)}
              claveFila={(f) => f.alumnoId}
              columnas={[
                {
                  clave: 'puesto',
                  encabezado: t.puesto,
                  celda: (f) => <span className={cn('font-label', f.puesto <= 3 && 'text-primary')}>{f.puesto}.°</span>,
                },
                {
                  clave: 'alumno',
                  encabezado: t.alumno,
                  celda: (f) =>
                    f.alumnoId === uid ? (
                      <span className="flex items-center gap-2 font-semibold">
                        {f.nombreCorto}
                        <Badge tono="gold">{t.tu}</Badge>
                      </span>
                    ) : (
                      f.nombreCorto
                    ),
                },
                { clave: 'promedio', encabezado: t.promedio, numerica: true, celda: (f) => nota(f.promedio) },
              ]}
            />
          </>
        )}
      </ConDatos>
    </Pagina>
  );
}
