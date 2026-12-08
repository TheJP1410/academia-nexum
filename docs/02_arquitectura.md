# 02 · Arquitectura

## 1. Visión general

Aplicación de página única (SPA) servida desde Firebase Hosting, que habla directamente con Firebase Authentication y Cloud Firestore. **No hay backend propio ni Cloud Functions** (R5). Toda la seguridad de los datos está en `firestore.rules`.

```mermaid
flowchart LR
  subgraph Navegador
    SPA[React SPA<br/>Vite + TS + Tailwind]
    LS[(localStorage<br/>progreso de simulacro)]
  end
  subgraph Firebase["Firebase (plan Spark)"]
    H[Hosting<br/>dist/ + rewrite SPA]
    A[Authentication<br/>correo/contraseña]
    F[(Cloud Firestore<br/>+ firestore.rules)]
    AC[App Check<br/>reCAPTCHA v3]
  end
  subgraph Google["Servicios externos gratuitos"]
    D[Google Drive<br/>PDFs públicos por enlace]
    Y[YouTube<br/>videos No listados]
    LV[Clases en vivo<br/>PENDIENTE Q-01]
  end
  H -- sirve --> SPA
  SPA -- login / reset --> A
  SPA -- lecturas y escrituras --> F
  SPA -- token --> AC
  AC -. protege .-> F
  SPA -- enlaces --> D
  SPA -- iframe --> Y
  SPA -- enlace --> LV
  SPA <--> LS
```

## 2. Stack

| Capa | Tecnología | Uso |
|---|---|---|
| Build | Vite | Dev server, build, code splitting |
| UI | React + TypeScript (estricto) | Componentes y páginas |
| Rutas | React Router | Rutas públicas, intranet y admin; lazy por zona |
| Estilos | Tailwind CSS (instalado, no CDN) | Tokens de `06_guia_de_estilo.md` |
| Fuentes | `@fontsource` (Fraunces, Plus Jakarta Sans, JetBrains Mono) + Material Symbols Outlined | Self-host |
| Matemáticas | KaTeX | Enunciados y soluciones en LaTeX |
| Gráficos | Recharts | Progreso, notas, reportes |
| Formularios | React Hook Form + Zod | Validación en cliente (espejo de las reglas) |
| Datos | Firebase JS SDK modular | Auth, Firestore, App Check |
| Local | Firebase CLI + Emulator Suite | Auth, Firestore, Hosting |
| Calidad | ESLint + Prettier, Vitest, `@firebase/rules-unit-testing` | Lint, unitarios, reglas |

## 3. Estructura del repositorio

```
/
├─ CLAUDE.md
├─ docs/                         documentación (este archivo y los demás)
├─ public/                       favicon, robots.txt, sitemap.xml, imágenes WebP
├─ scripts/                      check-pendientes, seed del emulador
├─ src/
│  ├─ components/                componentes base (06_guia_de_estilo.md)
│  ├─ layouts/                   PublicLayout, AlumnoLayout, AdminLayout
│  ├─ pages/{public,alumno,admin}/
│  ├─ content/                   textos y datos editables con PENDIENTE(...)
│  ├─ lib/firebase.ts            inicialización + emuladores en dev
│  ├─ services/                  acceso a Firestore por colección
│  ├─ hooks/                     useAuth, useRole, consultas
│  ├─ types/                     tipos de 03_modelo_de_datos.md
│  ├─ utils/
│  └─ routes.tsx
├─ tests/rules/                  tests de reglas con el emulador
├─ firestore.rules  firestore.indexes.json  firebase.json  .firebaserc
└─ tailwind.config.ts
```

## 4. Contenido editable y marcadores `PENDIENTE`

- `src/content/` contiene **todos** los textos y datos de la web pública (hero, misión, FAQ, horarios, contacto…).
- `PENDIENTE("descripción")` devuelve un valor especial que el componente `PendienteTag` muestra como `[Pendiente: descripción]` con estilo visible (borde dorado discontinuo).
- `scripts/check-pendientes` busca `PENDIENTE(` en `src/` y termina con código ≠ 0 si encuentra alguno.
- A medida que los datos pasan a Firestore (`configuracion`, `cursos`, `docentes`…), `src/content/` queda como valor por defecto o desaparece; la decisión se toma por sección en la fase 7.

## 5. Autenticación y roles

```mermaid
sequenceDiagram
  participant U as Usuario
  participant SPA
  participant Auth as Firebase Auth
  participant FS as Firestore
  U->>SPA: correo + contraseña
  SPA->>Auth: signInWithEmailAndPassword
  Auth-->>SPA: user (uid)
  SPA->>FS: get users/{uid}
  FS-->>SPA: { rol, activo }
  alt rol == admin
    SPA->>U: redirige a /admin
  else rol == alumno y activo
    SPA->>U: redirige a /intranet
  else
    SPA->>Auth: signOut
    SPA->>U: "Cuenta inactiva o sin permisos"
  end
```

- `AuthProvider` escucha `onAuthStateChanged` y carga `users/{uid}` **una vez** por sesión (no listener permanente).
- `useAuth()` expone `user`, `perfil`, `cargando`; `useRole()` expone `esAdmin`, `esAlumnoActivo`.
- `RequireRole` protege `/intranet/*` y `/admin/*`. Es **solo UX**: la seguridad real está en las reglas.
- El rol **no** se guarda en custom claims (requieren Admin SDK / Functions); las reglas lo leen con `get(users/{uid})`.
- Persistencia de sesión: `browserLocalPersistence`.

## 6. Lógica de negocio sin Cloud Functions

| Proceso | Cómo se hace | Garantía |
|---|---|---|
| **Alta de alumno** | El admin, al aprobar, usa `initializeApp(config, 'secondary')` + `createUserWithEmailAndPassword` con contraseña aleatoria; luego `signOut` de la instancia secundaria, escribe `users/{uid}` y `alumnos/{uid}` en lote y llama `sendPasswordResetEmail` | Solo un admin puede escribir `users` y `alumnos` |
| **Corrección de simulacros** | El alumno crea su `intento` una vez. El admin lee `simulacrosClaves`, calcula en el navegador y guarda puntajes en lote | El alumno no puede leer claves ni modificar su intento |
| **Publicación de resultados** | El admin escribe `solucionarios/{id}` y `simulacros/{id}.resultadosPublicados = true` | El alumno solo lee el solucionario si está publicado |
| **Ranking** | El admin pulsa "Recalcular" → se guarda un snapshot en `ranking/{cicloId}` | Una sola lectura por alumno para verlo |
| **KPIs del dashboard** | `getCountFromServer` / `getAggregateFromServer` | 1 lectura por cada 1000 docs contados |
| **Número de reclamación** | Lote: incrementa `contadores/reclamaciones` y crea `reclamaciones/{id}`; las reglas validan con `getAfter` | Correlativo sin backend (ver DECISIONES T-06) |
| **Primer admin** | Manual (M9) | — |

Limitación conocida: sin backend, las reglas **no** pueden verificar el tiempo exacto que tomó un simulacro; sí pueden exigir que el intento se cree dentro de la ventana `disponibleDesde`–`disponibleHasta` del simulacro (`request.time`).

## 7. Dónde viven los archivos

| Tipo | Dónde | Qué se guarda en Firestore |
|---|---|---|
| Material (PDFs) | Carpeta de Google Drive "cualquiera con el enlace puede ver" (M10) | `driveUrl` |
| Clases grabadas | YouTube, videos "No listados" (M11) | `youtubeId` |
| Clases en vivo | Plataforma según Q-01 | `enlace` |
| Comprobantes de pago | **No se suben**. Canal según Q-03 | `medio`, `operacion` (los registra el admin) |
| Fotos de docentes | `public/` como WebP (si hay autorización, Q-08) | `fotoUrl` relativa |
| Imágenes del sitio | `public/` como WebP; placeholders locales hasta tener las reales | — |

Aviso: un PDF de Drive con enlace público y un video "No listado" pueden verse por cualquiera que tenga el enlace. La intranet solo oculta el enlace; no impide compartirlo. Ver PENDIENTES §5.

## 8. Entornos

| Entorno | Cómo | Datos |
|---|---|---|
| Desarrollo | `npm run dev` + `npm run emulators` | Seed demo (claramente ficticio), solo en emulador |
| Producción | `firebase deploy --only firestore:rules,firestore:indexes,hosting` | Reales; nunca seed |

`src/lib/firebase.ts` se conecta a los emuladores cuando `import.meta.env.DEV` y `VITE_USE_EMULATORS=true`. La config web va en `.env.local` (con `.env.example` en el repo).

## 9. Hosting

- `firebase.json`: `public: dist`, rewrite `** → /index.html`, `Cache-Control: max-age=31536000, immutable` para `assets/**` y `no-cache` para `index.html`.
- Cabeceras de seguridad: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, y una `Content-Security-Policy` que permita solo los orígenes necesarios (Firebase, Google reCAPTCHA, `youtube-nocookie.com`).
