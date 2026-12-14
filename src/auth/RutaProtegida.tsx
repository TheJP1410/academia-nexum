import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { Spinner } from '../components/ui/Spinner';
import { mensajesAcceso } from '../content/acceso';
import { useAuth } from './contexto';
import { inicioSegunRol } from './destino';
import type { Rol } from './tipos';

/**
 * Protección de una zona por rol. Es solo experiencia de usuario: la barrera real son
 * las reglas de Firestore (docs/04_reglas_de_seguridad.md).
 */
export function RutaProtegida({ rol, children }: { rol: Rol | Rol[]; children: ReactNode }) {
  const { sesion, cerrarSesion } = useAuth();
  const { pathname, search } = useLocation();

  if (sesion.estado === 'cargando') {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-cream">
        <Spinner tamano="lg" etiqueta="Verificando tu sesión…" />
      </div>
    );
  }

  if (sesion.estado === 'anonimo') {
    if (sesion.porSalida) return <Navigate to="/login" replace state={{ sesionCerrada: true }} />;
    const redirigir = encodeURIComponent(pathname + search);
    return <Navigate to={`/login?redirigir=${redirigir}`} replace />;
  }

  const salir = (
    <Button variante="outline" icono="logout" onClick={() => void cerrarSesion()}>
      Cerrar sesión
    </Button>
  );

  if (sesion.estado === 'error') {
    return (
      <Aviso>
        <EmptyState
          etiquetaTitulo="h1"
          error
          icono="wifi_off"
          titulo="No se pudo cargar tu cuenta"
          descripcion={mensajesAcceso.sinConexion}
          accion={
            <div className="flex flex-wrap justify-center gap-gutter-sm">
              <Button icono="refresh" onClick={() => window.location.reload()}>
                Reintentar
              </Button>
              {salir}
            </div>
          }
        />
      </Aviso>
    );
  }

  if (sesion.estado === 'sin-perfil' || !sesion.perfil.activo) {
    const sinPerfil = sesion.estado === 'sin-perfil';
    return (
      <Aviso>
        <EmptyState
          etiquetaTitulo="h1"
          icono="lock"
          titulo={sinPerfil ? 'Cuenta sin acceso' : 'Acceso suspendido'}
          descripcion={sinPerfil ? mensajesAcceso.sinAcceso : mensajesAcceso.inactivo}
          accion={salir}
        />
      </Aviso>
    );
  }

  const permitidos = Array.isArray(rol) ? rol : [rol];
  if (!permitidos.includes(sesion.perfil.rol)) return <Navigate to={inicioSegunRol(sesion.perfil.rol)} replace />;

  return children;
}

function Aviso({ children }: { children: ReactNode }) {
  return (
    <main id="contenido" className="flex min-h-dvh items-center justify-center bg-cream p-page-margin">
      <div className="w-full max-w-lg">{children}</div>
    </main>
  );
}
