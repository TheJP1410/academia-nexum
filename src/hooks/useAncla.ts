import { useEffect } from 'react';
import { useLocation } from 'react-router';

/**
 * Lleva la vista a la sección del ancla (#cursos) al entrar a la página o al cambiar el hash.
 * React Router no lo hace solo; las secciones usan scroll-mt para no quedar bajo el header.
 */
export function useAncla() {
  const { hash, key } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!el) return;
    const reducido = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView?.({ behavior: reducido ? 'auto' : 'smooth', block: 'start' });
  }, [hash, key]);
}
