import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { Icon } from '../components/ui/Icon';
import { Logo } from '../components/ui/Logo';
import type { EnlacePanel } from '../content/navegacion';
import { cn } from '../utils/cn';
import { SaltarAlContenido } from './SaltarAlContenido';

interface Props {
  /** "Intranet Alumno" o "Panel Administrador". */
  subtitulo: string;
  /** Nombre accesible del menú lateral. */
  tituloMenu: string;
  enlaces: EnlacePanel[];
  /** Tarjeta del usuario sobre el menú (Fase 5/6). */
  perfil?: ReactNode;
  /** Acción de "Cerrar sesión" (se conecta en la Fase 5). */
  alCerrarSesion?: () => void;
  /** Contador rojo de pendientes por enlace (clave: ruta del enlace). 0 o ausente: sin contador (T-44). */
  avisos?: Partial<Record<string, number>>;
  children: ReactNode;
}

function Contador({ cantidad }: { cantidad: number }) {
  return (
    <span className="ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-error px-1.5 font-label text-label-sm text-on-error">
      {cantidad > 99 ? '99+' : cantidad}
      <span className="sr-only">{cantidad === 1 ? ' pendiente' : ' pendientes'}</span>
    </span>
  );
}

/**
 * Layout de la intranet y del admin: sidebar fijo en escritorio (≥1024 px)
 * y cajón deslizable con fondo en móvil.
 */
export function PanelLayout({ subtitulo, tituloMenu, enlaces, perfil, alCerrarSesion, avisos = {}, children }: Props) {
  const location = useLocation();
  const idSidebar = useId();
  const botonAbrir = useRef<HTMLButtonElement>(null);
  const botonCerrar = useRef<HTMLButtonElement>(null);
  // Abierto solo en la ubicación donde se abrió: al navegar se cierra solo.
  const [abiertoEn, setAbiertoEn] = useState<string | null>(null);
  const abierto = abiertoEn === location.key;
  const hayAvisos = Object.values(avisos).some((n) => (n ?? 0) > 0);

  function cerrar() {
    setAbiertoEn(null);
    botonAbrir.current?.focus();
  }

  useEffect(() => {
    if (!abierto) return;
    botonCerrar.current?.focus();
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAbiertoEn(null);
        botonAbrir.current?.focus();
      }
    };
    window.addEventListener('keydown', alTeclear);
    return () => window.removeEventListener('keydown', alTeclear);
  }, [abierto]);

  return (
    <div className="flex min-h-dvh flex-col bg-cream lg:flex-row">
      <SaltarAlContenido />

      {/* Barra superior (solo móvil) */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-outline-dark bg-emerald-deep px-4 py-3 text-on-emerald-deep lg:hidden">
        <Link to="/" aria-label="NEXUM, ir al sitio público" className="rounded-sm">
          <Logo tamano="sm" />
        </Link>
        <button
          ref={botonAbrir}
          type="button"
          onClick={() => setAbiertoEn(location.key)}
          aria-label={hayAvisos ? 'Abrir menú (hay pendientes)' : 'Abrir menú'}
          aria-expanded={abierto}
          aria-controls={idSidebar}
          className="relative inline-flex size-11 items-center justify-center rounded-sm bg-emerald-glass text-on-emerald-deep"
        >
          <Icon nombre="menu" />
          {hayAvisos && (
            <span aria-hidden="true" className="absolute top-1.5 right-1.5 size-2.5 rounded-full bg-error" />
          )}
        </button>
      </header>

      {/* Fondo oscuro del cajón (solo móvil) */}
      <div
        aria-hidden="true"
        onClick={cerrar}
        className={cn(
          'fixed inset-0 z-40 bg-emerald-deep/60 transition-opacity duration-surface-enter lg:hidden',
          abierto ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
      />

      <aside
        id={idSidebar}
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-72 shrink-0 flex-col justify-between overflow-y-auto border-r border-outline-dark bg-emerald-deep p-5 text-on-emerald-deep',
          'transition-transform duration-surface-enter ease-surface-enter',
          'lg:visible lg:sticky lg:top-0 lg:h-dvh lg:translate-x-0',
          abierto ? 'visible translate-x-0' : 'invisible -translate-x-full',
        )}
      >
        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <Link to="/" aria-label="NEXUM, ir al sitio público" className="rounded-sm">
              <Logo subtitulo={subtitulo} />
            </Link>
            <button
              ref={botonCerrar}
              type="button"
              onClick={cerrar}
              aria-label="Cerrar menú"
              className="inline-flex size-10 items-center justify-center rounded-sm text-muted-dark hover:text-on-emerald-deep lg:hidden"
            >
              <Icon nombre="close" />
            </button>
          </div>

          {perfil}

          <nav aria-label={tituloMenu} className="flex flex-col gap-1">
            {enlaces.map((e) => (
              <NavLink
                key={e.a}
                to={e.a}
                end={e.exacto}
                className={({ isActive }) =>
                  cn(
                    'flex min-h-11 items-center gap-3 rounded-md px-3.5 py-2.5 font-label text-label-md transition-colors duration-state-change',
                    isActive
                      ? 'bg-primary text-on-primary'
                      : 'text-muted-dark hover:bg-emerald-glass hover:text-on-emerald-deep',
                  )
                }
              >
                <Icon nombre={e.icono} className="text-title-md" />
                <span>{e.etiqueta}</span>
                {(avisos[e.a] ?? 0) > 0 && <Contador cantidad={avisos[e.a] ?? 0} />}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="mt-4 border-t border-outline-dark pt-4">
          {alCerrarSesion ? (
            <button
              type="button"
              onClick={alCerrarSesion}
              className="flex min-h-11 w-full items-center gap-3 rounded-md px-3.5 py-2.5 font-label text-label-md text-muted-dark transition-colors duration-state-change hover:bg-emerald-glass hover:text-on-emerald-deep"
            >
              <Icon nombre="logout" className="text-title-md" />
              Cerrar sesión
            </button>
          ) : (
            <Link
              to="/login"
              className="flex min-h-11 items-center gap-3 rounded-md px-3.5 py-2.5 font-label text-label-md text-muted-dark transition-colors duration-state-change hover:bg-emerald-glass hover:text-on-emerald-deep"
            >
              <Icon nombre="logout" className="text-title-md" />
              Cerrar sesión
            </Link>
          )}
        </div>
      </aside>

      <main id="contenido" tabIndex={-1} className="min-w-0 flex-1 bg-math-grid-light focus:outline-none">
        {children}
      </main>
    </div>
  );
}
