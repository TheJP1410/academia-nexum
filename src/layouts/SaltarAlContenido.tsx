/** Enlace "Saltar al contenido" para teclado y lectores de pantalla (visible solo al enfocarlo). */
export function SaltarAlContenido() {
  return (
    <a
      href="#contenido"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-lg focus:bg-gold focus:px-4 focus:py-2 focus:font-label focus:text-label-lg focus:text-on-gold"
    >
      Saltar al contenido
    </a>
  );
}
