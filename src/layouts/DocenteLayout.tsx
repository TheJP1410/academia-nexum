import type { ReactNode } from 'react';
import { enlacePanelAdmin, navDocente } from '../content/navegacion';
import { PanelLayout } from './PanelLayout';

interface Props {
  perfil?: ReactNode;
  alCerrarSesion?: () => void;
  /** El docente que también es admin ve el enlace al panel admin (T-47). */
  esAdmin?: boolean;
  children: ReactNode;
}

export function DocenteLayout({ perfil, alCerrarSesion, esAdmin, children }: Props) {
  return (
    <PanelLayout
      subtitulo="Panel Docente"
      tituloMenu="Menú del docente"
      enlaces={esAdmin ? [...navDocente, enlacePanelAdmin] : navDocente}
      perfil={perfil}
      alCerrarSesion={alCerrarSesion}
    >
      {children}
    </PanelLayout>
  );
}
