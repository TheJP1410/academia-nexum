import { LayoutTemporal } from '../../layouts/LayoutTemporal';
import { rutasPublicas } from '../../rutas';
import { ZonaRutas } from '../ZonaRutas';

export default function PublicZone() {
  return (
    <LayoutTemporal zona="Sitio público">
      <ZonaRutas rutas={rutasPublicas} />
    </LayoutTemporal>
  );
}
