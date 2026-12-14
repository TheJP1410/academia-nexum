import { lazy, Suspense, type ComponentProps, type ReactNode } from 'react';
import { useNoAtendidos } from '../../admin/useNoAtendidos';
import { useAuth } from '../../auth/contexto';
import { ZonaPrivada } from '../../auth/ZonaPrivada';
import { Spinner } from '../../components/ui/Spinner';
import { AdminLayout } from '../../layouts/AdminLayout';
import { rutasAdmin } from '../../rutas';
import { ZonaRutas } from '../ZonaRutas';

const InicioAdminPage = lazy(() => import('./InicioAdminPage'));
const MatriculasPage = lazy(() => import('./MatriculasPage'));
const AlumnosPage = lazy(() => import('./AlumnosPage'));
const DocentesAdminPage = lazy(() => import('./DocentesAdminPage'));
const CursosAdminPage = lazy(() => import('./CursosAdminPage'));
const CronogramaAdminPage = lazy(() => import('./CronogramaAdminPage'));
const ClasesAdminPage = lazy(() => import('./ClasesAdminPage'));
const MaterialAdminPage = lazy(() => import('./MaterialAdminPage'));
const NotasAdminPage = lazy(() => import('./NotasAdminPage'));
const AsistenciaAdminPage = lazy(() => import('./AsistenciaAdminPage'));
const BancoAdminPage = lazy(() => import('./BancoAdminPage'));
const SimulacrosAdminPage = lazy(() => import('./SimulacrosAdminPage'));
const PagosAdminPage = lazy(() => import('./PagosAdminPage'));
const ComunicadosAdminPage = lazy(() => import('./ComunicadosAdminPage'));
const NoticiasAdminPage = lazy(() => import('./NoticiasAdminPage'));
const ReclamacionesAdminPage = lazy(() => import('./ReclamacionesAdminPage'));
const MensajesAdminPage = lazy(() => import('./MensajesAdminPage'));
const ReportesPage = lazy(() => import('./ReportesPage'));
const ConfiguracionPage = lazy(() => import('./ConfiguracionPage'));

const paginas: Record<string, ReactNode> = {
  '': <InicioAdminPage />,
  matriculas: <MatriculasPage />,
  alumnos: <AlumnosPage />,
  docentes: <DocentesAdminPage />,
  cursos: <CursosAdminPage />,
  cronograma: <CronogramaAdminPage />,
  clases: <ClasesAdminPage />,
  material: <MaterialAdminPage />,
  notas: <NotasAdminPage />,
  asistencia: <AsistenciaAdminPage />,
  'banco-de-preguntas': <BancoAdminPage />,
  simulacros: <SimulacrosAdminPage />,
  pagos: <PagosAdminPage />,
  comunicados: <ComunicadosAdminPage />,
  noticias: <NoticiasAdminPage />,
  reclamaciones: <ReclamacionesAdminPage />,
  mensajes: <MensajesAdminPage />,
  reportes: <ReportesPage />,
  configuracion: <ConfiguracionPage />,
};

/** Layout del admin con el contador de mensajes de contacto sin atender (T-44). Solo se monta con rol admin. */
function AdminLayoutConAvisos(props: ComponentProps<typeof AdminLayout>) {
  const mensajes = useNoAtendidos('mensajesContacto');
  const { sesion } = useAuth();
  const esDocente = sesion.estado === 'con-perfil' && !!sesion.perfil.cursoSlug;
  return <AdminLayout {...props} avisos={{ '/admin/mensajes': mensajes }} esDocente={esDocente} />;
}

/** Zona /admin/*: solo administradores (Fase 5); pantallas de la Fase 7. */
export default function AdminZone() {
  return (
    <ZonaPrivada rol="admin" Layout={AdminLayoutConAvisos}>
      <ZonaRutas
        rutas={rutasAdmin}
        paginas={Object.fromEntries(Object.entries(paginas).map(([k, v]) => [k, <Diferida key={k}>{v}</Diferida>]))}
      />
    </ZonaPrivada>
  );
}

function Diferida({ children }: { children: ReactNode }) {
  return <Suspense fallback={<Spinner className="m-section-sm" />}>{children}</Suspense>;
}
