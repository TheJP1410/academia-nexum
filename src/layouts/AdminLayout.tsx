import type { ReactNode } from 'react';
import { navAdmin } from '../content/navegacion';
import { PanelLayout } from './PanelLayout';

export function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <PanelLayout subtitulo="Panel Administrador" tituloMenu="Menú de administración" enlaces={navAdmin}>
      {children}
    </PanelLayout>
  );
}
