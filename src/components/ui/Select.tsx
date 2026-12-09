import { useId, type Ref, type SelectHTMLAttributes } from 'react';
import { cn } from '../../utils/cn';
import { ariaCampo, clasesControl } from './clases';
import { Field, type PropsCampo } from './Field';
import { Icon } from './Icon';

export interface OpcionSelect {
  valor: string;
  etiqueta: string;
}

type Props = PropsCampo &
  SelectHTMLAttributes<HTMLSelectElement> & {
    opciones: OpcionSelect[];
    /** Texto de la opción vacía inicial (ej. "Selecciona una opción"). */
    marcador?: string;
    ref?: Ref<HTMLSelectElement>;
  };

export function Select({
  etiqueta,
  error,
  ayuda,
  obligatorio,
  id,
  className,
  required,
  opciones,
  marcador,
  ...resto
}: Props) {
  const autoId = useId();
  const campoId = id ?? autoId;
  return (
    <Field id={campoId} etiqueta={etiqueta} error={error} ayuda={ayuda} obligatorio={obligatorio ?? required}>
      <div className="relative">
        <select
          id={campoId}
          required={required}
          className={clasesControl(!!error, cn('appearance-none pr-11', className))}
          {...ariaCampo(campoId, error, ayuda)}
          {...resto}
        >
          {marcador !== undefined && <option value="">{marcador}</option>}
          {opciones.map((o) => (
            <option key={o.valor} value={o.valor}>
              {o.etiqueta}
            </option>
          ))}
        </select>
        <Icon
          nombre="expand_more"
          className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-muted-light"
        />
      </div>
    </Field>
  );
}
