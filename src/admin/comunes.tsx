import { Badge } from '../components/ui/Badge';

export function AvisoSinCiclo({ ciclo, listo }: { ciclo: string; listo: boolean }) {
  if (!listo || ciclo) return null;
  return (
    <p role="alert" className="mb-gutter-md rounded-md border border-gold bg-gold/10 px-4 py-3 text-body-sm">
      Aún no hay ciclo activo. Configúralo en <strong>Configuración</strong> antes de cargar contenido.
    </p>
  );
}

export function SiNo({ valor, si = 'Sí', no = 'No' }: { valor: boolean; si?: string; no?: string }) {
  return <Badge tono={valor ? 'success' : 'neutral'}>{valor ? si : no}</Badge>;
}
