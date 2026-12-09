import { ZonaPrivada } from '../../auth/ZonaPrivada';
import { AdminLayout } from '../../layouts/AdminLayout';
import { rutasAdmin } from '../../rutas';
import { ZonaRutas } from '../ZonaRutas';

/** Zona /admin/*: solo administradores (Fase 5). */
export default function AdminZone() {
  return (
    <ZonaPrivada rol="admin" Layout={AdminLayout}>
      <ZonaRutas rutas={rutasAdmin} />
    </ZonaPrivada>
  );
}
