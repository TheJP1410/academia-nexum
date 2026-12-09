import { useCallback, useMemo, useRef, useState, type ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { Icon } from './Icon';
import { ToastContext, type TipoToast } from './toast-context';

interface Aviso {
  id: number;
  mensaje: string;
  tipo: TipoToast;
}

const ESTILOS: Record<TipoToast, { clases: string; icono: string }> = {
  exito: { clases: 'bg-emerald-deep text-on-emerald-deep border-emerald-bright', icono: 'check_circle' },
  error: { clases: 'bg-error text-on-error border-error', icono: 'error' },
  info: { clases: 'bg-cream text-on-cream border-outline-light', icono: 'info' },
};

const DURACION_MS = 5000;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [avisos, setAvisos] = useState<Aviso[]>([]);
  const siguiente = useRef(1);

  const cerrar = useCallback((id: number) => setAvisos((prev) => prev.filter((a) => a.id !== id)), []);

  const mostrar = useCallback(
    (mensaje: string, tipo: TipoToast = 'info') => {
      const id = siguiente.current++;
      setAvisos((prev) => [...prev.slice(-2), { id, mensaje, tipo }]);
      window.setTimeout(() => cerrar(id), DURACION_MS);
    },
    [cerrar],
  );

  const api = useMemo(() => ({ mostrar }), [mostrar]);

  return (
    <ToastContext value={api}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-4 bottom-4 z-[60] flex flex-col items-center gap-gutter-sm sm:inset-x-auto sm:right-6 sm:items-end"
      >
        {avisos.map((a) => (
          <div
            key={a.id}
            role={a.tipo === 'error' ? 'alert' : 'status'}
            className={cn(
              'pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-lg border p-4 shadow-lg',
              ESTILOS[a.tipo].clases,
            )}
          >
            <Icon nombre={ESTILOS[a.tipo].icono} />
            <p className="flex-1 text-body-sm">{a.mensaje}</p>
            <button
              type="button"
              onClick={() => cerrar(a.id)}
              aria-label="Cerrar aviso"
              className="-m-1 rounded-full p-1 opacity-80 hover:opacity-100"
            >
              <Icon nombre="close" className="text-[18px]" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext>
  );
}
