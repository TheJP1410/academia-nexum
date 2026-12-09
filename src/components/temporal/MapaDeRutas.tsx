import { Link } from 'react-router';
import {
  rutaCompleta,
  rutasAdmin,
  rutasAlumno,
  rutasPublicas,
  ZONA_ADMIN,
  ZONA_ALUMNO,
  ZONA_PUBLICA,
  type RutaInfo,
} from '../../rutas';

const GRUPOS: { nombre: string; zona: string; rutas: RutaInfo[] }[] = [
  { nombre: 'Sitio público', zona: ZONA_PUBLICA, rutas: rutasPublicas },
  { nombre: 'Intranet del alumno', zona: ZONA_ALUMNO, rutas: rutasAlumno },
  { nombre: 'Administración', zona: ZONA_ADMIN, rutas: rutasAdmin },
];

/** Navegación temporal entre las páginas vacías (solo Fase 1; se elimina en la Fase 3). */
export function MapaDeRutas() {
  return (
    <nav aria-label="Mapa de rutas" className="mt-section-sm grid gap-gutter-lg md:grid-cols-3">
      {GRUPOS.map((g) => (
        <section key={g.nombre} className="rounded-lg border border-outline-light bg-cream-dark p-gutter-lg">
          <h2 className="font-headline text-headline-sm">{g.nombre}</h2>
          <ul className="mt-gutter-md space-y-gutter-xs text-body-sm">
            {g.rutas.map((r) => {
              const destino = rutaCompleta(g.zona, r);
              return (
                <li key={destino}>
                  <Link className="text-primary underline-offset-2 hover:underline" to={destino}>
                    {r.titulo}
                  </Link>{' '}
                  <span className="font-mono text-mono-sm text-muted-light">{destino}</span>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </nav>
  );
}
