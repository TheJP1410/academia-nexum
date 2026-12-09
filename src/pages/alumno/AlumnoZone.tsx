import { ZonaPrivada } from '../../auth/ZonaPrivada';
import { AlumnoLayout } from '../../layouts/AlumnoLayout';
import { rutasAlumno } from '../../rutas';
import { ZonaRutas } from '../ZonaRutas';

/** Zona /intranet/*: solo alumnos activos (Fase 5). */
export default function AlumnoZone() {
  return (
    <ZonaPrivada rol="alumno" Layout={AlumnoLayout}>
      <ZonaRutas rutas={rutasAlumno} />
    </ZonaPrivada>
  );
}
