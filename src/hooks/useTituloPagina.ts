import { useEffect } from 'react';

/** Fija el <title> del documento: "Matrícula | NEXUM". */
export function useTituloPagina(titulo: string) {
  useEffect(() => {
    document.title = titulo ? `${titulo} | NEXUM` : 'NEXUM';
  }, [titulo]);
}
