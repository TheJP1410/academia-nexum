---
name: "NEXUM Academia Virtual"
description: "Sistema de diseño académico-editorial en esmeralda profundo, crema cálido y dorado suave para la academia virtual de matemáticas NEXUM en Perú."
---

## Overview

NEXUM es una academia virtual preuniversitaria de matemáticas en Perú enfocada en construir una base sólida desde cero para estudiantes de secundaria y egresados. El sistema transmite excelencia académica, rigor geométrico, confianza y frescura juvenil mediante el contraste rítmico entre secciones oscuras en verde esmeralda profundo y secciones claras en crema editorial, acentuadas por líneas y nodos dorados que evocan conexión ("nexo") y precisión matemática.

## Colors

La paleta combina la profundidad académica del esmeralda oscuro con la calidez legible del papel crema y detalles en dorado suave. Sobre fondos oscuros se emplean superficies translúcidas con efecto glassmorphism y bordes dorados finos; sobre fondos crema se utilizan tarjetas en crema oscuro con tipografía casi negra para máxima legibilidad.

```yaml
colors:
  emerald-deep: "#0B3D2E"
  on-emerald-deep: "#F6F0E1"
  emerald-glass: "#124B39"
  on-emerald-glass: "#F6F0E1"
  primary: "#10734F"
  on-primary: "#FFFFFF"
  emerald-bright: "#2BB673"
  on-emerald-bright: "#002113"
  cream: "#F6F0E1"
  on-cream: "#1A1A1A"
  cream-dark: "#E9DFC7"
  on-cream-dark: "#1A1A1A"
  gold: "#C9A45C"
  on-gold: "#1A1A1A"
  muted-light: "#49473C"
  muted-dark: "#BCEDD7"
  outline-light: "#D5C9AD"
  outline-dark: "#215946"
  white: "#FFFFFF"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
```

## Typography

La jerarquía tipográfica combina la autoridad editorial de **Fraunces** en titulares y cifras destacadas con la claridad moderna de **Plus Jakarta Sans** en cuerpo de texto, navegación y botones, complementadas por **JetBrains Mono** para contadores numéricos y notación técnica.

```yaml
typography:
  display-lg:
    fontFamily: "Fraunces"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 64px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Fraunces"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.25px
  display-md:
    fontFamily: "Fraunces"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 52px
    letterSpacing: -0.4px
  display-md-mobile:
    fontFamily: "Fraunces"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.2px
  headline-lg:
    fontFamily: "Fraunces"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Fraunces"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.15px
  headline-md:
    fontFamily: "Fraunces"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.1px
  headline-sm:
    fontFamily: "Fraunces"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.3px
  mono-lg:
    fontFamily: "JetBrains Mono"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.5px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.2px
```

## Layout & Spacing

El sitio emplea una retícula fluida centrada con ancho máximo de `1240px` en escritorio y márgenes laterales generosos (`24px` en móvil, `40px` en escritorio). La escala espacial se basa en múltiplos de `4px` y `8px` para mantener alineación estricta entre secciones oscuras y claras.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 80px
  page-margin: 24px
```

## Elevation & Depth

Sobre fondos esmeralda profundo (`#0B3D2E`), las tarjetas aplican un sutil efecto glassmorphism (`backdrop-blur-md`, fondo translúcido `bg-emerald-glass/70` y borde fino en dorado o esmeralda claro). Sobre fondos crema (`#F6F0E1`), la jerarquía se logra mediante contraste tonal con `cream-dark` (`#E9DFC7`), bordes sutiles `outline-light` y sombras suaves difusas tintadas en verde oscuro.

## Shapes

Todos los contenedores principales, tarjetas de cursos, formularios y botones mantienen esquinas redondeadas generosas de `16px` (`lg`), reforzando un carácter moderno y accesible sin perder rigor geométrico. Las insignias y botones tipo píldora usan `full`.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Las transiciones son ágiles y limpias: los estados hover en botones, enlaces y tarjetas responden en `150ms` con cambios sutiles de color o elevación vertical (`-translate-y-0.5`), y los acordeones o menús móviles se despliegan en `250ms` con desaceleración suave.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

Todo el contenido de la interfaz se redacta en español peruano claro, cercano y motivador, con rigor académico pero sin frialdad. Se usa el tuteo natural hacia el estudiante ("Construye tu base", "Matricúlate ahora"), mayúsculas solo al inicio de oración y títulos (sentence case), y llamadas a la acción orientadas a resultados concretos ("Ver sílabo", "Matricúlate", "Enviar consulta").

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
