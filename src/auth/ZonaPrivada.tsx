import type { ReactNode } from 'react';
import { useAuth } from './contexto';
import { RutaProtegida } from './RutaProtegida';
import { TarjetaPerfil } from './TarjetaPerfil';
import type { Rol } from './tipos';
import { useSalir } from './useSalir';

interface PropsLayout {
  perfil?: ReactNode;
  alCerrarSesion?: () => void;
  children: ReactNode;
}

/** Zona protegida por rol, con la tarjeta del usuario y "Cerrar sesión" en el layout. */
export function ZonaPrivada({
  rol,
  Layout,
  children,
}: {
  rol: Rol | Rol[];
  Layout: (p: PropsLayout) => ReactNode;
  children: ReactNode;
}) {
  return (
    <RutaProtegida rol={rol}>
      <ConLayout Layout={Layout}>{children}</ConLayout>
    </RutaProtegida>
  );
}

function ConLayout({ Layout, children }: { Layout: (p: PropsLayout) => ReactNode; children: ReactNode }) {
  const { sesion } = useAuth();
  const salir = useSalir();
  const perfil = sesion.estado === 'con-perfil' ? <TarjetaPerfil perfil={sesion.perfil} /> : undefined;
  return (
    <Layout perfil={perfil} alCerrarSesion={() => void salir()}>
      {children}
    </Layout>
  );
}
