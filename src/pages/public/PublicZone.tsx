import { lazy, Suspense } from 'react';
import { Route } from 'react-router';
import { Spinner } from '../../components/ui/Spinner';
import { PublicLayout } from '../../layouts/PublicLayout';
import { rutasPublicas } from '../../rutas';
import { ZonaRutas } from '../ZonaRutas';
import LandingPage from './LandingPage';
import SilaboPage from './SilaboPage';
import CronogramaPage from './CronogramaPage';
import LegalPage from './LegalPage';
import LibroReclamacionesPage from './LibroReclamacionesPage';
import LoginPage from './LoginPage';
import MatriculaPage from './MatriculaPage';
import { politicaPrivacidad, terminosCondiciones } from '../../content/legal';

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
          'libro-de-reclamaciones': <LibroReclamacionesPage />,
          login: <LoginPage />,
          matricula: <MatriculaPage />,
        }}
        extra={
          Catalogo && (
            <Route
              path="dev/componentes"
              element={
                <Suspense fallback={<Spinner className="m-section-sm" />}>
                  <Catalogo />
                </Suspense>
              }
            />
          )
        }
      />
    </PublicLayout>
  );
}
