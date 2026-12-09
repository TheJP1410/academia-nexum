import { useState } from 'react';
import { textosIntranet } from '../../content/intranet';
import { ConDatos } from '../../intranet/ConDatos';
import { FiltroCurso } from '../../intranet/FiltroCurso';
import { Pagina } from '../../intranet/comunes';
import { ListaMateriales } from '../../intranet/listas';
import { useDatos } from '../../intranet/useDatos';
import { listarMateriales } from '../../services/intranet';

const t = textosIntranet.material;

export default function MaterialPage() {
  const [curso, setCurso] = useState('');
  const consulta = useDatos('materiales:todos', () => listarMateriales());
  const filtrar = <T extends { cursoSlug: string }>(l: T[]) => l.filter((m) => !curso || m.cursoSlug === curso);

  return (
    <Pagina titulo={t.titulo} intro={t.intro} acciones={<FiltroCurso valor={curso} alCambiar={setCurso} />}>
      <ConDatos
        consulta={consulta}
        esVacio={(l) => filtrar(l).length === 0}
        vacio={{ titulo: t.vacio, icono: 'folder_off' }}
      >
        {(l) => <ListaMateriales materiales={filtrar(l)} />}
      </ConDatos>
    </Pagina>
  );
}
