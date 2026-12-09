import type { ReactNode } from 'react';
import { Link } from 'react-router';

/**
 * Layout mínimo de la Fase 1. En la Fase 2 se reemplaza por
 * PublicLayout (header + footer), AlumnoLayout y AdminLayout (sidebar).
 */
export function LayoutTemporal({ zona, children }: { zona: string; children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="bg-emerald-deep text-on-emerald-deep">
        <div className="mx-auto flex max-w-contenido items-center justify-between px-page-margin py-gutter-md md:px-10">
          <Link to="/" className="font-display text-headline-sm tracking-wide">
            NEXUM
          </Link>
          <span className="font-label text-label-md text-muted-dark">{zona}</span>
        </div>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}
