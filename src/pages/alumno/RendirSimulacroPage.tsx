import { useCallback, useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router';
import { Button, ButtonLink } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { EmptyState } from '../../components/ui/EmptyState';
import { Icon } from '../../components/ui/Icon';
import { Modal } from '../../components/ui/Modal';
import { textosIntranet } from '../../content/intranet';
import { Alternativas } from '../../intranet/Alternativas';
import { ConDatos } from '../../intranet/ConDatos';
import { Pagina, TextoConFormulas } from '../../intranet/comunes';
import { usePerfil } from '../../intranet/usePerfil';

import {
  borrarProgreso,
  estadoSimulacro,
  guardarProgreso,
  leerProgreso,
  segundosRestantes,
} from '../../intranet/simulacros';
import { nombreCurso } from '../../intranet/formato';
import type { Simulacro } from '../../intranet/tipos';
import { invalidar, useDatos } from '../../intranet/useDatos';
import { enviarIntento, obtenerIntento, obtenerSimulacro } from '../../services/intranet';
import { cn } from '../../utils/cn';

const t = textosIntranet.rendir;

async function cargar(id: string, uid: string) {
  const [s, intento] = await Promise.all([obtenerSimulacro(id), obtenerIntento(id, uid)]);
  return { s, intento };
}

const reloj = (seg: number) =>
  `${Math.floor(seg / 60)
    .toString()
    .padStart(2, '0')}:${(seg % 60).toString().padStart(2, '0')}`;

function Examen({ s, uid }: { s: Simulacro; uid: string }) {
  const [progreso, setProgreso] = useState(() => {
    const p = leerProgreso(s.id, uid, s.preguntas.length) ?? {
      iniciadoEn: new Date().toISOString(),
      respuestas: s.preguntas.map(() => null),
    };
    guardarProgreso(s.id, uid, p);
    return p;
  });
  const [actual, setActual] = useState(0);
  const [confirmar, setConfirmar] = useState(false);
  const [envio, setEnvio] = useState<'no' | 'enviando' | 'error' | 'ok'>('no');
  const [agotado, setAgotado] = useState(false);
  const iniciadoEn = new Date(progreso.iniciadoEn);
  const [restante, setRestante] = useState(() => segundosRestantes(s, iniciadoEn));
  const enviando = useRef(false);

  const enviar = useCallback(async () => {
    if (enviando.current) return;
    enviando.current = true;
    setEnvio('enviando');
    try {
      await enviarIntento(s.id, uid, progreso.respuestas, new Date(progreso.iniciadoEn));
      borrarProgreso(s.id, uid);
      invalidar('simulacros:');
      invalidar(`rendir:${s.id}`);
      setEnvio('ok');
    } catch {
      setEnvio('error');
    } finally {
      enviando.current = false;
      setConfirmar(false);
    }
  }, [s.id, uid, progreso]);

  // El intervalo actualiza el reloj y, al llegar a 0, envía solo una vez.
  const enviarRef = useRef(enviar);
  useEffect(() => {
    enviarRef.current = enviar;
  }, [enviar]);
  const autoEnviado = useRef(false);
  useEffect(() => {
    if (envio === 'ok') return;
    const intervalo = setInterval(() => {
      const seg = segundosRestantes(s, new Date(progreso.iniciadoEn));
      setRestante(seg);
      if (seg === 0 && !autoEnviado.current) {
        autoEnviado.current = true;
        setAgotado(true);
        void enviarRef.current();
      }
    }, 1000);
    return () => clearInterval(intervalo);
  }, [s, progreso.iniciadoEn, envio]);

  if (envio === 'ok') {
    return (
      <EmptyState
        icono="task_alt"
        etiquetaTitulo="h2"
        titulo={t.enviado}
        descripcion={agotado ? t.tiempoAgotado : textosIntranet.simulacros.esperaResultados}
        accion={<ButtonLink to="/intranet/simulacros">{t.volver}</ButtonLink>}
      />
    );
  }

  const responder = (i: number | null) => {
    const respuestas = progreso.respuestas.map((r, k) => (k === actual ? i : r));
    const nuevo = { ...progreso, respuestas };
    setProgreso(nuevo);
    guardarProgreso(s.id, uid, nuevo);
  };
  const p = s.preguntas[actual]!;
  const respondidas = progreso.respuestas.filter((r) => r !== null).length;
  const total = s.preguntas.length;

  return (
    <div className="grid gap-gutter-lg lg:grid-cols-[1fr_280px]">
      <Card>
        <p className="mb-gutter-sm font-label text-label-sm text-muted-light">
          {textosIntranet.banco.pregunta(actual + 1, total)} · {nombreCurso(p.cursoSlug)}
        </p>
        <p className="mb-gutter-md text-body-lg">
          <TextoConFormulas texto={p.enunciado} />
        </p>
        <Alternativas
          etiqueta={textosIntranet.banco.pregunta(actual + 1, total)}
          alternativas={p.alternativas}
          elegida={progreso.respuestas[actual] ?? null}
          alElegir={responder}
          deshabilitado={envio === 'enviando'}
        />
        <div className="mt-gutter-lg flex flex-wrap justify-between gap-gutter-sm">
          <Button variante="outline" icono="chevron_left" disabled={actual === 0} onClick={() => setActual(actual - 1)}>
            {t.anterior}
          </Button>
          {progreso.respuestas[actual] !== null && (
            <Button variante="ghost" icono="backspace" onClick={() => responder(null)}>
              {t.limpiar}
            </Button>
          )}
          {actual < total - 1 ? (
            <Button iconoFinal="chevron_right" onClick={() => setActual(actual + 1)}>
              {t.siguiente}
            </Button>
          ) : (
            <Button variante="gold" icono="send" onClick={() => setConfirmar(true)}>
              {t.finalizar}
            </Button>
          )}
        </div>
      </Card>

      <aside className="space-y-gutter-md">
        <Card variante="glass" className="text-center text-on-emerald-glass">
          <p className="font-label text-label-sm">{t.tiempo}</p>
          <p
            className={cn('font-mono text-display-md-mobile', restante < 300 && 'text-gold')}
            role="timer"
            aria-live={restante < 60 ? 'assertive' : 'off'}
          >
            {reloj(restante)}
          </p>
        </Card>
        <Card>
          <p className="mb-gutter-sm font-label text-label-md">{t.respondidas(respondidas, total)}</p>
          <nav aria-label={t.navegacion}>
            <ul className="grid grid-cols-5 gap-2">
              {s.preguntas.map((_, i) => (
                <li key={i}>
                  <button
                    type="button"
                    onClick={() => setActual(i)}
                    aria-current={i === actual ? 'step' : undefined}
                    aria-label={`${textosIntranet.banco.pregunta(i + 1, total)}${progreso.respuestas[i] !== null ? ', respondida' : ''}`}
                    className={cn(
                      'h-10 w-full rounded-md border font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold',
                      progreso.respuestas[i] !== null
                        ? 'border-primary bg-primary text-on-primary'
                        : 'border-outline-light',
                      i === actual && 'ring-2 ring-gold',
                    )}
                  >
                    {i + 1}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <Button
            variante="gold"
            anchoCompleto
            icono="send"
            className="mt-gutter-md"
            onClick={() => setConfirmar(true)}
          >
            {t.finalizar}
          </Button>
        </Card>
        {envio === 'error' && (
          <p
            role="alert"
            className="flex gap-2 rounded-md border border-error/60 bg-error/5 p-3 text-body-sm text-error"
          >
            <Icon nombre="error" className="text-[20px]" />
            {t.errorEnvio}
          </p>
        )}
      </aside>

      <Modal
        abierto={confirmar}
        alCerrar={() => setConfirmar(false)}
        titulo={t.confirmarTitulo}
        tamano="sm"
        acciones={
          <>
            <Button variante="ghost" onClick={() => setConfirmar(false)}>
              {t.seguir}
            </Button>
            <Button variante="gold" icono="send" cargando={envio === 'enviando'} onClick={() => void enviar()}>
              {t.enviar}
            </Button>
          </>
        }
      >
        <p>{t.confirmar(total - respondidas)}</p>
      </Modal>
    </div>
  );
}

export default function RendirSimulacroPage() {
  const { id = '' } = useParams();
  const { uid } = usePerfil();
  const consulta = useDatos(`rendir:${id}:${uid}`, () => cargar(id, uid));
  const titulo =
    consulta.estado === 'listo' && consulta.datos.s ? consulta.datos.s.titulo : textosIntranet.simulacros.titulo;

  return (
    <Pagina titulo={titulo}>
      <ConDatos consulta={consulta}>
        {({ s, intento }) => {
          if (s && intento) {
            return (
              <EmptyState
                icono="task_alt"
                titulo={t.yaEnviado}
                descripcion={t.yaEnviadoDesc}
                accion={<ButtonLink to="/intranet/simulacros">{t.volver}</ButtonLink>}
              />
            );
          }
          if (!s || estadoSimulacro(s, null) !== 'abierto') {
            return (
              <EmptyState
                icono="event_busy"
                titulo={t.noDisponible}
                descripcion={t.noDisponibleDesc}
                accion={<ButtonLink to="/intranet/simulacros">{t.volver}</ButtonLink>}
              />
            );
          }
          return <Examen s={s} uid={uid} />;
        }}
      </ConDatos>
    </Pagina>
  );
}
