import { useState } from 'react';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Icon } from '../components/ui/Icon';
import { Modal } from '../components/ui/Modal';
import { textosIntranet } from '../content/intranet';
import { fecha, nombreCurso } from './formato';
import type { Clase, Material } from './tipos';

const tc = textosIntranet.clases;
const tm = textosIntranet.material;

/** Clases vistas: solo en este navegador (docs/05: sin escrituras en Firestore). */
function useVistos(uid: string) {
  const clave = `nexum:vistos:${uid}`;
  const [vistos, setVistos] = useState<Set<string>>(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem(clave) ?? '[]') as string[]);
    } catch {
      return new Set();
    }
  });
  function alternar(id: string) {
    const nuevo = new Set(vistos);
    if (nuevo.has(id)) nuevo.delete(id);
    else nuevo.add(id);
    setVistos(nuevo);
    try {
      localStorage.setItem(clave, JSON.stringify([...nuevo]));
    } catch {
      /* sin almacenamiento: solo dura la sesión */
    }
  }
  return { vistos, alternar };
}

export function ListaClases({
  clases,
  uid,
  mostrarCurso = true,
}: {
  clases: Clase[];
  uid: string;
  mostrarCurso?: boolean;
}) {
  const { vistos, alternar } = useVistos(uid);
  const [abierta, setAbierta] = useState<Clase | null>(null);

  return (
    <>
      <ul className="grid gap-gutter-md sm:grid-cols-2 xl:grid-cols-3">
        {clases.map((c) => {
          const vista = vistos.has(c.id);
          return (
            <li key={c.id}>
              <Card padding="none" className="flex h-full flex-col overflow-hidden">
                <button
                  type="button"
                  onClick={() => setAbierta(c)}
                  className="group relative block aspect-video bg-emerald-deep text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  aria-label={`Reproducir: ${c.titulo}`}
                >
                  <img
                    src={`https://i.ytimg.com/vi/${c.youtubeId}/hqdefault.jpg`}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover opacity-80 transition-opacity group-hover:opacity-100"
                    onError={(e) => (e.currentTarget.style.visibility = 'hidden')}
                  />
                  <Icon
                    nombre="play_circle"
                    relleno
                    className="absolute inset-0 m-auto h-fit w-fit text-[56px] text-gold drop-shadow"
                  />
                </button>
                <div className="flex flex-1 flex-col gap-gutter-sm p-gutter-md">
                  <div className="flex flex-wrap gap-2">
                    {mostrarCurso && <Badge tono="dark">{nombreCurso(c.cursoSlug)}</Badge>}
                    <Badge>{tc.semana(c.semana)}</Badge>
                    {vista && (
                      <Badge tono="success" icono="check">
                        {tc.visto}
                      </Badge>
                    )}
                  </div>
                  <h3 className="font-title text-title-md">{c.titulo}</h3>
                  <p className="text-body-sm text-muted-light">
                    {fecha(c.fecha)}
                    {c.duracion && ` · ${c.duracion}`}
                  </p>
                  <Button
                    variante="ghost"
                    tamano="sm"
                    icono={vista ? 'undo' : 'check'}
                    className="mt-auto self-start"
                    onClick={() => alternar(c.id)}
                  >
                    {vista ? tc.desmarcar : tc.marcarVisto}
                  </Button>
                </div>
              </Card>
            </li>
          );
        })}
      </ul>
      <Modal
        abierto={abierta !== null}
        alCerrar={() => setAbierta(null)}
        titulo={abierta?.titulo ?? ''}
        tamano="lg"
        acciones={
          abierta && (
            <>
              <Button variante="ghost" onClick={() => setAbierta(null)}>
                {tc.cerrar}
              </Button>
              {!vistos.has(abierta.id) && (
                <Button
                  icono="check"
                  onClick={() => {
                    alternar(abierta.id);
                    setAbierta(null);
                  }}
                >
                  {tc.marcarVisto}
                </Button>
              )}
            </>
          )
        }
      >
        {abierta && (
          <div className="aspect-video overflow-hidden rounded-md bg-black">
            <iframe
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${abierta.youtubeId}?rel=0`}
              title={abierta.titulo}
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        )}
      </Modal>
    </>
  );
}

const ICONOS_MATERIAL = {
  separata: 'description',
  banco: 'quiz',
  solucionario: 'task',
  formulario: 'functions',
  otro: 'draft',
};

export function ListaMateriales({
  materiales,
  mostrarCurso = true,
}: {
  materiales: Material[];
  mostrarCurso?: boolean;
}) {
  return (
    <ul className="grid gap-gutter-md sm:grid-cols-2 xl:grid-cols-3">
      {materiales.map((m) => (
        <li key={m.id}>
          <Card className="flex h-full flex-col gap-gutter-sm">
            <div className="flex items-start gap-3">
              <Icon nombre={ICONOS_MATERIAL[m.tipo]} className="text-[32px] text-primary" />
              <div className="flex flex-wrap gap-2">
                <Badge tono="gold">{tm.tipos[m.tipo]}</Badge>
                {mostrarCurso && <Badge tono="dark">{nombreCurso(m.cursoSlug)}</Badge>}
                <Badge>{tc.semana(m.semana)}</Badge>
              </div>
            </div>
            <h3 className="font-title text-title-md">{m.titulo}</h3>
            {m.descripcion && <p className="text-body-sm text-muted-light">{m.descripcion}</p>}
            <a
              href={m.driveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex items-center gap-1 self-start font-label text-label-md text-primary underline-offset-4 hover:underline"
            >
              {tm.abrir}
              <Icon nombre="open_in_new" className="text-[18px]" />
              <span className="sr-only">(se abre en otra pestaña)</span>
            </a>
          </Card>
        </li>
      ))}
    </ul>
  );
}
