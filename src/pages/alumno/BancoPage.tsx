import { useState } from 'react';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Select } from '../../components/ui/Select';
import { textosIntranet } from '../../content/intranet';
import { Alternativas } from '../../intranet/Alternativas';
import { ConDatos } from '../../intranet/ConDatos';
import { FiltroCurso } from '../../intranet/FiltroCurso';
import { Pagina, TextoConFormulas } from '../../intranet/comunes';
import { LETRAS } from '../../intranet/formato';
import type { CursoSlug, Dificultad, PreguntaBanco } from '../../intranet/tipos';
import { useDatos } from '../../intranet/useDatos';
import { listarBanco } from '../../services/intranet';

const t = textosIntranet.banco;
const POR_PAGINA = 10;

function Pregunta({ p, n, total }: { p: PreguntaBanco; n: number; total: number }) {
  const [elegida, setElegida] = useState<number | null>(null);
  const [verSolucion, setVerSolucion] = useState(false);
  const respondida = elegida !== null;

  return (
    <Card>
      <div className="mb-gutter-sm flex flex-wrap items-center gap-2">
        <span className="font-label text-label-sm text-muted-light">{t.pregunta(n, total)}</span>
        <Badge>{p.tema}</Badge>
        <Badge tono={p.dificultad === 'avanzada' ? 'warning' : 'neutral'}>{t.dificultades[p.dificultad]}</Badge>
      </div>
      <p className="mb-gutter-md text-body-lg">
        <TextoConFormulas texto={p.enunciado} />
      </p>
      <Alternativas
        etiqueta={t.pregunta(n, total)}
        alternativas={p.alternativas}
        elegida={elegida}
        alElegir={setElegida}
        correcta={respondida ? p.respuesta : undefined}
        deshabilitado={respondida}
      />
      <div aria-live="polite">
        {respondida && (
          <p
            className={
              elegida === p.respuesta ? 'mt-gutter-md font-label text-primary' : 'mt-gutter-md font-label text-error'
            }
          >
            {elegida === p.respuesta ? t.correcta : t.incorrecta(LETRAS[p.respuesta] ?? '')}
          </p>
        )}
      </div>
      {!verSolucion ? (
        <Button
          variante="ghost"
          tamano="sm"
          icono="lightbulb"
          className="mt-gutter-sm"
          onClick={() => setVerSolucion(true)}
        >
          {t.verSolucion}
        </Button>
      ) : (
        <div className="mt-gutter-md rounded-md border-l-4 border-gold bg-cream px-4 py-3">
          <p className="font-label text-label-md text-primary">{t.solucion}</p>
          <TextoConFormulas texto={p.solucion} />
        </div>
      )}
    </Card>
  );
}

export default function BancoPage() {
  const [curso, setCurso] = useState<CursoSlug>('algebra');
  const [tema, setTema] = useState('');
  const [dificultad, setDificultad] = useState<'' | Dificultad>('');
  const [pagina, setPagina] = useState(0);
  const consulta = useDatos(`banco:${curso}`, () => listarBanco(curso));

  const filtrar = (l: PreguntaBanco[]) =>
    l.filter((p) => (!tema || p.tema === tema) && (!dificultad || p.dificultad === dificultad));

  return (
    <Pagina titulo={t.titulo} intro={t.intro}>
      <div className="mb-gutter-lg flex flex-wrap gap-gutter-md">
        <FiltroCurso
          valor={curso}
          conTodos={false}
          alCambiar={(v) => {
            setCurso(v as CursoSlug);
            setTema('');
            setPagina(0);
          }}
        />
        {consulta.estado === 'listo' && (
          <div className="w-full sm:w-64">
            <Select
              etiqueta={t.tema}
              value={tema}
              onChange={(e) => {
                setTema(e.target.value);
                setPagina(0);
              }}
              opciones={[
                { valor: '', etiqueta: t.todosTemas },
                ...[...new Set(consulta.datos.map((p) => p.tema))].sort().map((x) => ({ valor: x, etiqueta: x })),
              ]}
            />
          </div>
        )}
        <div className="w-full sm:w-48">
          <Select
            etiqueta={t.dificultad}
            value={dificultad}
            onChange={(e) => {
              setDificultad(e.target.value as '' | Dificultad);
              setPagina(0);
            }}
            opciones={[
              { valor: '', etiqueta: t.todas },
              ...(Object.keys(t.dificultades) as Dificultad[]).map((d) => ({ valor: d, etiqueta: t.dificultades[d] })),
            ]}
          />
        </div>
      </div>
      <ConDatos consulta={consulta} esVacio={(l) => filtrar(l).length === 0} vacio={{ titulo: t.vacio, icono: 'quiz' }}>
        {(l) => {
          const lista = filtrar(l);
          const paginas = Math.ceil(lista.length / POR_PAGINA);
          const visibles = lista.slice(pagina * POR_PAGINA, (pagina + 1) * POR_PAGINA);
          return (
            <>
              <ol className="space-y-gutter-md">
                {visibles.map((p, i) => (
                  <li key={`${curso}-${p.id}`}>
                    <Pregunta p={p} n={pagina * POR_PAGINA + i + 1} total={lista.length} />
                  </li>
                ))}
              </ol>
              {paginas > 1 && (
                <nav aria-label="Páginas" className="mt-gutter-lg flex items-center justify-center gap-gutter-md">
                  <Button
                    variante="outline"
                    icono="chevron_left"
                    disabled={pagina === 0}
                    onClick={() => setPagina(pagina - 1)}
                  >
                    {textosIntranet.rendir.anterior}
                  </Button>
                  <span className="font-label text-label-md">
                    {pagina + 1} / {paginas}
                  </span>
                  <Button
                    variante="outline"
                    iconoFinal="chevron_right"
                    disabled={pagina >= paginas - 1}
                    onClick={() => setPagina(pagina + 1)}
                  >
                    {textosIntranet.rendir.siguiente}
                  </Button>
                </nav>
              )}
            </>
          );
        }}
      </ConDatos>
    </Pagina>
  );
}
