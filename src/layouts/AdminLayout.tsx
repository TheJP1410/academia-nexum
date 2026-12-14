import type { ReactNode } from 'react';
import { enlacePanelDocente, navAdmin } from '../content/navegacion';
import { PanelLayout } from './PanelLayout';

interface Props {
  perfil?: ReactNode;
  alCerrarSesion?: () => void;
  avisos?: Partial<Record<string, number>>;
  /** El admin que también dicta un curso ve el enlace a su panel docente (T-47). */
  esDocente?: boolean;
  children: ReactNode;
}

export function AdminLayout({ perfil, alCerrarSesion, avisos, esDocente, children }: Props) {
  return (
    <PanelLayout
      subtitulo="Panel Administrador"
      tituloMenu="Menú de administración"
      enlaces={esDocente ? [...navAdmin, enlacePanelDocente] : navAdmin}
      perfil={perfil}
      alCerrarSesion={alCerrarSesion}
      avisos={avisos}
    >
      {children}
    </PanelLayout>
  );
}
