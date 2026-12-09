import type { ReactNode } from 'react';
import { navAlumno } from '../content/navegacion';
import { PanelLayout } from './PanelLayout';

export function AlumnoLayout({ children }: { children: ReactNode }) {
  return (
    <PanelLayout subtitulo="Intranet Alumno" tituloMenu="Menú de la intranet" enlaces={navAlumno}>
      {children}
    </PanelLayout>
  );
}
