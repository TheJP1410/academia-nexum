import { lazy, Suspense, type ReactNode } from 'react';
import { ScrollRestoration, Outlet, type RouteObject } from 'react-router';
import { AuthProvider } from './auth/AuthProvider';

// Lazy loading por zona (decisión T-09): cada zona es un chunk aparte.
const PublicZone = lazy(() => import('./pages/public/PublicZone'));
const AlumnoZone = lazy(() => import('./pages/alumno/AlumnoZone'));
const AdminZone = lazy(() => import('./pages/admin/AdminZone'));
const DocenteZone = lazy(() => import('./pages/docente/DocenteZone'));

function Cargando() {
  return (
    <div role="status" aria-live="polite" className="p-section-sm text-center text-body-md text-muted-light">
      Cargando…
    </div>
  );
}

function Zona({ children }: { children: ReactNode }) {
  return <Suspense fallback={<Cargando />}>{children}</Suspense>;
}

/** La sesión solo se escucha en las zonas privadas: el sitio público no carga Firebase Auth. */
function ConSesion() {
  return (
    <AuthProvider>
      <Outlet />
    </AuthProvider>
  );
}

function Raiz() {
  return (
    <>
      <ScrollRestoration />
      <Outlet />
    </>
  );
}

/** Árbol de rutas de la app. Lo usan main.tsx (navegador) y prerender.tsx (HTML de la landing al compilar). */
export const arbolRutas: RouteObject[] = [
  {
    element: <Raiz />,
    children: [
      {
        element: <ConSesion />,
        children: [
          {
            path: '/intranet/*',
            element: (
              <Zona>
                <AlumnoZone />
              </Zona>
            ),
          },
          {
            path: '/admin/*',
            element: (
              <Zona>
                <AdminZone />
              </Zona>
            ),
          },
          {
            path: '/docente/*',
            element: (
              <Zona>
                <DocenteZone />
              </Zona>
            ),
          },
        ],
      },
      // Incluye la 404 para cualquier otra ruta.
      {
        path: '/*',
        element: (
          <Zona>
            <PublicZone />
          </Zona>
        ),
      },
    ],
  },
];
