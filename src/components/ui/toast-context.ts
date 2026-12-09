import { createContext, useContext } from 'react';

export type TipoToast = 'exito' | 'error' | 'info';

export interface ToastApi {
  mostrar: (mensaje: string, tipo?: TipoToast) => void;
}

export const ToastContext = createContext<ToastApi | null>(null);

/** Muestra avisos breves: const { mostrar } = useToast(); mostrar('Guardado', 'exito'). */
export function useToast(): ToastApi {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast debe usarse dentro de <ToastProvider>.');
  return ctx;
}
