import { useState } from 'react';
import { actualizar, borrar, listar, mensajeError } from '../../admin/datos';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Checkbox } from '../../components/ui/Checkbox';
import { ConDatos } from '../../intranet/ConDatos';
import { Pagina } from '../../intranet/comunes';
import { fechaHoraCorta } from '../../intranet/formato';
import { useDatos } from '../../intranet/useDatos';

interface Mensaje {
  id: string;
  nombre: string;
  correo: string;
  telefono?: string;
  mensaje: string;
  creadoEn: Date;
  atendido: boolean;
}

/** Mensajes del formulario de contacto. */
export default function MensajesAdminPage() {
  const consulta = useDatos('admin:mensajes', () => listar<Omit<Mensaje, 'id'>>('mensajesContacto'));
  const [verAtendidos, setVerAtendidos] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const recargar = () => consulta.estado !== 'cargando' && consulta.recargar();
  const accion = (p: Promise<void>) => p.then(recargar, (e: unknown) => setError(mensajeError(e)));

  return (
    <Pagina titulo="Mensajes de contacto" intro="Responde por correo o WhatsApp y márcalos como atendidos.">
      <div className="mb-gutter-md">
        <Checkbox
          etiqueta="Mostrar también los atendidos"
          checked={verAtendidos}
          onChange={(e) => setVerAtendidos(e.target.checked)}
        />
      </div>
      {error && (
        <p role="alert" className="mb-gutter-md text-error">
          {error}
        </p>
      )}
      <ConDatos
        consulta={consulta}
        esVacio={(l) => !l.some((x) => verAtendidos || !x.atendido)}
        vacio={{ titulo: 'No hay mensajes por atender.' }}
      >
        {(lista) => (
          <ul className="space-y-gutter-md">
            {lista
              .filter((x) => verAtendidos || !x.atendido)
              .sort((a, b) => b.creadoEn.getTime() - a.creadoEn.getTime())
              .map((x) => (
                <li key={x.id}>
                  <Card>
                    <div className="flex flex-wrap items-start justify-between gap-gutter-sm">
                      <div>
                        <h2 className="font-title text-title-md">{x.nombre}</h2>
                        <p className="text-body-sm text-muted-light">
                          {fechaHoraCorta(x.creadoEn)} ·{' '}
                          <a className="underline" href={`mailto:${x.correo}`}>
                            {x.correo}
                          </a>
                          {x.telefono && ` · ${x.telefono}`}
                        </p>
                      </div>
                      {x.atendido && <Badge tono="success">Atendido</Badge>}
                    </div>
                    <p className="mt-gutter-sm whitespace-pre-line">{x.mensaje}</p>
                    <div className="mt-gutter-md flex flex-wrap gap-gutter-sm">
                      <Button
                        variante={x.atendido ? 'ghost' : 'primary'}
                        tamano="sm"
                        icono={x.atendido ? 'undo' : 'check'}
                        onClick={() => void accion(actualizar(`mensajesContacto/${x.id}`, { atendido: !x.atendido }))}
                      >
                        {x.atendido ? 'Marcar como pendiente' : 'Marcar como atendido'}
                      </Button>
                      {x.atendido && (
                        <Button
                          variante="ghost"
                          tamano="sm"
                          icono="delete"
                          onClick={() => {
                            if (window.confirm('¿Eliminar este mensaje? No se puede deshacer.'))
                              void accion(borrar('mensajesContacto', x.id));
                          }}
                        >
                          Eliminar
                        </Button>
                      )}
                    </div>
                  </Card>
                </li>
              ))}
          </ul>
        )}
      </ConDatos>
    </Pagina>
  );
}
