import { Card } from '../../components/ui/Card';
import { textosIntranet } from '../../content/intranet';
import { ConDatos } from '../../intranet/ConDatos';
import { Pagina } from '../../intranet/comunes';
import { fecha } from '../../intranet/formato';
import { useDatos } from '../../intranet/useDatos';
import { listarComunicados } from '../../services/intranet';

const t = textosIntranet.comunicados;

export default function ComunicadosPage() {
  const consulta = useDatos('comunicados', () => listarComunicados());
  return (
    <Pagina titulo={t.titulo} intro={t.intro}>
      <ConDatos consulta={consulta} esVacio={(l) => l.length === 0} vacio={{ titulo: t.vacio, icono: 'campaign' }}>
        {(l) => (
          <ul className="space-y-gutter-md">
            {l.map((c) => (
              <li key={c.id}>
                <Card>
                  <article>
                    <p className="font-label text-label-sm text-muted-light">
                      <time dateTime={c.visibleDesde.toISOString()}>{fecha(c.visibleDesde)}</time>
                    </p>
                    <h2 className="mt-1 font-title text-title-lg">{c.titulo}</h2>
                    {/* Texto plano: se respetan los saltos de línea, sin HTML. */}
                    <p className="mt-gutter-sm whitespace-pre-line text-body-md">{c.contenido}</p>
                  </article>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </ConDatos>
    </Pagina>
  );
}
