import katex from 'katex';

export type ResultadoLatex = { ok: true; html: string } | { ok: false; error: string };

/** Convierte LaTeX a HTML con KaTeX; nunca lanza excepción. */
export function renderLatex(latex: string, bloque = false): ResultadoLatex {
  try {
    const html = katex.renderToString(latex, {
      displayMode: bloque,
      throwOnError: true,
      // Sin \href, \url ni HTML arbitrario: el contenido lo escribe el admin pero se muestra a alumnos.
      trust: false,
      strict: 'ignore',
      output: 'htmlAndMathml',
    });
    return { ok: true, html };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}
