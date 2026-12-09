import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router';
import { clasesBoton, type TamanoBoton, type VarianteBoton } from './clases';
import { Icon } from './Icon';
import { Spinner } from './Spinner';

interface Comunes {
  variante?: VarianteBoton;
  tamano?: TamanoBoton;
  icono?: string;
  iconoFinal?: string;
  anchoCompleto?: boolean;
  children?: ReactNode;
}

function Contenido({ icono, iconoFinal, children, cargando }: Comunes & { cargando?: boolean }) {
  return (
    <>
      {cargando ? <Spinner tamano="sm" etiqueta="" /> : icono && <Icon nombre={icono} className="text-[20px]" />}
      {children}
      {iconoFinal && <Icon nombre={iconoFinal} className="text-[20px]" />}
    </>
  );
}

type ButtonProps = Comunes & ButtonHTMLAttributes<HTMLButtonElement> & { cargando?: boolean };

export function Button({
  variante,
  tamano,
  icono,
  iconoFinal,
  anchoCompleto,
  cargando,
  className,
  children,
  type = 'button',
  disabled,
  ...resto
}: ButtonProps) {
  return (
    <button
      type={type}
      className={clasesBoton({ variante, tamano, anchoCompleto, className })}
      disabled={disabled || cargando}
      aria-busy={cargando || undefined}
      {...resto}
    >
      <Contenido icono={icono} iconoFinal={iconoFinal} cargando={cargando}>
        {children}
      </Contenido>
    </button>
  );
}

type ButtonLinkProps = Comunes & LinkProps;

/** Enlace con apariencia de botón (navegación interna con React Router). */
export function ButtonLink({
  variante,
  tamano,
  icono,
  iconoFinal,
  anchoCompleto,
  className,
  children,
  ...resto
}: ButtonLinkProps) {
  return (
    <Link className={clasesBoton({ variante, tamano, anchoCompleto, className })} {...resto}>
      <Contenido icono={icono} iconoFinal={iconoFinal}>
        {children}
      </Contenido>
    </Link>
  );
}
