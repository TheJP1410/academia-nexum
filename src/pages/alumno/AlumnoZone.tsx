import { LayoutTemporal } from '../../layouts/LayoutTemporal';
import { rutasAlumno } from '../../rutas';
import { ZonaRutas } from '../ZonaRutas';

/** Zona /intranet/*. La protección por rol (alumno activo) se agrega en la Fase 5. */
export default function AlumnoZone() {
  return (
    <LayoutTemporal zona="Intranet del alumno">
      <ZonaRutas rutas={rutasAlumno} />
    </LayoutTemporal>
  );
}
