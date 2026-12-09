import type { CursoSlug, FilaRanking } from '../intranet/tipos';

/**
 * Corrección y ranking de simulacros (CU-09), calculados en el navegador del admin (T-35):
 * - puntaje = aciertos / preguntas × 20, a un decimal; sin descuento por error ni por pregunta en blanco.
 * - nota por curso = aciertos del curso / preguntas del curso × 20 (se guarda en `notas` con simulacroId).
 * - ranking = promedio de los puntajes de los simulacros corregidos del ciclo; empates comparten puesto.
 */
const unDecimal = (n: number) => Math.round(n * 10) / 10;

export interface Correccion {
  puntaje: number;
  aciertos: number;
  aciertosPorCurso: Partial<Record<CursoSlug, number>>;
  notasPorCurso: Partial<Record<CursoSlug, number>>;
}

export function corregir(respuestas: (number | null)[], clave: number[], cursosPreguntas: CursoSlug[]): Correccion {
  const total = clave.length;
  const aciertosPorCurso: Partial<Record<CursoSlug, number>> = {};
  const preguntasPorCurso: Partial<Record<CursoSlug, number>> = {};
  let aciertos = 0;
  clave.forEach((r, i) => {
    const c = cursosPreguntas[i]!;
    preguntasPorCurso[c] = (preguntasPorCurso[c] ?? 0) + 1;
    aciertosPorCurso[c] = aciertosPorCurso[c] ?? 0;
    if (respuestas[i] !== null && respuestas[i] === r) {
      aciertos++;
      aciertosPorCurso[c]! += 1;
    }
  });
  const notasPorCurso = Object.fromEntries(
    Object.entries(preguntasPorCurso).map(([c, n]) => [
      c,
      unDecimal(((aciertosPorCurso[c as CursoSlug] ?? 0) / n) * 20),
    ]),
  ) as Partial<Record<CursoSlug, number>>;
  return { puntaje: total ? unDecimal((aciertos / total) * 20) : 0, aciertos, aciertosPorCurso, notasPorCurso };
}

/** Puestos con empate: 1, 2, 2, 4 (orden de mayor a menor). */
export function asignarPuestos<T extends { valor: number }>(filas: T[]): (T & { puesto: number })[] {
  const orden = [...filas].sort((a, b) => b.valor - a.valor);
  const res: (T & { puesto: number })[] = [];
  orden.forEach((f, i) => {
    const previo = res[i - 1];
    res.push({ ...f, puesto: previo && previo.valor === f.valor ? previo.puesto : i + 1 });
  });
  return res;
}

export function calcularRanking(
  intentos: { alumnoId: string; puntaje?: number; corregido: boolean }[],
  nombres: Map<string, string>,
): FilaRanking[] {
  const porAlumno = new Map<string, number[]>();
  for (const i of intentos) {
    if (!i.corregido || typeof i.puntaje !== 'number' || !nombres.has(i.alumnoId)) continue;
    porAlumno.set(i.alumnoId, [...(porAlumno.get(i.alumnoId) ?? []), i.puntaje]);
  }
  const filas = [...porAlumno].map(([alumnoId, p]) => ({
    alumnoId,
    nombreCorto: nombres.get(alumnoId)!,
    valor: unDecimal(p.reduce((a, b) => a + b, 0) / p.length),
  }));
  return asignarPuestos(filas).map(({ alumnoId, nombreCorto, valor, puesto }) => ({
    alumnoId,
    nombreCorto,
    promedio: valor,
    puesto,
  }));
}
