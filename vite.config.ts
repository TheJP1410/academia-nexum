/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

/**
 * Precarga las fuentes que se ven al abrir la landing (título del hero, texto e íconos).
 * Así llegan antes del primer pintado y el título no salta al cambiar de fuente (Fase 8, CLS).
 */
const FUENTES_CRITICAS = [/fraunces-latin-700-normal/, /plus-jakarta-sans-latin-400-normal/, /material-symbols-nexum/];

function precargarFuentes(): Plugin {
  return {
    name: 'nexum-precargar-fuentes',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        const archivos = Object.keys(ctx.bundle ?? {}).filter(
          (f) => f.endsWith('.woff2') && FUENTES_CRITICAS.some((r) => r.test(f)),
        );
        return archivos.map((f) => ({
          tag: 'link',
          attrs: { rel: 'preload', href: `/${f}`, as: 'font', type: 'font/woff2', crossorigin: '' },
          injectTo: 'head' as const,
        }));
      },
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), precargarFuentes()],
  server: { port: 5173 },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}', 'scripts/**/*.test.mjs'],
    setupFiles: ['src/test/setup.ts'],
  },
});
