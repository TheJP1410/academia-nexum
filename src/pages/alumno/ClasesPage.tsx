import { useState } from 'react';
import { textosIntranet } from '../../content/intranet';
import { ConDatos } from '../../intranet/ConDatos';
import { FiltroCurso } from '../../intranet/FiltroCurso';
import { Pagina } from '../../intranet/comunes';
import { usePerfil } from '../../intranet/usePerfil';
import { ListaClases } from '../../intranet/listas';
import { useDatos } from '../../intranet/useDatos';
import { listarClases } from '../../services/intranet';

const t = textosIntranet.clases;

export default function ClasesPage() {
  const { uid } = usePerfil();
  const [curso, setCurso] = useState('');
  const consulta = useDatos('clases:todas', () => listarClases());

  return (
    <Pagina titulo={t.titulo} intro={t.intro} acciones={<FiltroCurso valor={curso} alCambiar={setCurso} />}>
      <ConDatos
        consulta={consulta}
        esVacio={(l) => l.filter((c) => !curso || c.cursoSlug === curso).length === 0}
        vacio={{ titulo: t.vacio, icono: 'videocam_off' }}
      >
        {(l) => <ListaClases clases={l.filter((c) => !curso || c.cursoSlug === curso)} uid={uid} />}
      </ConDatos>
    </Pagina>
  );
}
