import type { ReactNode } from 'react';
import { navAlumno } from '../content/navegacion';
import { PanelLayout } from './PanelLayout';

interface Props {
  perfil?: ReactNode;
  alCerrarSesion?: () => void;
  children: ReactNode;
}

export function AlumnoLayout({ perfil, alCerrarSesion, children }: Props) {
  return (
    <PanelLayout
      subtitulo="Intranet Alumno"
      tituloMenu="Menú de la intranet"
      enlaces={navAlumno}
      perfil={perfil}
      alCerrarSesion={alCerrarSesion}
    >
      {children}
    </PanelLayout>
  );
}
