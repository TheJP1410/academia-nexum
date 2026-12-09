import { useId, type InputHTMLAttributes, type Ref } from 'react';
import { ariaCampo, clasesControl } from './clases';
import { Field, type PropsCampo } from './Field';

type Props = PropsCampo & InputHTMLAttributes<HTMLInputElement> & { ref?: Ref<HTMLInputElement> };

/** Campo de texto. Compatible con `register()` de React Hook Form (reenvía ref). */
export function Input({ etiqueta, error, ayuda, obligatorio, id, className, required, ...resto }: Props) {
  const autoId = useId();
  const campoId = id ?? autoId;
  return (
    <Field id={campoId} etiqueta={etiqueta} error={error} ayuda={ayuda} obligatorio={obligatorio ?? required}>
      <input
        id={campoId}
        required={required}
        className={clasesControl(!!error, className)}
        {...ariaCampo(campoId, error, ayuda)}
        {...resto}
      />
    </Field>
  );
}
