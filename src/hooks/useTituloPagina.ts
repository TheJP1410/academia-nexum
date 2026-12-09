import { useEffect } from 'react';
import { sitio } from '../content/sitio';

function fijarMeta(atributo: 'name' | 'property', clave: string, valor: string) {
  let meta = document.head.querySelector<HTMLMetaElement>(`meta[${atributo}="${clave}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(atributo, clave);
    document.head.appendChild(meta);
  }
  meta.content = valor;
}

/**
 * SEO básico por página: <title> ("Matrícula | NEXUM"), meta description y Open Graph.
 * Sin descripción usa la del sitio.
 */
export function useTituloPagina(titulo: string, descripcion: string = sitio.descripcion) {
  useEffect(() => {
    const completo = titulo ? `${titulo} | ${sitio.nombre}` : sitio.nombre;
    document.title = completo;
    fijarMeta('name', 'description', descripcion);
    fijarMeta('property', 'og:title', completo);
    fijarMeta('property', 'og:description', descripcion);
    fijarMeta('property', 'og:url', sitio.urlBase + window.location.pathname);
  }, [titulo, descripcion]);
}
