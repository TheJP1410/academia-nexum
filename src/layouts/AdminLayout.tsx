import type { ReactNode } from 'react';
import { navAdmin } from '../content/navegacion';
import { PanelLayout } from './PanelLayout';

interface Props {
  perfil?: ReactNode;
  alCerrarSesion?: () => void;
  avisos?: Partial<Record<string, number>>;
  children: ReactNode;
}

export function AdminLayout({ perfil, alCerrarSesion, avisos, children }: Props) {
  return (
    <PanelLayout
      subtitulo="Panel Administrador"
      tituloMenu="Menú de administración"
      enlaces={navAdmin}
      perfil={perfil}
      alCerrarSesion={alCerrarSesion}
      avisos={avisos}
    >
      {children}
    </PanelLayout>
  );
}
