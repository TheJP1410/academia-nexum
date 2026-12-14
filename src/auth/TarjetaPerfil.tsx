import { Icon } from '../components/ui/Icon';
import type { Perfil } from './tipos';

const ETIQUETA_ROL = { alumno: 'Alumno', admin: 'Administrador', docente: 'Docente' } as const;

/** Nombre y rol del usuario sobre el menú lateral. */
export function TarjetaPerfil({ perfil }: { perfil: Perfil }) {
  return (
    <div className="flex items-center gap-3 rounded-md bg-emerald-glass p-3">
      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary">
        <Icon
          nombre={perfil.rol === 'admin' ? 'admin_panel_settings' : perfil.rol === 'docente' ? 'co_present' : 'school'}
        />
      </span>
      <div className="min-w-0">
        <p className="truncate font-label text-label-md text-on-emerald-deep">{perfil.nombre}</p>
        <p className="text-body-sm text-muted-dark">{ETIQUETA_ROL[perfil.rol]}</p>
      </div>
    </div>
  );
}
