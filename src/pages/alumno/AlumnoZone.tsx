import { AlumnoLayout } from '../../layouts/AlumnoLayout';
import { rutasAlumno } from '../../rutas';
import { ZonaRutas } from '../ZonaRutas';

/** Zona /intranet/*. La protección por rol (alumno activo) se agrega en la Fase 5. */
export default function AlumnoZone() {
  return (
    <AlumnoLayout>
      <ZonaRutas rutas={rutasAlumno} />
    </AlumnoLayout>
  );
}
