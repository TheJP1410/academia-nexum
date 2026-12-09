import { lazy, Suspense, type ReactNode } from 'react';
import { ZonaPrivada } from '../../auth/ZonaPrivada';
import { Spinner } from '../../components/ui/Spinner';
import { AlumnoLayout } from '../../layouts/AlumnoLayout';
import { rutasAlumno } from '../../rutas';
import { ZonaRutas } from '../ZonaRutas';

const InicioPage = lazy(() => import('./InicioPage'));
const CursosPage = lazy(() => import('./CursosPage'));
const CursoDetallePage = lazy(() => import('./CursoDetallePage'));
const ClasesPage = lazy(() => import('./ClasesPage'));
const MaterialPage = lazy(() => import('./MaterialPage'));
const BancoPage = lazy(() => import('./BancoPage'));
const SimulacrosPage = lazy(() => import('./SimulacrosPage'));
const RendirSimulacroPage = lazy(() => import('./RendirSimulacroPage'));
const ResultadosSimulacroPage = lazy(() => import('./ResultadosSimulacroPage'));
const NotasPage = lazy(() => import('./NotasPage'));
const AsistenciaPage = lazy(() => import('./AsistenciaPage'));
const RankingPage = lazy(() => import('./RankingPage'));
const PagosPage = lazy(() => import('./PagosPage'));
const ComunicadosPage = lazy(() => import('./ComunicadosPage'));
const PerfilPage = lazy(() => import('./PerfilPage'));

function Diferida({ children }: { children: ReactNode }) {
  return <Suspense fallback={<Spinner className="m-section-sm" />}>{children}</Suspense>;
}

const paginas: Record<string, ReactNode> = {
  '': <InicioPage />,
  cursos: <CursosPage />,
  'cursos/:slug': <CursoDetallePage />,
  clases: <ClasesPage />,
  material: <MaterialPage />,
  'banco-de-preguntas': <BancoPage />,
  simulacros: <SimulacrosPage />,
  'simulacros/:id': <RendirSimulacroPage />,
  'simulacros/:id/resultados': <ResultadosSimulacroPage />,
  notas: <NotasPage />,
  asistencia: <AsistenciaPage />,
  ranking: <RankingPage />,
  pagos: <PagosPage />,
  comunicados: <ComunicadosPage />,
  perfil: <PerfilPage />,
};

/** Zona /intranet/*: solo alumnos activos (Fase 5); pantallas de la Fase 6. */
export default function AlumnoZone() {
  return (
    <ZonaPrivada rol="alumno" Layout={AlumnoLayout}>
      <ZonaRutas
        rutas={rutasAlumno}
        paginas={Object.fromEntries(Object.entries(paginas).map(([k, v]) => [k, <Diferida key={k}>{v}</Diferida>]))}
      />
    </ZonaPrivada>
  );
}
