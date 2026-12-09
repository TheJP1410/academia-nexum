import { useState } from 'react';
import { guardar, listar, mensajeError } from '../../admin/datos';
import { esEnlaceDrive, leerSemanas } from '../../admin/utiles';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { Textarea } from '../../components/ui/Textarea';
import { cursos } from '../../content/cursos';
import { ConDatos } from '../../intranet/ConDatos';
import { Pagina } from '../../intranet/comunes';
import { useDatos } from '../../intranet/useDatos';

interface CursoDoc {
  nombre: string;
  descripcion?: string;
  orden?: number;
  silabo?: { objetivos: string[]; semanas: { n: number; titulo: string; temas: string[] }[] };
  silaboPdfUrl?: string;
}

const escribirSemanas = (s: CursoDoc['silabo']) =>
  (s?.semanas ?? [])
    .map((w) => `Semana ${w.n}: ${w.titulo}${w.temas.length ? ` — ${w.temas.join('; ')}` : ''}`)
    .join('\n');

export default function CursosAdminPage() {
  const consulta = useDatos('admin:cursos', () => listar<CursoDoc>('cursos'));
  const [abierto, setAbierto] = useState<string | null>(null);
  const [v, setV] = useState({ descripcion: '', objetivos: '', semanas: '', pdf: '' });
  const [error, setError] = useState<string | null>(null);
  const [ocupado, setOcupado] = useState(false);

  async function enviar() {
    if (!abierto) return;
    const semanas = leerSemanas(v.semanas);
    if (typeof semanas === 'string') return setError(semanas);
    if (v.pdf.trim() && !esEnlaceDrive(v.pdf)) return setError('El PDF del sílabo debe ser un enlace de Google Drive.');
    const c = cursos.find((x) => x.slug === abierto)!;
    setOcupado(true);
    try {
      await guardar('cursos', abierto, {
        nombre: c.nombre,
        orden: cursos.indexOf(c) + 1,
        descripcion: v.descripcion.trim(),
        silabo: {
          objetivos: v.objetivos
            .split('\n')
            .map((x) => x.trim())
            .filter(Boolean),
          semanas,
        },
        ...(v.pdf.trim() ? { silaboPdfUrl: v.pdf.trim() } : {}),
      });
      setAbierto(null);
      if (consulta.estado !== 'cargando') consulta.recargar();
    } catch (e) {
      setError(mensajeError(e));
    } finally {
      setOcupado(false);
    }
  }

  return (
    <Pagina
      titulo="Cursos y sílabos"
      intro="Descripción, objetivos y temario de cada curso. El sitio público seguirá mostrando los textos pendientes hasta que se conecte a estos datos (Fase 8)."
    >
      <ConDatos consulta={consulta}>
        {(lista) => (
          <ul className="grid gap-gutter-md md:grid-cols-2">
            {cursos.map((c) => {
              const d = lista.find((x) => x.id === c.slug);
              return (
                <li key={c.slug}>
                  <Card className="flex h-full flex-col gap-gutter-sm">
                    <h2 className="font-title text-title-lg">{c.nombre}</h2>
                    <p className="text-body-sm text-muted-light">
                      {d
                        ? `${d.silabo?.semanas.length ?? 0} semanas · ${d.silabo?.objetivos.length ?? 0} objetivos`
                        : 'Sin sílabo cargado'}
                    </p>
                    <Button
                      variante="outline"
                      icono="edit"
                      className="mt-auto self-start"
                      onClick={() => {
                        setError(null);
                        setV({
                          descripcion: d?.descripcion ?? '',
                          objetivos: (d?.silabo?.objetivos ?? []).join('\n'),
                          semanas: escribirSemanas(d?.silabo),
                          pdf: d?.silaboPdfUrl ?? '',
                        });
                        setAbierto(c.slug);
                      }}
                    >
                      Editar sílabo
                    </Button>
                  </Card>
                </li>
              );
            })}
          </ul>
        )}
      </ConDatos>
      <Modal
        abierto={abierto !== null}
        alCerrar={() => setAbierto(null)}
        titulo={`Sílabo de ${cursos.find((c) => c.slug === abierto)?.nombre ?? ''}`}
        tamano="lg"
        acciones={
          <>
            <Button variante="ghost" onClick={() => setAbierto(null)}>
              Cancelar
            </Button>
            <Button icono="save" cargando={ocupado} onClick={() => void enviar()}>
              Guardar
            </Button>
          </>
        }
      >
        <div className="space-y-gutter-md">
          <Textarea
            etiqueta="Descripción"
            rows={3}
            value={v.descripcion}
            onChange={(e) => setV({ ...v, descripcion: e.target.value })}
          />
          <Textarea
            etiqueta="Objetivos (uno por línea)"
            rows={3}
            value={v.objetivos}
            onChange={(e) => setV({ ...v, objetivos: e.target.value })}
          />
          <Textarea
            etiqueta="Temario por semana"
            rows={7}
            ayuda="Una línea por semana: Semana 1: Título — tema; tema"
            value={v.semanas}
            onChange={(e) => setV({ ...v, semanas: e.target.value })}
          />
          <Input
            etiqueta="PDF del sílabo en Drive (opcional)"
            value={v.pdf}
            onChange={(e) => setV({ ...v, pdf: e.target.value })}
          />
          {error && (
            <p role="alert" className="text-error">
              {error}
            </p>
          )}
        </div>
      </Modal>
    </Pagina>
  );
}
