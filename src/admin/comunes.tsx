import { Badge } from '../components/ui/Badge';
import { useCursoFijo } from './cursoFijo';

export function AvisoSinCiclo({ ciclo, listo }: { ciclo: string; listo: boolean }) {
  const docente = useCursoFijo() !== null;
  if (!listo || ciclo) return null;
  return (
    <p role="alert" className="mb-gutter-md rounded-md border border-gold bg-gold/10 px-4 py-3 text-body-sm">
      {docente ? (
        <>Aún no hay ciclo activo. Pídele al administrador que lo configure antes de cargar contenido.</>
      ) : (
        <>
          Aún no hay ciclo activo. Configúralo en <strong>Configuración</strong> antes de cargar contenido.
        </>
      )}
    </p>
  );
}

export function SiNo({ valor, si = 'Sí', no = 'No' }: { valor: boolean; si?: string; no?: string }) {
  return <Badge tono={valor ? 'success' : 'neutral'}>{valor ? si : no}</Badge>;
}
