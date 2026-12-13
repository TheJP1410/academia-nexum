import { useEffect, useId, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router';
import { accesoSegunSesion, useSesionRecordada } from '../auth/sesionRecordada';
import { ButtonLink } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { Logo } from '../components/ui/Logo';
import { contacto } from '../content/sitio';
import { footerDescripcion, footerEnlaces, footerLegal, navPublica } from '../content/navegacion';
import { cn } from '../utils/cn';
import { SaltarAlContenido } from './SaltarAlContenido';

const claseEnlaceNav =
  'font-label text-label-md text-muted-dark whitespace-nowrap transition-colors duration-state-change hover:text-gold';

function Header() {
  const location = useLocation();
  const idMenu = useId();
  // El menú queda abierto solo en la ubicación donde se abrió: al navegar se cierra solo.
  const [abiertoEn, setAbiertoEn] = useState<string | null>(null);
  const abierto = abiertoEn === location.key;
  const acceso = accesoSegunSesion(useSesionRecordada());

  useEffect(() => {
    if (!abierto) return;
    const alTeclear = (e: KeyboardEvent) => e.key === 'Escape' && setAbiertoEn(null);
    window.addEventListener('keydown', alTeclear);
    return () => window.removeEventListener('keydown', alTeclear);
  }, [abierto]);

  return (
    <header className="sticky top-0 z-50 print:hidden border-b border-outline-dark bg-emerald-deep/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-contenido items-center justify-between gap-gutter-md px-page-margin lg:px-10">
        <Link to="/" aria-label="NEXUM, ir al inicio" className="shrink-0 rounded-sm">
          <Logo />
        </Link>

        <nav aria-label="Navegación principal" className="hidden items-center gap-5 xl:flex">
          {navPublica.map((e) => (
            <Link key={e.a} to={e.a} className={claseEnlaceNav}>
              {e.etiqueta}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <div className="hidden items-center gap-gutter-sm md:flex">
            <ButtonLink to={acceso.a} variante="secondary" tamano="sm">
              {acceso.etiqueta}
            </ButtonLink>
            <ButtonLink to="/matricula" tamano="sm">
              Matricúlate
            </ButtonLink>
          </div>
          <button
            type="button"
            aria-label={abierto ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            aria-expanded={abierto}
            aria-controls={idMenu}
            onClick={() => setAbiertoEn(abierto ? null : location.key)}
            className="inline-flex size-11 items-center justify-center rounded-full border border-outline-dark bg-emerald-glass text-on-emerald-glass transition-colors duration-state-change hover:border-gold xl:hidden"
          >
            <Icon nombre={abierto ? 'close' : 'menu'} className="text-[22px]" />
          </button>
        </div>
      </div>

      <div
        id={idMenu}
        hidden={!abierto}
        className="border-t border-outline-dark bg-emerald-deep px-page-margin py-5 xl:hidden"
      >
        <nav aria-label="Navegación móvil" className="mx-auto flex max-w-contenido flex-col gap-gutter-md">
          {navPublica.map((e) => (
            <Link key={e.a} to={e.a} className="font-label text-label-lg text-muted-dark hover:text-gold">
              {e.etiqueta}
            </Link>
          ))}
          <div className="flex flex-wrap gap-gutter-sm border-t border-outline-dark pt-3 md:hidden">
            <ButtonLink to={acceso.a} variante="secondary" className="flex-1">
              {acceso.etiqueta}
            </ButtonLink>
            <ButtonLink to="/matricula" className="flex-1">
              Matricúlate
            </ButtonLink>
          </div>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  const anio = new Date().getFullYear();
  return (
    <footer className="border-t border-outline-dark print:hidden bg-emerald-deep py-section-sm text-on-emerald-deep">
      <div className="mx-auto flex max-w-contenido flex-col gap-gutter-xl px-page-margin lg:px-10">
        <div className="grid grid-cols-1 items-start gap-gutter-lg md:grid-cols-12">
          <div className="flex flex-col gap-gutter-sm md:col-span-5">
            <Link to="/" aria-label="NEXUM, ir al inicio" className="self-start rounded-sm">
              <Logo tamano="sm" />
            </Link>
            <p className="max-w-sm text-body-sm text-muted-dark">{footerDescripcion}</p>
            <a
              href={contacto.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 self-start text-body-sm text-muted-dark hover:text-gold"
            >
              <Icon nombre="photo_camera" className="text-[20px] text-gold" />
              Síguenos en Instagram: {contacto.instagram.usuario}
              <span className="sr-only"> (se abre en otra pestaña)</span>
            </a>
          </div>
          <div className="flex flex-col gap-gutter-sm md:col-span-3">
            <h2 className="font-label text-label-md tracking-wider text-gold uppercase">Enlaces rápidos</h2>
            <ul className="flex flex-col gap-gutter-xs text-body-sm text-muted-dark">
              {footerEnlaces.map((e) => (
                <li key={e.a}>
                  <Link to={e.a} className="hover:text-gold">
                    {e.etiqueta}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-gutter-sm md:col-span-4">
            <h2 className="font-label text-label-md tracking-wider text-gold uppercase">Legal y respaldo</h2>
            <ul className="flex flex-col gap-gutter-sm text-body-sm text-muted-dark">
              <li>
                <Link
                  to="/libro-de-reclamaciones"
                  className="inline-flex items-center gap-gutter-sm rounded-lg border border-gold/60 bg-emerald-glass px-4 py-2 text-on-emerald-glass transition-colors duration-state-change hover:border-gold"
                >
                  <Icon nombre="menu_book" className="text-[20px] text-gold" />
                  Libro de Reclamaciones
                </Link>
              </li>
              {footerLegal.map((e) => (
                <li key={e.a}>
                  <Link to={e.a} className="hover:text-gold">
                    {e.etiqueta}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {/* El año del HTML prerenderizado (PD-22) puede ser el de la compilación: se acepta la diferencia. */}
        <div className="border-t border-outline-dark pt-6 text-body-sm text-muted-dark" suppressHydrationWarning>
          © {anio} NEXUM. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}

export function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className={cn('flex min-h-dvh flex-col bg-cream')}>
      <SaltarAlContenido />
      <Header />
      <main id="contenido" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <Footer />
    </div>
  );
}
