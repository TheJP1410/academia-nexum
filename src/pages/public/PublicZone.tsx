import { lazy, Suspense, type ReactNode } from 'react';
import { Route } from 'react-router';
import { Spinner } from '../../components/ui/Spinner';
import { PublicLayout } from '../../layouts/PublicLayout';
import { rutasPublicas } from '../../rutas';
import { ZonaRutas } from '../ZonaRutas';
import LandingPage from './LandingPage';
import SilaboPage from './SilaboPage';
import CronogramaPage from './CronogramaPage';
import LegalPage from './LegalPage';
import { politicaPrivacidad, terminosCondiciones } from '../../content/legal';

// Los formularios (React Hook Form + Zod) se cargan solo al abrir su página.
const MatriculaPage = lazy(() => import('./MatriculaPage'));
const LibroReclamacionesPage = lazy(() => import('./LibroReclamacionesPage'));
const LoginPage = lazy(() => import('./LoginPage'));
const RecuperarContrasenaPage = lazy(() => import('./RecuperarContrasenaPage'));

function Diferida({ children }: { children: ReactNode }) {
  return <Suspense fallback={<Spinner className="m-section-sm" />}>{children}</Suspense>;
}

// Catálogo de componentes: solo existe en desarrollo (en producción esta rama se elimina del build).
const Catalogo = import.meta.env.DEV ? lazy(() => import('../dev/ComponentesPage')) : null;

export default function PublicZone() {
  return (
    <PublicLayout>
      <ZonaRutas
        rutas={rutasPublicas}
        paginas={{
          '': <LandingPage />,
          'cursos/:slug': <SilaboPage />,
          cronograma: <CronogramaPage />,
          'politica-de-privacidad': <LegalPage key="privacidad" documento={politicaPrivacidad} />,
          'terminos-y-condiciones': <LegalPage key="terminos" documento={terminosCondiciones} />,
          'libro-de-reclamaciones': (
            <Diferida>
              <LibroReclamacionesPage />
            </Diferida>
          ),
          login: (
            <Diferida>
              <LoginPage />
            </Diferida>
          ),
          'recuperar-contrasena': (
            <Diferida>
              <RecuperarContrasenaPage />
            </Diferida>
          ),
          matricula: (
            <Diferida>
              <MatriculaPage />
            </Diferida>
          ),
        }}
        extra={
          Catalogo && (
            <Route
              path="dev/componentes"
              element={
                <Diferida>
                  <Catalogo />
                </Diferida>
              }
            />
          )
        }
      />
    </PublicLayout>
  );
}
