import { Link } from 'react-router';
import { contar } from '../../admin/datos';
import { StatCard } from '../../components/ui/StatCard';
import { ConDatos } from '../../intranet/ConDatos';
import { Pagina } from '../../intranet/comunes';
import { useDatos } from '../../intranet/useDatos';

/** Dashboard: conteos agregados (1 lectura por cada 1000 documentos). */
async function cargar() {
  const [pendientes, activos, reclamos, mensajes, vencidos, pagosPend] = await Promise.all([
    contar('solicitudesMatricula', 'estado', 'pendiente'),
    contar('alumnos', 'estado', 'activo'),
    contar('reclamaciones', 'estado', 'pendiente'),
    contar('mensajesContacto', 'atendido', false),
    contar('pagos', 'estado', 'vencido'),
    contar('pagos', 'estado', 'pendiente'),
  ]);
  return { pendientes, activos, reclamos, mensajes, vencidos, pagosPend };
}

export default function InicioAdminPage() {
  const consulta = useDatos('admin:dashboard', cargar);
  return (
    <Pagina titulo="Panel de administración" intro="Lo que requiere tu atención hoy.">
      <ConDatos consulta={consulta}>
        {(d) => (
          <ul className="grid gap-gutter-md sm:grid-cols-2 xl:grid-cols-3">
            {[
              { etiqueta: 'Matrículas por revisar', valor: d.pendientes, icono: 'how_to_reg', ruta: 'matriculas' },
              { etiqueta: 'Alumnos activos', valor: d.activos, icono: 'groups', ruta: 'alumnos' },
              { etiqueta: 'Reclamaciones pendientes', valor: d.reclamos, icono: 'menu_book', ruta: 'reclamaciones' },
              { etiqueta: 'Mensajes sin atender', valor: d.mensajes, icono: 'mail', ruta: 'mensajes' },
              {
                etiqueta: 'Cuotas pendientes',
                valor: d.pagosPend,
                icono: 'payments',
                ruta: 'pagos',
                nota: 'Incluye las que ya vencieron',
              },
            ].map((k) => (
              <li key={k.ruta + k.etiqueta}>
                <Link
                  to={`/admin/${k.ruta}`}
                  className="block rounded-lg focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <StatCard etiqueta={k.etiqueta} valor={String(k.valor)} icono={k.icono} nota={k.nota} />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </ConDatos>
    </Pagina>
  );
}
