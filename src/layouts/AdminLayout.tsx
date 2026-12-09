import type { ReactNode } from 'react';
import { navAdmin } from '../content/navegacion';
import { PanelLayout } from './PanelLayout';

interface Props {
  perfil?: ReactNode;
  alCerrarSesion?: () => void;
  children: ReactNode;
}

export function AdminLayout({ perfil, alCerrarSesion, children }: Props) {
  return (
    <PanelLayout
      subtitulo="Panel Administrador"
      tituloMenu="Menú de administración"
      enlaces={navAdmin}
      perfil={perfil}
      alCerrarSesion={alCerrarSesion}
    >
      {children}
    </PanelLayout>
  );
}
