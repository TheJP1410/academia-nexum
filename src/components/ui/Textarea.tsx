import { useId, type Ref, type TextareaHTMLAttributes } from 'react';
import { cn } from '../../utils/cn';
import { ariaCampo, clasesControl } from './clases';
import { Field, type PropsCampo } from './Field';

type Props = PropsCampo & TextareaHTMLAttributes<HTMLTextAreaElement> & { ref?: Ref<HTMLTextAreaElement> };

export function Textarea({ etiqueta, error, ayuda, obligatorio, id, className, required, rows = 4, ...resto }: Props) {
  const autoId = useId();
  const campoId = id ?? autoId;
  return (
    <Field id={campoId} etiqueta={etiqueta} error={error} ayuda={ayuda} obligatorio={obligatorio ?? required}>
      <textarea
        id={campoId}
        rows={rows}
        required={required}
        className={clasesControl(!!error, cn('resize-y', className))}
        {...ariaCampo(campoId, error, ayuda)}
        {...resto}
      />
    </Field>
  );
}
