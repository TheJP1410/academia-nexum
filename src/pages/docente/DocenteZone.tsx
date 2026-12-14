import { lazy, Suspense, type ComponentProps, type ReactNode } from 'react';
import { CursoFijoContext } from '../../admin/cursoFijo';
import { useAuth } from '../../auth/contexto';
import { ZonaPrivada } from '../../auth/ZonaPrivada';
import { EmptyState } from '../../components/ui/EmptyState';
import { Spinner } from '../../components/ui/Spinner';
import { textosDocente } from '../../content/docente';
import { Pagina } from '../../intranet/comunes';
import { DocenteLayout } from '../../layouts/DocenteLayout';
import { rutasDocente } from '../../rutas';
import { ZonaRutas } from '../ZonaRutas';

// Mismas pantallas que el admin, limitadas al curso del docente con CursoFijoContext.
const InicioDocentePage = lazy(() => import('./InicioDocentePage'));
const ClasesAdminPage = lazy(() => import('../admin/ClasesAdminPage'));
const MaterialAdminPage = lazy(() => import('../admin/MaterialAdminPage'));
const NotasAdminPage = lazy(() => import('../admin/NotasAdminPage'));
const AsistenciaAdminPage = lazy(() => import('../admin/AsistenciaAdminPage'));

const paginas: Record<string, ReactNode> = {
  '': <InicioDocentePage />,
  clases: <ClasesAdminPage />,
  material: <MaterialAdminPage />,
  notas: <NotasAdminPage />,
  asistencia: <AsistenciaAdminPage />,
};

function usePerfil() {
  const { sesion } = useAuth();
  return sesion.estado === 'con-perfil' ? sesion.perfil : null;
}

function LayoutDocente(props: ComponentProps<typeof DocenteLayout>) {
  return <DocenteLayout {...props} esAdmin={usePerfil()?.rol === 'admin'} />;
}

/** Sin curso asignado no hay nada que mostrar: se avisa en vez de abrir pantallas vacías. */
function ConCurso({ children }: { children: ReactNode }) {
  const curso = usePerfil()?.cursoSlug;
  if (!curso) {
    return (
      <Pagina titulo="Panel docente">
        <EmptyState
          icono="co_present"
          titulo={textosDocente.sinCurso.titulo}
          descripcion={textosDocente.sinCurso.descripcion}
        />
      </Pagina>
    );
  }
  return <CursoFijoContext.Provider value={curso}>{children}</CursoFijoContext.Provider>;
}

/** Zona /docente/* (T-47): docentes y admins que dictan un curso. Las reglas limitan cada escritura a su curso. */
export default function DocenteZone() {
  return (
    <ZonaPrivada rol={['docente', 'admin']} Layout={LayoutDocente}>
      <ConCurso>
        <ZonaRutas
          rutas={rutasDocente}
          paginas={Object.fromEntries(Object.entries(paginas).map(([k, v]) => [k, <Diferida key={k}>{v}</Diferida>]))}
        />
      </ConCurso>
    </ZonaPrivada>
  );
}

function Diferida({ children }: { children: ReactNode }) {
  return <Suspense fallback={<Spinner className="m-section-sm" />}>{children}</Suspense>;
}
