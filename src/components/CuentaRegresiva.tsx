import { useEffect, useState } from 'react';
import { esPendiente, type Dato } from '../content/pendiente';
import { fechaLarga, tiempoRestante } from '../utils/cuentaRegresiva';
import { PendienteTag } from './ui/PendienteTag';

const UNIDADES = [
  ['dias', 'Días'],
  ['horas', 'Horas'],
  ['minutos', 'Minutos'],
  ['segundos', 'Segundos'],
] as const;

/** Cuenta regresiva al inicio del ciclo. Con la fecha pendiente muestra el marcador; con fecha pasada, ceros. */
export function CuentaRegresiva({ fecha, ciclo }: { fecha: Dato<string>; ciclo: string }) {
  const [ahora, setAhora] = useState(() => Date.now());
  const pendiente = esPendiente(fecha);
  const t = pendiente ? null : tiempoRestante(fecha, ahora);

  useEffect(() => {
    if (pendiente || t?.terminado) return;
    const id = window.setInterval(() => setAhora(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [pendiente, t?.terminado]);

  return (
    <div className="flex flex-col items-center justify-between gap-gutter-xl lg:flex-row">
      <div className="flex flex-col gap-gutter-xs text-center lg:text-left">
        <span className="font-label text-label-md tracking-wider text-emerald-deep uppercase">Cuenta regresiva</span>
        <h2 className="font-headline text-headline-md text-on-cream">
          {pendiente ? (
            <>
              El {ciclo} inicia el <PendienteTag pendiente={fecha} />
            </>
          ) : t?.terminado ? (
            `El ${ciclo} ya empezó`
          ) : (
            `El ${ciclo} inicia el ${fechaLarga(fecha)}`
          )}
        </h2>
      </div>
      <div
        role="timer"
        aria-label="Tiempo restante para el inicio del ciclo"
        className="grid w-full grid-cols-4 gap-gutter-sm sm:gap-gutter-md lg:w-auto"
      >
        {UNIDADES.map(([clave, etiqueta]) => (
          <div
            key={clave}
            className="flex min-w-0 flex-col items-center justify-center rounded-lg border border-outline-light bg-cream-dark px-4 py-4 sm:px-7"
          >
            <span className="font-mono text-mono-lg text-emerald-deep tabular-nums">
              {t ? String(t[clave]).padStart(2, '0') : '--'}
            </span>
            <span className="font-label text-label-sm text-muted-light">{etiqueta}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
