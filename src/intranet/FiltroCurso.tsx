import { Select } from '../components/ui/Select';
import { cursos } from '../content/cursos';
import { textosIntranet } from '../content/intranet';

/** Filtro por curso: '' = todos. */
export function FiltroCurso({
  valor,
  alCambiar,
  conTodos = true,
}: {
  valor: string;
  alCambiar: (v: string) => void;
  conTodos?: boolean;
}) {
  const opciones = cursos.map((c) => ({ valor: c.slug, etiqueta: c.nombre }));
  return (
    <div className="w-full sm:w-64">
      <Select
        etiqueta={textosIntranet.clases.filtroCurso}
        value={valor}
        onChange={(e) => alCambiar(e.target.value)}
        opciones={conTodos ? [{ valor: '', etiqueta: textosIntranet.clases.todos }, ...opciones] : opciones}
      />
    </div>
  );
}
