import { useState } from 'react';
import { opcionesCurso } from '../../admin/ganchos';
import { Crud } from '../../admin/Crud';
import { Select } from '../../components/ui/Select';
import { textosIntranet } from '../../content/intranet';
import { TextoConFormulas } from '../../intranet/comunes';
import { LETRAS, nombreCurso } from '../../intranet/formato';
import type { Dificultad, PreguntaBanco } from '../../intranet/tipos';

const dif = textosIntranet.banco.dificultades;

/** Banco de práctica con vista previa KaTeX. */
export default function BancoAdminPage() {
  const [curso, setCurso] = useState('');
  return (
    <Crud<Omit<PreguntaBanco, 'id'>>
      titulo="Banco de preguntas"
      intro="Preguntas de práctica para los alumnos (ven la respuesta y la solución)."
      coleccion="bancoPreguntas"
      etiquetaNuevo="Agregar pregunta"
      filtros={
        <div className="w-full sm:w-64">
          <Select
            etiqueta="Curso"
            value={curso}
            onChange={(e) => setCurso(e.target.value)}
            opciones={[{ valor: '', etiqueta: 'Todos' }, ...opcionesCurso]}
          />
        </div>
      }
      filtrar={(l) => l.filter((p) => !curso || p.cursoSlug === curso)}
      campos={[
        { clave: 'cursoSlug', etiqueta: 'Curso', tipo: 'select', opciones: opcionesCurso, obligatorio: true },
        { clave: 'tema', etiqueta: 'Tema', obligatorio: true },
        {
          clave: 'dificultad',
          etiqueta: 'Dificultad',
          tipo: 'select',
          obligatorio: true,
          opciones: (Object.keys(dif) as Dificultad[]).map((d) => ({ valor: d, etiqueta: dif[d] })),
        },
        {
          clave: 'respuesta',
          etiqueta: 'Respuesta correcta',
          tipo: 'select',
          obligatorio: true,
          opciones: LETRAS.map((l, i) => ({ valor: String(i), etiqueta: l })),
        },
        { clave: 'enunciado', etiqueta: 'Enunciado', tipo: 'latex', obligatorio: true },
        ...LETRAS.map((l, i) => ({
          clave: `alt${i}`,
          etiqueta: `Alternativa ${l}`,
          tipo: 'latex' as const,
          obligatorio: true,
        })),
        { clave: 'solucion', etiqueta: 'Solución', tipo: 'latex' },
      ]}
      nuevo={() => ({
        cursoSlug: curso,
        tema: '',
        dificultad: 'basica',
        respuesta: '0',
        enunciado: '',
        alt0: '',
        alt1: '',
        alt2: '',
        alt3: '',
        alt4: '',
        solucion: '',
      })}
      deDocumento={(d) => ({
        cursoSlug: d.cursoSlug,
        tema: d.tema,
        dificultad: d.dificultad,
        respuesta: String(d.respuesta),
        enunciado: d.enunciado,
        ...Object.fromEntries(d.alternativas.map((a, i) => [`alt${i}`, a])),
        solucion: d.solucion,
      })}
      aDocumento={(v) => ({
        cursoSlug: v.cursoSlug,
        tema: String(v.tema).trim(),
        dificultad: v.dificultad,
        enunciado: String(v.enunciado).trim(),
        alternativas: [0, 1, 2, 3, 4].map((i) => String(v[`alt${i}`]).trim()),
        respuesta: Number(v.respuesta),
        solucion: String(v.solucion).trim(),
      })}
      ordenar={(a, b) => a.cursoSlug.localeCompare(b.cursoSlug) || a.tema.localeCompare(b.tema)}
      columnas={[
        { clave: 'curso', encabezado: 'Curso', celda: (d) => nombreCurso(d.cursoSlug) },
        { clave: 'tema', encabezado: 'Tema', celda: (d) => d.tema },
        { clave: 'dif', encabezado: 'Dificultad', celda: (d) => dif[d.dificultad] },
        {
          clave: 'enunciado',
          encabezado: 'Enunciado',
          celda: (d) => (
            <span className="line-clamp-2 max-w-md">
              <TextoConFormulas texto={d.enunciado} />
            </span>
          ),
        },
        { clave: 'resp', encabezado: 'Resp.', celda: (d) => LETRAS[d.respuesta] },
      ]}
    />
  );
}
