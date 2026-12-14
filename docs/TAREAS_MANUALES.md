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
| M10 | Crear la carpeta de material en Google Drive con permiso "cualquiera con el enlace puede ver" | 6 | ✅ | Hecha el 2026-12-09 por el usuario. Los enlaces se pegan en el panel admin (Fase 7) |
| M11 | Crear el canal de YouTube para clases (videos "No listados") | 6 | ✅ | Creado y verificado el 2026-12-09. Pasos para publicar cada clase: sección "M11 · Publicar una clase" abajo. El usuario empezará al iniciar las clases |
| M12 | Responder las decisiones pendientes (Q-01 a Q-20 en `DECISIONES.md`) | 0 | ⏳ | Se pueden responder por partes |
| M13 | Entregar contenidos reales: docentes + fotos + autorización, temarios, fechas, horarios, contacto, textos | 3 | ⏳ | |
| M14 | Revisar los textos legales (privacidad, términos, Libro de Reclamaciones) con datos legales reales y, de preferencia, con un abogado o contador | 9 | ⏳ | Incluye los puntos legales de `PENDIENTES.md` §5 |
| M15 | Hosting → crear el *site* con el nombre elegido | 9 | ✅ | Hecha el 2026-12-08 por Claude Code con la CLI: `academianexum.web.app` (Q-15) |
| M16 | Aprobar la documentación de la Fase 0 | 0 | ✅ | Aprobada el 2026-12-08 |
| M17 | Agregar `academianexum.web.app` y `academianexum.firebaseapp.com` a los dominios permitidos de la clave reCAPTCHA Enterprise (Google Cloud → Seguridad → reCAPTCHA) | 9 | ✅ | Hecha el 2026-12-09 por el usuario: la consola confirmó «Se actualizó correctamente "NEXUM web"». Se comprobará en la Fase 9 con el sitio publicado (App Check con tráfico verificado) |
| M18 | Cargar las cuentas de pago en Firestore (`configuracion/privada`) | 6 | ⏳ | Más fácil desde el panel: **Admin → Configuración → Datos de pago** (una vez desplegada la Fase 7). También desde la consola (pasos abajo). Los números no se guardan en el código ni en el repositorio (T-33) |
| M20 | Revisar el uso de Firestore en la primera semana de clases (consola → Firestore Database → Uso) y avisar si las lecturas diarias pasan de 35 000 | 9 | ⏳ | Presupuesto en `03_modelo_de_datos.md`. En el plan gratuito no hay cobro: al llegar al límite, Firestore deja de responder hasta el día siguiente |
| M21 | Probar el sitio publicado con datos reales y, después, activar App Check (enforcement) | 9 | ⏳ | Pasos abajo, en "M21 · Primera prueba en el sitio publicado" |
| M22 | Dar acceso a los docentes desde **Admin → Docentes → Accesos al panel** (T-47) | 9 | ⏳ | Pasos abajo, en "M22 · Accesos de los docentes". No se toca la consola de Firebase |
| M19 | Abrir en Excel un archivo exportado por el panel y confirmar que se ve bien | 7 | ✅ | Hecha el 2026-12-09: el .xlsx se ve bien (DNI con ceros, anchos, negrita, fechas, fórmula como texto). Los triángulos verdes del DNI son el aviso normal de Excel por "número guardado como texto" |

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

### M11 · Publicar una clase (cuando empiecen las clases)
1. En YouTube Studio: **Crear → Subir videos** y elige el archivo.
2. En **Detalles**: título y **"No, no es contenido creado para niños"**.
3. En **Visibilidad**: **No listado**. Guarda.
4. En **Contenido** → el video → **Mostrar más**: deja marcado **Permitir inserción**.
5. Copia el enlace (`https://youtu.be/…`).
6. Panel admin → **Clases → Grabadas → Agregar clase grabada**: curso, semana, título, fecha, pega el enlace y guarda.

### M17 · Dominios de la clave reCAPTCHA
La clave se creó como **reCAPTCHA Enterprise** (M8), así que se edita en Google Cloud, no en google.com/recaptcha/admin.
1. Entra a https://console.cloud.google.com con tu cuenta de Google (la misma de Firebase).
2. Arriba, en el selector de proyecto, elige **academia-nexum** (ID `academia-nexum-789c1`).
3. En el buscador de arriba escribe **reCAPTCHA** y abre **Security → reCAPTCHA** (o "Seguridad → reCAPTCHA").
4. En la lista de claves, abre la clave web de NEXUM (la que tiene el tipo **Sitio web**).
5. Clic en **Editar clave** (ícono de lápiz).
6. En **Dominios**, agrega uno por uno: `academianexum.web.app` y `academianexum.firebaseapp.com`. No borres `localhost` si está.
7. Clic en **Actualizar clave** (o **Guardar**).
8. Avísame. No hace falta copiar nada: la clave sigue siendo la misma.

### M21 · Primera prueba en el sitio publicado
1. Abre https://academianexum.web.app desde tu celular y desde tu computadora. Revisa los textos.
2. Entra a **Intranet** con tu cuenta de admin. Ve a **Configuración → Datos de pago** y carga las cuentas (M18).
3. Desde el formulario de **Contacto** de la portada envía un mensaje de prueba (por ejemplo: "Prueba del sitio, ignorar"). Revisa que llegue en **Admin → Mensajes**; luego puedes borrarlo.
4. Si quieres probar la matrícula completa: envía una solicitud con los datos de un alumno real que ya se vaya a matricular (no inventados), apruébala y revisa que le llegue el correo para crear su contraseña.
5. Firebase Console → **App Check** → pestaña **APIs** → **Cloud Firestore**: debe mostrar solicitudes **verificadas**. Si tras 1 o 2 días casi todas son verificadas, haz clic en **Aplicar** (enforcement) para Cloud Firestore y luego para Authentication. Avísame antes de hacerlo.
6. Dime qué viste en cada paso.

### M19 · Probar la exportación en Excel
1. En el Escritorio, abre `nexum-prueba-excel-3.xlsx`.
2. Revisa: 6 columnas con ancho suficiente; encabezado en negrita y fijo al bajar.
3. El DNI conserva los ceros: `01234567` y `00000002`.
4. La nota `15.5` es número y la fecha se ve como `09/12/2026`.
5. La última fila muestra `=1+1 (prueba de fórmula)` como texto, sin calcular.
6. Dime qué ves.

### M18 · Cuentas de pago en Firestore
1. Entra a https://console.firebase.google.com → proyecto **academia-nexum** → **Firestore Database** → pestaña **Datos**.
2. Si no existe la colección `configuracion`, clic en **+ Iniciar colección** y escribe `configuracion`. Si ya existe, ábrela y clic en **+ Agregar documento**.
3. **ID del documento**: `privada` (exactamente así, en minúsculas).
4. Agrega un campo: nombre `cuentas`, tipo **array**.
5. Dentro del array agrega 3 elementos, cada uno de tipo **map** con dos campos de tipo **string**:
   - `etiqueta`: `Cuenta BCP Soles` · `valor`: tu número de cuenta.
   - `etiqueta`: `Cuenta interbancaria (CCI)` · `valor`: tu CCI.
   - `etiqueta`: `Yape` · `valor`: `999 286 799`.
6. Clic en **Guardar**.
7. Solo los alumnos activos y el admin pueden leer este documento (reglas desplegadas el 2026-12-09).

### M22 · Accesos de los docentes (T-47)

No hace falta entrar a la consola de Firebase: todo se hace desde el panel publicado.

1. Entra a https://academianexum.web.app/login con tu cuenta de admin.
2. Ve a **Docentes → Accesos al panel**. Tu cuenta ya aparece como "Administrador".
3. Pulsa el lápiz de tu fila, elige **Curso que dicta: Álgebra** y guarda. En el menú aparecerá **Mi panel docente**.
4. Pulsa **Dar acceso** para cada profesor: nombre, correo (el que te dio cada uno) y curso.
   - Percy Mendoza: curso Trigonometría y marca **También es administrador**.
   - Aldair Piñas: curso Geometría (sin marcar administrador).
   - Jose Luis Canchanya: curso Aritmética (sin marcar administrador).
5. A cada uno le llega un correo de Firebase para crear su contraseña (si no lo ve, que revise spam; puedes reenviarlo con el ícono del sobre).
6. Pulsa **Actualizar lista de alumnos** una vez, para que los docentes vean a los alumnos aprobados antes de este cambio.
7. Cuando cada profesor entre por **Intranet**, irá directo a su panel. Percy verá además **Panel admin** en el menú.
