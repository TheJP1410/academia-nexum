import { LayoutTemporal } from '../../layouts/LayoutTemporal';
import { rutasAdmin } from '../../rutas';
import { ZonaRutas } from '../ZonaRutas';

/** Zona /admin/*. La protección por rol (admin) se agrega en la Fase 5. */
export default function AdminZone() {
  return (
    <LayoutTemporal zona="Administración">
      <ZonaRutas rutas={rutasAdmin} />
    </LayoutTemporal>
  );
}
