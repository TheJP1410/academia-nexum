# Tareas manuales del usuario

Cuando Claude Code llegue a una tarea de esta lista, se detendrá y dará los pasos exactos (dónde hacer clic y qué datos traer). Estado: ⏳ pendiente · ✅ hecho · ➖ no aplica.

| # | Tarea | Fase | Estado | Notas |
|---|---|---|---|---|
| M1 | Crear proyecto Firebase en plan Spark | — | ✅ | `academia-nexum-789c1` |
| M2 | Crear el repo privado en GitHub, clonar y poner el documento maestro en `docs/` y el prototipo en `docs/prototipo/` | 0 | ✅ | Repo `TheJP1410/academia-nexum`. Archivos copiados y commiteados el 2026-12-08 |
| M3 | Instalar Node.js LTS, Git, Java JDK 21 y Firebase CLI (`npm i -g firebase-tools`) | 1 | ✅ | 2026-12-08: Node v24.11.0, npm 11.6.1, Git 2.51.1, Firebase CLI 15.38.1, Java 21.0.13 (Temurin; queda primero en el PATH, antes del Java 17) |
| M4 | Ejecutar `firebase login` (abre el navegador) | 1 | ✅ | Sesión iniciada el 2026-12-08 |
| M5 | Consola Firebase → Agregar app → Web; copiar la config (`apiKey`, `authDomain`, `projectId`, `appId`…) a `.env.local` o pasarla a Claude Code | 1 | ✅ | App web `nexum-web` registrada; config guardada en `.env.local` (no se commitea) el 2026-12-08 |
| M6 | Crear Cloud Firestore en **modo producción**, ubicación `southamerica-west1` (si aparece). **No se puede cambiar después** | 4 | ✅ | Hecha el 2026-12-08: edición Standard, `southamerica-west1`, modo producción |
| M7 | Authentication → habilitar Correo/contraseña (sin Google: Q-13) | 5 | ✅ | Hecha el 2026-12-08: Correo/contraseña habilitado (sin Google) |
| M8 | Crear la clave reCAPTCHA v3 y registrar App Check para la app web | 4 | ✅ | Hecha el 2026-12-08: app registrada con Fraud Defense (reCAPTCHA Enterprise), TTL 1 día, sin facturación; token de depuración de la PC registrado. Enforcement aún desactivado |
| M9 | Crear el primer admin: usuario en Authentication + documento `users/{uid}` con `rol: "admin"` | 5 | ✅ | Hecha el 2026-12-08 por el usuario (users/{uid} con rol admin) |
| M10 | Crear la carpeta de material en Google Drive con permiso "cualquiera con el enlace puede ver" | 6 | ⏳ | |
| M11 | Crear el canal de YouTube para clases (videos "No listados") | 6 | ⏳ | |
| M12 | Responder las decisiones pendientes (Q-01 a Q-20 en `DECISIONES.md`) | 0 | ⏳ | Se pueden responder por partes |
| M13 | Entregar contenidos reales: docentes + fotos + autorización, temarios, fechas, horarios, contacto, textos | 3 | ⏳ | |
| M14 | Revisar los textos legales (privacidad, términos, Libro de Reclamaciones) con datos legales reales y, de preferencia, con un abogado o contador | 9 | ⏳ | Incluye los puntos legales de `PENDIENTES.md` §5 |
| M15 | Hosting → crear el *site* con el nombre elegido | 9 | ✅ | Hecha el 2026-12-08 por Claude Code con la CLI: `academianexum.web.app` (Q-15) |
| M16 | Aprobar la documentación de la Fase 0 | 0 | ✅ | Aprobada el 2026-12-08 |
| M17 | Agregar `academianexum.web.app` y `academianexum.firebaseapp.com` a los dominios de la clave reCAPTCHA (google.com/recaptcha/admin → NEXUM web → Configuración) | 9 | ⏳ | Sin esto App Check fallará en el sitio publicado. Claude Code dará los pasos antes del despliegue |

## Pasos detallados

### M6 · Crear Cloud Firestore
1. Entra a https://console.firebase.google.com y abre el proyecto **academia-nexum** (ID `academia-nexum-789c1`).
2. En el menú de la izquierda: **Compilación** (Build) → **Firestore Database** → **Crear base de datos**.
3. Si pregunta la **edición**, elige **Standard**. Si alguna opción pide pasar al plan Blaze o una tarjeta, detente y avísame (R5).
4. **ID de la base de datos**: deja `(default)`.
5. **Ubicación**: elige **`southamerica-west1` (Santiago)**. Es la que menciona la política de privacidad (T-08). **No se puede cambiar después.** Si no aparece, no elijas otra: avísame.
6. **Reglas**: elige **Iniciar en modo de producción** (deniega todo; las reglas reales las despliego yo después).
7. Clic en **Crear** y espera a que aparezca la base vacía.
8. Tráeme: la ubicación que quedó (se ve arriba de la pestaña **Datos**).

### M8 · App Check con reCAPTCHA v3
Parte A: crear la clave reCAPTCHA
1. Entra a https://www.google.com/recaptcha/admin/create con la misma cuenta de Google del proyecto Firebase.
2. **Etiqueta**: `NEXUM web`.
3. **Tipo de reCAPTCHA**: **Basado en puntuaciones (v3)**.
4. **Dominios** (uno por línea): `localhost`, `academia-nexum-789c1.web.app`, `academia-nexum-789c1.firebaseapp.com`.
5. Si pide un proyecto de Google Cloud, elige el del proyecto Firebase (`academia-nexum-789c1`). Si pide facturación o tarjeta, detente y avísame (R5).
6. Acepta las condiciones y clic en **Enviar**.
7. Copia las dos claves que aparecen: **clave de sitio** (pública) y **clave secreta**.

Parte B: registrar App Check
1. En la consola de Firebase: **Compilación** → **App Check** (o **Seguridad → App Check**). Si muestra **Comenzar**, haz clic.
2. Pestaña **Apps** → abre la app web → elige **reCAPTCHA** (v3, no Enterprise).
3. Pega la **clave secreta** y deja el TTL del token por defecto. Clic en **Guardar**.
4. **No** actives **Aplicar** (Enforce) en Firestore todavía: si se activa antes de probar, la web deja de funcionar (`04_reglas_de_seguridad.md` §4).
5. Tráeme **solo la clave de sitio**. La clave secreta no se pega en el chat ni va al repositorio: solo vive en la consola.

Parte C (la haremos juntos cuando la app esté conectada): registrar el token de depuración de tu navegador en **App Check → Apps → ⋮ → Administrar tokens de depuración**.
