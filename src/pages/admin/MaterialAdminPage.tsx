import { AvisoSinCiclo } from '../../admin/comunes';
import { useCursoFijo } from '../../admin/cursoFijo';
import { opcionesCurso, useCicloActivo } from '../../admin/ganchos';
import { Crud } from '../../admin/Crud';
import { esEnlaceDrive } from '../../admin/utiles';
import { textosIntranet } from '../../content/intranet';
import { nombreCurso } from '../../intranet/formato';
import type { Material, TipoMaterial } from '../../intranet/tipos';

const tipos = textosIntranet.material.tipos;

/** Material en Google Drive (T-02: sin subida de archivos). */
export default function MaterialAdminPage() {
  const { ciclo, listo } = useCicloActivo();
  // Panel docente (T-47): solo su curso; el curso no se elige.
  const cursoFijo = useCursoFijo();
  return (
    <Crud<Omit<Material, 'id'> & { cicloId: string }>
      titulo={cursoFijo ? `Material de ${nombreCurso(cursoFijo)}` : 'Material'}
      filtro={cursoFijo ? { campo: 'cursoSlug', valor: cursoFijo } : undefined}
      intro={
        <>
          <AvisoSinCiclo ciclo={ciclo} listo={listo} />
          Pega el enlace del PDF en Google Drive (compartido con "cualquier persona con el enlace").
        </>
      }
      coleccion="materiales"
      etiquetaNuevo="Agregar material"
      campos={[
        ...(cursoFijo
          ? []
          : [
              {
                clave: 'cursoSlug',
                etiqueta: 'Curso',
                tipo: 'select' as const,
                opciones: opcionesCurso,
                obligatorio: true,
              },
            ]),
        { clave: 'semana', etiqueta: 'Semana', tipo: 'numero', obligatorio: true },
        {
          clave: 'tipo',
          etiqueta: 'Tipo',
          tipo: 'select',
          obligatorio: true,
          opciones: (Object.keys(tipos) as TipoMaterial[]).map((k) => ({ valor: k, etiqueta: tipos[k] })),
        },
        { clave: 'titulo', etiqueta: 'Título', obligatorio: true },
        { clave: 'driveUrl', etiqueta: 'Enlace de Google Drive', obligatorio: true, ancho: true },
        { clave: 'descripcion', etiqueta: 'Descripción (opcional)', ancho: true },
      ]}
      nuevo={() => ({
        cursoSlug: cursoFijo ?? '',
        semana: '1',
        tipo: 'separata',
        titulo: '',
        driveUrl: '',
        descripcion: '',
      })}
      deDocumento={(d) => ({
        cursoSlug: d.cursoSlug,
        semana: String(d.semana),
        tipo: d.tipo,
        titulo: d.titulo,
        driveUrl: d.driveUrl,
        descripcion: d.descripcion ?? '',
      })}
      aDocumento={(v, previo) => {
        if (!esEnlaceDrive(String(v.driveUrl)))
          return 'El enlace debe ser de Google Drive (https://drive.google.com/…).';
        const semana = Number(v.semana);
        if (!Number.isInteger(semana) || semana < 1 || semana > 30) return 'La semana va de 1 a 30.';
        const cicloId = previo?.cicloId ?? ciclo;
        if (!cicloId) return 'Configura primero el ciclo activo.';
        return {
          cicloId,
          cursoSlug: cursoFijo ?? v.cursoSlug,
          semana,
          tipo: v.tipo,
          titulo: String(v.titulo).trim(),
          driveUrl: String(v.driveUrl).trim(),
          ...(String(v.descripcion).trim() ? { descripcion: String(v.descripcion).trim() } : {}),
        };
      }}
      ordenar={(a, b) => a.cursoSlug.localeCompare(b.cursoSlug) || a.semana - b.semana}
      columnas={[
        ...(cursoFijo
          ? []
          : [{ clave: 'curso', encabezado: 'Curso', celda: (d: Material) => nombreCurso(d.cursoSlug) }]),
        { clave: 'sem', encabezado: 'Semana', numerica: true, celda: (d) => d.semana },
        { clave: 'tipo', encabezado: 'Tipo', celda: (d) => tipos[d.tipo] },
        { clave: 'titulo', encabezado: 'Título', celda: (d) => d.titulo },
        {
          clave: 'enlace',
          encabezado: 'Drive',
          celda: (d) => (
            <a className="text-primary underline" href={d.driveUrl} target="_blank" rel="noopener noreferrer">
              Abrir
            </a>
          ),
        },
      ]}
    />
  );
}
