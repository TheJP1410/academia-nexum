import { AdminLayout } from '../../layouts/AdminLayout';
import { rutasAdmin } from '../../rutas';
import { ZonaRutas } from '../ZonaRutas';

/** Zona /admin/*. La protección por rol (admin) se agrega en la Fase 5. */
export default function AdminZone() {
  return (
    <AdminLayout>
      <ZonaRutas rutas={rutasAdmin} />
    </AdminLayout>
  );
}
