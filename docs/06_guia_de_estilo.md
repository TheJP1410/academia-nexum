# 06 · Guía de estilo

Fuente: `docs/prototipo/stitch_sitio_web_academia_nexum/nexum_sistema_de_dise_o.md` y el `tailwind.config` embebido en los `code.html` (idéntico en las 22 pantallas). Los tokens se copian **tal cual** a `tailwind.config.ts`.

> El sistema de diseño menciona una carpeta `components/*.html`, pero **no viene en el zip**. Los componentes se reconstruyen a partir de las pantallas.

## 1. Colores

| Token | Hex | Uso |
|---|---|---|
| `emerald-deep` | `#0B3D2E` | Fondos oscuros, header, footer, sidebar |
| `on-emerald-deep` | `#F6F0E1` | Texto sobre `emerald-deep` |
| `emerald-glass` | `#124B39` | Tarjetas sobre fondo oscuro (usar `/70` + `backdrop-blur-md`) |
| `on-emerald-glass` | `#F6F0E1` | Texto sobre `emerald-glass` |
| `primary` | `#0E6B49` | Botones primarios, enlaces sobre crema y crema oscuro (antes `#10734F`; se oscureció en la Fase 8 por contraste, T-38) |
| `on-primary` | `#FFFFFF` | Texto en botón primario |
| `emerald-bright` | `#2BB673` | Hover, acentos, estados "ok" sobre oscuro |
| `on-emerald-bright` | `#002113` | Texto sobre `emerald-bright` |
| `cream` | `#F6F0E1` | Fondos claros |
| `on-cream` | `#1A1A1A` | Texto principal |
| `cream-dark` | `#E9DFC7` | Tarjetas sobre crema |
| `on-cream-dark` | `#1A1A1A` | Texto sobre `cream-dark` |
| `gold` | `#C9A45C` | Detalles, insignias, nodos, bordes finos |
| `on-gold` | `#1A1A1A` | Texto sobre `gold` |
| `muted-light` | `#49473C` | Texto secundario sobre claro |
| `muted-dark` | `#BCEDD7` | Texto secundario sobre oscuro |
| `outline-light` | `#D5C9AD` | Bordes sobre claro |
| `outline-dark` | `#215946` | Bordes sobre oscuro |
| `white` | `#FFFFFF` | — |
| `error` / `on-error` | `#BA1A1A` / `#FFFFFF` | Errores |

### Contraste (WCAG, calculado)

| Combinación | Ratio | Uso permitido |
|---|---|---|
| `on-cream` / `cream` | 15.3 | Todo texto |
| `muted-light` / `cream` | 8.2 | Todo texto |
| `muted-light` / `cream-dark` | 7.0 | Todo texto |
| `cream` / `emerald-deep` | 10.7 | Todo texto |
| `muted-dark` / `emerald-deep` | 9.4 | Todo texto |
| `muted-dark` / `emerald-glass` | 7.8 | Todo texto |
| `white` / `primary` | 6.5 | Todo texto |
| `primary` / `cream` | 5.7 | Todo texto (enlaces) |
| `primary` / `cream-dark` | 4.9 | Todo texto (enlaces dentro de tarjetas) |
| `error` / `cream` | 5.7 | Todo texto |
| `gold` / `emerald-deep` | 5.2 | Todo texto |
| `gold` / `emerald-glass` | **4.3** | ❌ No para texto pequeño (insignia dorada: va sobre `emerald-deep`) |
| `emerald-bright` / `emerald-deep` | 4.7 | Todo texto (justo sobre 4.5) |
| `on-gold` / `gold` | 7.4 | Insignias doradas |
| `gold` / `cream` | **2.1** | ❌ Nunca para texto. Solo bordes, íconos decorativos, nodos |
| `emerald-bright` / `cream` | **2.3** | ❌ Nunca para texto sobre crema |

## 2. Tipografía

Familias: `font-display` / `font-headline` = Fraunces · `font-title` / `font-body` / `font-label` = Plus Jakarta Sans · `font-mono` = JetBrains Mono · íconos: Material Symbols Outlined. Todas con `@fontsource` (self-host), pesos: Fraunces 600/700, Jakarta 400/500/600/700, Mono 500/700.

| Token (`text-*`) | Tamaño / interlineado | Peso | Uso |
|---|---|---|---|
| `display-lg` (`-mobile`) | 56/64 (32/40) | 700 | Título del hero |
| `display-md` (`-mobile`) | 44/52 (28/36) | 700 | Títulos de página |
| `headline-lg` (`-mobile`) | 36/44 (26/34) | 600 | Títulos de sección |
| `headline-md` | 28/36 | 600 | Subsecciones |
| `headline-sm` | 22/30 | 600 | Títulos de tarjeta |
| `title-lg` / `title-md` | 20/28 · 18/26 | 700 · 600 | Encabezados UI |
| `body-lg` / `body-md` / `body-sm` | 18/28 · 16/26 · 14/22 | 400 | Texto |
| `label-lg` / `label-md` / `label-sm` | 15/20 · 13/18 · 12/16 | 600 | Botones, etiquetas, insignias |
| `mono-lg` / `mono-sm` | 32/40 · 13/18 | 700 · 500 | Contadores, cifras, notas |

Letter-spacing de cada token según el `tailwind.config` del prototipo.

## 3. Espaciado, radios, movimiento

- Espaciado: `gutter-xs` 4 · `gutter-sm` 8 · `gutter-md` 16 · `gutter-lg` 24 · `gutter-xl` 32 · `section-sm` 48 · `section-lg` 80 · `page-margin` 24 (px).
- Contenedor: máx. `1240px`, márgenes 24 px (móvil) / 40 px (escritorio).
- Radios: `sm` 8 · `DEFAULT`/`md` 12 · `lg` 16 · `xl` 24 · `full` 9999. Tarjetas, formularios y botones: `rounded-lg`. Píldoras e insignias: `rounded-full`.
- Movimiento: `duration-state-change` 150 ms `ease-state-change` (hover: color o `-translate-y-0.5`); `surface-enter` 250 ms; `surface-exit` 150 ms. Respetar `prefers-reduced-motion`.

## 4. Estilo visual

- Secciones que alternan **oscuro** (`emerald-deep`) y **claro** (`cream`).
- Sobre oscuro: tarjetas glass (`bg-emerald-glass/70 backdrop-blur-md border border-gold/30`).
- Sobre claro: tarjetas `cream-dark` con `border-outline-light` y sombra suave tintada en verde.
- Fondos decorativos reutilizables: cuadrícula sutil, fórmulas tenues (`x² + y² = r²`, `sen²θ + cos²θ = 1`…), red de nodos dorados (motivo "nexo"). Siempre `aria-hidden="true"`.
- Íconos de curso: Álgebra `x²`, Aritmética `∑`, Geometría `△`, Trigonometría `θ`.

## 5. Componentes base (fase 2)

| Componente | Variantes / notas |
|---|---|
| `Button` | `primary`, `secondary` (borde), `ghost`, `gold`; tamaños `sm`/`md`/`lg`; con ícono; estado `loading`; foco visible `ring-2 ring-gold` |
| `Card` | `light`, `dark-glass`, `interactive` (hover elevación) |
| `Badge` | `success`, `warning`, `danger`, `neutral`, `gold`; píldora |
| `StatCard` | Ícono, etiqueta, cifra en `mono-lg`, nota secundaria |
| `Input`, `Select`, `Textarea`, `Checkbox` | Label siempre visible, mensaje de error con `aria-describedby`, `aria-invalid` |
| `Stepper` | Pasos numerados (matrícula) |
| `Accordion` | FAQ; `button` con `aria-expanded` |
| `Modal` | Foco atrapado, cierre con Esc, `role="dialog"` |
| `Table` | Responsive (scroll horizontal o tarjetas en móvil), cabecera fija opcional |
| `Tabs` | `role="tablist"`, flechas del teclado |
| `EmptyState`, `Spinner`, `Toast` | Estados de carga/vacío/error |
| `Logo` / `Emblema` | Logo oficial (T-28): π, Σ y órbita + wordmark "NEXUM" en Fraunces; `Emblema` muestra el dibujo completo. Recortes en `docs/logo/README.md` |
| `MathText` | Renderiza LaTeX con KaTeX (inline y bloque) |
| `PendienteTag` | Muestra `[Pendiente: …]` con borde dorado discontinuo y fondo rayado; imposible de confundir con un dato real |

## 6. Reglas de uso

1. No usar colores fuera de los tokens (nada de `bg-green-700` de Tailwind por defecto).
2. Texto dorado o `emerald-bright` **solo** sobre fondo oscuro.
3. Un solo botón `primary` por bloque visual.
4. Toda imagen con `alt` (decorativas: `alt=""`). Formato WebP, con `width`/`height` declarados.
5. Textos en sentence case, tuteo, español peruano.
6. Ningún componente contiene texto de contenido fijo: el contenido viene de `src/content/` o de Firestore.
7. Cifras, contadores y notas en `font-mono`.
8. Áreas táctiles de al menos 44 × 44 px en móvil.
