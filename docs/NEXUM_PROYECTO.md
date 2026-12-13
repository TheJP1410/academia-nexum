# NEXUM: Academia Virtual de Matemáticas (Documento maestro del proyecto)

> Documento para **Claude Code**. Léelo completo antes de hacer cualquier cosa.
> El prototipo visual (export de Google Stitch) está en `docs/prototipo/`.

---

## 0. Reglas de trabajo para Claude Code (OBLIGATORIAS)

**R1. Primero la documentación, después el código.**
Empieza por la **Fase 0**: escribe la documentación del proyecto en `docs/`. **No escribas código de la aplicación** hasta que el usuario apruebe esa documentación. Toda la implementación debe seguir esos documentos.

**R2. No inventar datos. Nunca.**
- La única fuente de verdad es: (a) este documento, en la sección "Datos confirmados"; (b) lo que el usuario responda en el chat; (c) `docs/DECISIONES.md` una vez creado.
- El prototipo de Stitch es **solo referencia visual**. Sus textos, nombres, fechas, teléfonos, correos, montos, horarios, temarios y cifras **son inventados** (ver sección 3) y **no deben copiarse como datos reales**.
- Cuando falte un dato, usa un marcador explícito en `src/content/`: `PENDIENTE("descripción del dato")`. En la interfaz se muestra visiblemente como `[Pendiente: …]` para que nadie lo confunda con un dato real.
- Todo marcador debe figurar en `docs/PENDIENTES.md`.
- Debe existir un script `npm run check:pendientes` que liste los marcadores y **falle si queda alguno** (se usa antes del lanzamiento).

**R3. Tareas manuales: avisar y detenerse.**
Si algo requiere que el usuario actúe (consola de Firebase, iniciar sesión, instalar algo, decidir algo, entregar un contenido), Claude Code debe:
1. Detenerse.
2. Explicar en pasos numerados y concretos qué hacer, dónde hacer clic y qué datos traer de vuelta.
3. Registrarlo en `docs/TAREAS_MANUALES.md` (estado: pendiente / hecho).
4. Esperar la confirmación del usuario antes de seguir.

**R4. Preguntar ante la duda.** Si algo es ambiguo, pregunta. Registra cada decisión del usuario en `docs/DECISIONES.md` (fecha, decisión, motivo).

**R5. Costo cero.** No usar ningún servicio que pida tarjeta o plan de pago (ver sección 5).

**R6. Seguridad primero.** Se guardan datos personales de **menores de edad**. Ver sección 9.

**R7. Cierre de cada fase.** Al terminar una fase: `npm run build` sin errores, un resumen de lo hecho, lo pendiente y las tareas manuales nuevas. **Esperar aprobación** antes de pasar a la siguiente fase.

---

## 1. Datos confirmados (fuente de verdad)

| Dato | Valor |
|---|---|
| Nombre | **NEXUM** |
| Tipo | Academia de matemáticas **100% virtual**, Perú |
| Ciclo actual | **Verano NEXUM** (año 2027) |
| Cursos | **Álgebra, Aritmética, Geometría, Trigonometría** |
| Objetivo del ciclo | Dar base en estos cursos a quienes van a entrar a un **ciclo preuniversitario** para postular a cualquier universidad (UNI, San Marcos, PUCP, Callao, etc.) |
| Público | Escolares de 1.º a 5.º de secundaria, quienes ya terminaron el colegio y universitarios que buscan base *(ajustado por el usuario el 2026-12-09, C-06)* |
| Medios de pago | Se acepta **cualquier medio de pago**; en la web pública se muestra solo de forma informativa |
| Precios | **NO se muestran en la web pública** |
| Logo | **No existe aún.** Usar el provisional: wordmark "NEXUM" en serif + ícono de nodos conectados en triángulo |
| Paleta | Esmeralda + crema + dorado (sección 6) |
| Firebase | Proyecto **`academia-nexum`**, ID **`academia-nexum-789c1`**, **plan Spark (gratis)** |
| URL por defecto | `https://academia-nexum-789c1.web.app` (se puede crear otro *site* de Hosting con un nombre más limpio si está disponible, ej. `academia-nexum.web.app`) |
| Repositorio | GitHub, privado |
| Idioma de la interfaz | Español (Perú) |

### Secciones que SÍ van
Inicio (hero + CTA + cuenta regresiva) · Sobre nosotros (misión, visión, por qué NEXUM) · Plana docente · Metodología · Cursos (4 tarjetas + sílabo de cada uno) · Modalidad virtual y horarios · Universidades objetivo (solo nombres, sin logos) · Medios de pago (informativo, sin precios) · Material académico (vista previa; el contenido real está en la intranet) · Noticias y comunicados · Preguntas frecuentes · Contacto · Libro de Reclamaciones · Política de privacidad · Términos y condiciones · Cronograma · Matrícula (formulario) · Intranet de alumnos · Intranet de admin.

### Secciones que NO van
Precios · mapa/sede · descuentos o becas · clase de prueba gratis / examen diagnóstico · testimonios · botón flotante de WhatsApp · redes sociales. *Excepción aprobada por el usuario el 2026-12-13 (T-46): el concurso de becas de la edición inauguración y el enlace a Instagram sí se muestran.*

---

## 2. Decisiones pendientes (preguntar al usuario en la Fase 0)

Claude Code debe hacer estas preguntas, anotar las respuestas en `docs/DECISIONES.md` y, mientras no haya respuesta, usar `PENDIENTE(...)`.

1. **Clases en vivo:** ¿qué plataforma? (Google Meet, Zoom, YouTube Live, Jitsi…). El prototipo dice "Sala Zoom 01", pero es inventado. Tener en cuenta los límites de las versiones gratuitas.
2. **Estructura de pagos:** ¿hay matrícula + cuotas? ¿Cuántas cuotas, con qué montos y vencimientos? (Solo se ven dentro de la intranet de cada alumno.) El prototipo inventó "Matrícula + Cuota 1 / Cuota 2".
3. **Medios de pago concretos** a mostrar (Yape, Plin, qué bancos, tarjeta…) y si se muestran números de cuenta dentro de la intranet.
4. **Datos legales para el Libro de Reclamaciones y la política de privacidad:** nombre o razón social, RUC (si existe), domicilio y correo para reclamos. Si la academia aún no está formalizada, decidir cómo proceder **antes del lanzamiento** (consultar con un contador o abogado; Claude Code no debe inventar estos datos).
5. **Fechas del ciclo:** inicio, fin y fecha objetivo de la cuenta regresiva.
6. **Turnos y horarios:** cuántos turnos, horas y qué curso se dicta qué día.
7. **Temario / sílabo real** de cada curso (semanas y temas). El de Stitch es inventado.
8. **Docentes:** nombres, curso, formación y foto, más su autorización para publicar su foto y nombre.
9. **Contacto:** correo, teléfono y horario de atención reales.
10. **¿Se entrega certificado o constancia?** (el prototipo lo afirma; no está confirmado).
11. **Creación de cuentas de alumnos:** ¿con el correo del alumno o del apoderado? ¿El apoderado tiene acceso propio?
12. **Ranking:** ¿se muestra a los demás alumnos? Propuesta: solo nombre + inicial del apellido.
13. **Login:** ¿solo correo y contraseña, o también "Continuar con Google"?
14. **Quién(es) serán administradores** (correos).
15. **Nombre del sitio en Hosting** (URL `.web.app` final).
16. **Textos de marketing:** misión, visión, beneficios, metodología, FAQ. Stitch escribió propuestas; el usuario debe aprobarlas o editarlas.

---

## 3. Inventario de datos INVENTADOS en el prototipo (no usar como reales)

| Dónde (carpeta del prototipo) | Dato inventado | Acción |
|---|---|---|
| `nexum_p_gina_de_inicio` | Teléfono `+51 984 312 650` | PENDIENTE (dec. 9) |
| `nexum_p_gina_de_inicio`, `nexum_pol_tica_de_privacidad` | Correo `informes@nexum.edu.pe` (el dominio no existe; `.edu.pe` es para instituciones educativas formales) | PENDIENTE (dec. 9) |
| `nexum_p_gina_de_inicio` | Horario de atención "Lunes a sábado, 8:30 a. m. – 8:00 p. m." | PENDIENTE (dec. 9) |
| `nexum_p_gina_de_inicio` | Fecha de inicio "11 de enero de 2027" y cuenta regresiva | PENDIENTE (dec. 5) |
| `nexum_p_gina_de_inicio` | Turnos 8:30–12:30 y 3:30–7:30, y la distribución de cursos por día | PENDIENTE (dec. 6) |
| `nexum_p_gina_de_inicio`, intranet, admin | Docentes **Carlos Paredes, Valeria Salazar, Diego Huamán, Camila Quispe** y su formación | PENDIENTE (dec. 8) |
| `nexum_p_gina_de_inicio` | Número de temas por curso (12/10/12/10) y descripciones de los cursos | PENDIENTE (dec. 7) |
| `nexum_p_gina_de_inicio` | "Docentes de universidades top", "más de 600 problemas" | Validar con el usuario (dec. 16) |
| `nexum_p_gina_de_inicio`, `nexum_cronograma_verano_2027` | Entrega de "constancia digital" / certificado | PENDIENTE (dec. 10) |
| `nexum_p_gina_de_inicio` | 3 noticias de ejemplo (fechas y contenido) | Reemplazar por noticias reales desde el admin |
| `nexum_p_gina_de_inicio` | Respuestas del FAQ | Validar (dec. 16) |
| `nexum_p_gina_de_inicio` | Misión, visión, beneficios y metodología | Validar (dec. 16) |
| `nexum_s_labo_del_curso` | Temario semana por semana | PENDIENTE (dec. 7) |
| `nexum_cronograma_verano_2027` | Fechas, simulacros (sábados), cierre 27 feb 2027 | PENDIENTE (dec. 5 y 6) |
| `nexum_intranet_*`, `nexum_admin_*` | Alumnos ficticios (Mateo Rojas, Sofía Ramírez, Rosa Quispe, etc.), notas, asistencias, ranking, KPIs (128 alumnos, 92.4 %, etc.) | Son datos de demo. En producción, todo viene de Firestore. Datos demo solo en el **emulador** (seed) |
| `nexum_intranet_inicio` | "Sala Zoom 01" | PENDIENTE (dec. 1) |
| `nexum_intranet_pagos`, `nexum_admin_gesti_n_de_pagos` | "Matrícula + Cuota 1", "Cuota 2 — Febrero", "Transferencia BCP", códigos de operación | PENDIENTE (dec. 2 y 3) |
| `nexum_admin_gesti_n_de_matr_culas` | Celular `987 654 321` y `rosa.q@gmail.com` | Datos demo, no usar |
| `nexum_admin_dashboard` | "Hoja N.° 2026-000148" | Demo |
| `nexum_intranet_material_acad_mico` | Títulos y tamaños de PDFs | Demo |
| `nexum_intranet_simulacro_en_l_nea`, `..._resultados_del_simulacro` | Preguntas de ejemplo | Demo (el banco real lo carga el admin) |
| `nexum_pol_tica_de_privacidad` | Texto legal completo | Borrador; **debe revisarlo el usuario** con los datos de la dec. 4 |
| Todo el prototipo | Imágenes de `lh3.googleusercontent.com` | Reemplazar por imágenes propias o placeholders locales |

---

## 4. Problemas técnicos del prototipo

1. **Enlaces rotos:** apuntan a rutas como `../inicio/Inicio.html` o `../intranet-login/IntranetLogin.html`, que no existen. Usar React Router.
2. En la landing, **"Matricúlate"** e **"Intranet"** llevan a `#contacto`. Deben ir a `/matricula` y `/login`.
3. Usa **Tailwind por CDN**. Migrar a Tailwind instalado.
4. Los **formularios no envían nada**. Conectarlos a Firestore.
5. La **imagen del hero está vacía**.
6. Faltan pantallas (ver sección 7).
7. Las pantallas de intranet y admin están hechas a 1440×1024. Verificar el comportamiento responsive (sidebar en móvil).

---

## 5. Restricción: costo CERO

- **Firebase plan Spark.** Servicios permitidos: **Hosting, Authentication, Cloud Firestore, App Check**.
- **Prohibido:** Firebase Storage y Cloud Functions (ambos exigen el plan Blaze con tarjeta), y cualquier backend propio o servicio que pida tarjeta.
- Archivos:
  - **Material (PDFs):** Google Drive (carpeta compartida "cualquiera con el enlace puede ver"). En Firestore se guarda solo el enlace.
  - **Clases grabadas:** YouTube "No listado"; se guarda el `youtubeId`.
  - **Comprobantes de pago:** el alumno los envía por el canal que decida el usuario (dec. 3); el admin marca el pago como validado. **No se suben archivos a Firebase.**
- Límites a respetar: Firestore 1 GiB almacenado, 50K lecturas/día y 20K escrituras/día; Hosting 10 GB almacenados y unos 360 MB/día de transferencia. Por eso: imágenes en WebP y bien dimensionadas, paginación, nada de listeners sobre colecciones enteras.

---

## 6. Stack y sistema de diseño

**Stack:** Vite · React · TypeScript · React Router · Tailwind CSS (instalado) · KaTeX (fórmulas) · Recharts (gráficos) · React Hook Form + Zod (formularios y validación) · Firebase JS SDK (modular) · Firebase CLI · Firebase Emulator Suite · ESLint + Prettier · Vitest (tests unitarios) · `@firebase/rules-unit-testing` (tests de reglas).

**Fuentes:** Fraunces (títulos), Plus Jakarta Sans (texto y UI), JetBrains Mono (cifras y contadores), Material Symbols Outlined (íconos). Preferible self-host con `@fontsource`.

**Colores** (copiar al `tailwind.config` con estos mismos nombres de token):

| Token | Hex | Uso |
|---|---|---|
| `emerald-deep` | `#0B3D2E` | Fondos oscuros, header, footer, sidebar |
| `emerald-glass` | `#124B39` | Tarjetas sobre fondo oscuro |
| `primary` | `#10734F` | Botones primarios |
| `emerald-bright` | `#2BB673` | Hover, acentos |
| `cream` | `#F6F0E1` | Fondos claros |
| `cream-dark` | `#E9DFC7` | Tarjetas sobre fondo claro |
| `gold` | `#C9A45C` | Detalles, insignias, nodos |
| `on-cream` | `#1A1A1A` | Texto |
| `muted-light` / `muted-dark` | `#49473C` / `#BCEDD7` | Texto secundario |
| `outline-light` / `outline-dark` | `#D5C9AD` / `#215946` | Bordes |
| `error` | `#BA1A1A` | Errores |

Las escalas tipográficas, radios y espaciados están en el `tailwind.config` embebido en cualquier `code.html` del prototipo y en `docs/prototipo/.../nexum_sistema_de_dise_o.md`. Cópialos tal cual.

**Estilo:** secciones que alternan oscuro y claro, bordes de 12–16 px, sombras suaves, glassmorphism leve en lo oscuro, patrones sutiles de cuadrícula y fórmulas, y el motivo de red de nodos dorados (NEXUM = "nexo").

---

## 7. Mapa de pantallas → rutas

### Públicas
| Prototipo | Ruta |
|---|---|
| `nexum_p_gina_de_inicio` | `/` |
| `nexum_matr_cula` | `/matricula` |
| `nexum_s_labo_del_curso` | `/cursos/:slug` (`algebra`, `aritmetica`, `geometria`, `trigonometria`) |
| `nexum_cronograma_verano_2027` | `/cronograma` |
| `nexum_libro_de_reclamaciones` | `/libro-de-reclamaciones` |
| `nexum_pol_tica_de_privacidad` | `/politica-de-privacidad` |
| — (crear) | `/terminos-y-condiciones` |
| `nexum_acceso_a_intranet` | `/login` (+ `/recuperar-contrasena`) |
| — (crear) | `*` → página 404 |

### Intranet del alumno (rol `alumno`)
| Prototipo | Ruta |
|---|---|
| `nexum_intranet_inicio` | `/intranet` |
| — (crear) | `/intranet/cursos` y `/intranet/cursos/:slug` |
| `nexum_intranet_clases_grabadas` | `/intranet/clases` |
| `nexum_intranet_material_acad_mico` | `/intranet/material` |
| — (crear) | `/intranet/banco-de-preguntas` |
| — (crear) | `/intranet/simulacros` (lista) |
| `nexum_intranet_simulacro_en_l_nea` | `/intranet/simulacros/:id` |
| `nexum_intranet_resultados_del_simulacro` | `/intranet/simulacros/:id/resultados` |
| `nexum_intranet_notas_y_progreso` | `/intranet/notas` |
| `nexum_intranet_asistencia` | `/intranet/asistencia` |
| `nexum_intranet_ranking` | `/intranet/ranking` |
| `nexum_intranet_pagos` | `/intranet/pagos` |
| — (crear) | `/intranet/comunicados` |
| — (crear) | `/intranet/perfil` (cambiar contraseña) |

### Admin (rol `admin`)
| Prototipo | Ruta |
|---|---|
| `nexum_admin_dashboard` | `/admin` |
| `nexum_admin_gesti_n_de_matr_culas` | `/admin/matriculas` |
| — (crear) | `/admin/alumnos` |
| — (crear) | `/admin/docentes` |
| — (crear) | `/admin/cursos` (incluye sílabos) |
| — (crear) | `/admin/cronograma` |
| — (crear) | `/admin/clases` |
| `nexum_admin_material_y_notas` | `/admin/material` y `/admin/notas` |
| — (crear) | `/admin/asistencia` |
| — (crear) | `/admin/simulacros` y `/admin/banco-de-preguntas` |
| `nexum_admin_gesti_n_de_pagos` | `/admin/pagos` |
| `nexum_admin_comunicados` | `/admin/comunicados` |
| — (crear) | `/admin/noticias` |
| — (crear) | `/admin/reclamaciones` y `/admin/mensajes` |
| `nexum_admin_reportes` | `/admin/reportes` |
| — (crear) | `/admin/configuracion` (ciclo activo, fechas, contacto) |

Las pantallas "a crear" siguen el mismo estilo de las existentes.

---

## 8. Modelo de datos (Cloud Firestore), propuesta

```
users/{uid}                  rol: 'alumno'|'admin', nombre, email, alumnoId?, activo, creadoEn
alumnos/{alumnoId}           nombres, apellidos, dni, fechaNacimiento, colegio, grado,
                             universidadObjetivo, turno, apoderado{nombre, parentesco, dni, celular, correo},
                             estado: 'activo'|'retirado', uid, cicloId, creadoEn
solicitudesMatricula/{id}    alumno{...}, apoderado{...}, turno, universidadObjetivo, comoSeEntero,
                             aceptaPrivacidad: true, estado: 'pendiente'|'aprobada'|'rechazada',
                             creadoEn, revisadoPor?, revisadoEn?, motivoRechazo?
configuracion/general        cicloActivoId, contacto{correo, telefono, horario}, mediosPago[]
ciclos/{cicloId}             nombre, fechaInicio, fechaFin, activo, turnos[{id, nombre, horario}]
cursos/{slug}                nombre, descripcion, orden, docenteId, silabo{objetivos[], semanas[{n, temas[]}]}, silaboPdfUrl?
docentes/{id}                nombre, cursoSlug, formacion, fotoUrl, publicado
eventosCronograma/{id}       cicloId, fecha, tipo: 'clase'|'simulacro'|'asesoria'|'hito', cursoSlug?, turno?, titulo
clases/{id}                  cicloId, cursoSlug, semana, titulo, fecha, turno, youtubeId, docenteId
clasesEnVivo/{id}            cicloId, cursoSlug, turno, fechaHora, enlace   ← plataforma según dec. 1
materiales/{id}              cicloId, cursoSlug, semana, tipo, titulo, driveUrl
bancoPreguntas/{id}          cursoSlug, tema, dificultad, enunciado (LaTeX), alternativas[5], respuesta, solucion
simulacros/{id}              cicloId, titulo, fecha, duracionMin, publicado, preguntas[{enunciado, alternativas[5], cursoSlug}]
simulacrosClaves/{id}        respuestas[]                       ← SOLO admin
intentos/{simulacroId_alumnoId}  simulacroId, alumnoId, respuestas[], iniciadoEn, enviadoEn,
                             corregido, puntaje?, aciertosPorCurso?
notas/{id}                   alumnoId, cicloId, cursoSlug, evaluacion, nota, fecha
asistencias/{id}             alumnoId, cicloId, fecha, cursoSlug?, estado: 'presente'|'falta'|'tardanza'
pagos/{id}                   alumnoId, cicloId, concepto, monto, vence, estado: 'pendiente'|'pagado'|'vencido',
                             medio?, operacion?, validadoPor?, validadoEn?
comunicados/{id}             titulo, contenido, destinatarios: 'todos'|turnoId, publicadoEn, visibleDesde
noticias/{id}                titulo, resumen, contenido, fecha, publicada         ← públicas
ranking/{cicloId}            actualizadoEn, lista[{alumnoId, nombreCorto, promedio, puesto}]
reclamaciones/{id}           codigo, creadoEn, consumidor{...}, menorDeEdad?, apoderado?, tipo: 'reclamo'|'queja',
                             bienContratado, detalle, pedido, estado, respuesta?, respondidoEn?
mensajesContacto/{id}        nombre, correo, telefono, mensaje, creadoEn, atendido
```

### Lógica sin Cloud Functions
- **Corrección de simulacros:** el alumno solo crea su `intento` (no puede editarlo después). El admin abre el simulacro, lee `simulacrosClaves`, calcula los puntajes en el navegador y los guarda en lote. La clave nunca llega al alumno.
- **Ranking:** el admin lo recalcula con un botón y se guarda como snapshot en `ranking/{cicloId}`.
- **Alta de alumnos:** al aprobar una matrícula, el admin crea la cuenta usando una **instancia secundaria** de Firebase (`initializeApp(config, 'secondary')` + `createUserWithEmailAndPassword`) para no cerrar su propia sesión. Después crea `users/{uid}` con `rol:'alumno'` y el doc en `alumnos`, y envía al alumno un correo de restablecimiento de contraseña (`sendPasswordResetEmail`) para que defina la suya.
- **Primer admin:** lo crea el usuario a mano (ver tareas manuales).
- **Código del Libro de Reclamaciones:** formato `AAAA-MMDD-XXXX` con sufijo aleatorio; se muestra en pantalla como constancia.

---

## 9. Seguridad (CRÍTICO)

Sin backend propio, **las reglas de Firestore son la única barrera real**. Se guardan datos personales de **menores de edad** (DNI, fecha de nacimiento, datos del apoderado), sujetos a la **Ley 29733 de Protección de Datos Personales del Perú**.

- `isAdmin()`: `get(/databases/$(database)/documents/users/$(request.auth.uid)).data.rol == 'admin'`.
- `solicitudesMatricula`, `reclamaciones`, `mensajesContacto`: **create** sin sesión, validando campos permitidos, tipos y longitudes (`aceptaPrivacidad == true` y `estado == 'pendiente'`). **Read, update y delete: solo admin.**
- `alumnos`, `notas`, `asistencias`, `pagos`: el alumno **lee solo lo suyo**; escribe solo el admin.
- `intentos`: el alumno puede **crear** el suyo (id = `simulacroId_alumnoId`, una sola vez) y leerlo; no puede modificarlo ni escribir `puntaje`. El admin puede todo.
- `simulacrosClaves`: solo admin.
- `users/{uid}`: el usuario lee el suyo y **no puede cambiar `rol`**. Solo el admin escribe.
- `cursos`, `docentes` (publicados), `eventosCronograma`, `noticias` (publicadas), `configuracion`: lectura pública; escritura solo admin.
- `clases`, `clasesEnVivo`, `materiales`, `bancoPreguntas`, `simulacros`, `comunicados`, `ranking`: lectura solo para alumnos activos y admins; escritura solo admin.
- Todo lo no listado: **denegado**.
- **App Check (reCAPTCHA v3)** en los formularios públicos, contra el spam.
- **Tests de reglas** con el emulador, que demuestren como mínimo que: un anónimo no lee matrículas; un alumno no lee datos de otro alumno; un alumno no puede hacerse admin; un alumno no lee `simulacrosClaves`; un alumno no modifica su intento ni su nota.
- Las rutas protegidas en React son solo UX; la seguridad está en las reglas.
- **Nunca commitear:** archivos de cuenta de servicio (`*adminsdk*.json`), `.env` con secretos, datos reales de alumnos. La config web de Firebase sí puede ir en el código.
- Los datos demo (seed) se cargan **solo en el emulador**, nunca en producción.

---

## 10. Estructura del repositorio

```
/
├─ CLAUDE.md                     ← copia o resumen de las reglas de la sección 0
├─ docs/
│  ├─ NEXUM_PROYECTO.md          ← este archivo
│  ├─ prototipo/                 ← zip de Stitch descomprimido (solo referencia)
│  ├─ 01_requisitos.md           ← generados en la Fase 0
│  ├─ 02_arquitectura.md
│  ├─ 03_modelo_de_datos.md
│  ├─ 04_reglas_de_seguridad.md
│  ├─ 05_pantallas_y_rutas.md
│  ├─ 06_guia_de_estilo.md
│  ├─ 07_plan_de_pruebas.md
│  ├─ DECISIONES.md
│  ├─ PENDIENTES.md
│  └─ TAREAS_MANUALES.md
├─ public/
├─ scripts/                      ← check-pendientes, seed del emulador
├─ src/
│  ├─ components/  layouts/  pages/{public,alumno,admin}/
│  ├─ content/                   ← TODOS los textos y datos editables (con PENDIENTE(...))
│  ├─ lib/firebase.ts  services/  hooks/  types/  utils/
│  └─ routes.tsx
├─ tests/rules/                  ← tests de reglas de Firestore
├─ firestore.rules  firestore.indexes.json  firebase.json  .firebaserc
└─ tailwind.config.ts
```

---

## 11. Fases detalladas

Cada fase tiene objetivo, tareas, entregables, criterios de aceptación, tareas manuales y un **punto de parada** (esperar aprobación del usuario).

### FASE 0: Documentación del proyecto (sin código)
**Objetivo:** dejar por escrito qué se construirá, cómo y con qué datos, antes de programar.

**Tareas:**
1. Leer este documento y revisar **todas** las pantallas de `docs/prototipo/` (cada `code.html` y el archivo del sistema de diseño).
2. Hacer al usuario las **preguntas de la sección 2**, agrupadas, y registrar sus respuestas en `DECISIONES.md`.
3. Redactar:
   - `01_requisitos.md`: requisitos funcionales por actor (visitante, alumno, admin), requisitos no funcionales (costo cero, responsive, accesibilidad, rendimiento, privacidad) y **casos de uso** principales (matricularse, iniciar sesión, ver clase, rendir simulacro, aprobar matrícula, publicar notas, validar pago, responder reclamo).
   - `02_arquitectura.md`: stack, diagrama (texto o Mermaid) frontend ↔ Firebase, flujo de autenticación y roles, la lógica sin Functions (sección 8), dónde viven los archivos (Drive, YouTube).
   - `03_modelo_de_datos.md`: colecciones, campos, tipos, ejemplos y quién lee o escribe cada una.
   - `04_reglas_de_seguridad.md`: matriz colección × rol × operación.
   - `05_pantallas_y_rutas.md`: cada ruta con su propósito, los datos que muestra, las acciones, el rol requerido y el prototipo de referencia (o "a diseñar").
   - `06_guia_de_estilo.md`: tokens, componentes base y reglas de uso.
   - `07_plan_de_pruebas.md`: qué se prueba en cada fase (reglas, formularios, flujos, responsive).
   - `PENDIENTES.md`: todo dato faltante (empezando por la sección 3 de este documento).
   - `TAREAS_MANUALES.md`: la lista de la sección 12 con su estado.
4. Crear `CLAUDE.md` en la raíz con las reglas de la sección 0.

**Entregables:** carpeta `docs/` completa y `CLAUDE.md`.
**Aceptación:** el usuario lee y aprueba los documentos. Ningún dato inventado aparece como real.
**Manual:** responder las preguntas (sección 2).
**⏸ Parada:** esperar aprobación explícita.

### FASE 1: Setup del proyecto
**Tareas:**
1. Verificar que el usuario tenga instalado Node.js LTS, Git, Firebase CLI y Java JDK (lo necesita el emulador de Firestore). Si falta algo → tarea manual.
2. Crear el proyecto Vite + React + TypeScript en la raíz del repo.
3. Instalar y configurar Tailwind con los tokens de la sección 6; fuentes con `@fontsource`; Material Symbols.
4. ESLint + Prettier + Vitest. Scripts: `dev`, `build`, `preview`, `lint`, `test`, `check:pendientes`, `emulators`, `seed`.
5. React Router con **todas** las rutas de la sección 7 (páginas vacías con su título), página 404 y lazy loading por zona (pública, alumno, admin).
6. `src/lib/firebase.ts` con la config web (vía `.env.local`, con un `.env.example` en el repo) y conexión automática a los emuladores en desarrollo.
7. `firebase.json` (Hosting con `dist/`, rewrite SPA a `/index.html`, headers de caché), `.firebaserc` apuntando a `academia-nexum-789c1`, `firestore.rules` inicial **que deniega todo**, emuladores de Auth, Firestore y Hosting.
8. Utilidad `PENDIENTE()` y el script `check:pendientes`.
9. `.gitignore` (node_modules, dist, .env*, excepto `.env.example`, logs del emulador, `*adminsdk*.json`).

**Aceptación:** `npm run dev` muestra la navegación entre páginas vacías con fuentes y colores NEXUM; `npm run build` y `npm run lint` pasan; `npm run emulators` levanta.
**Manual:** M2 a M5 de la sección 12.
**⏸ Parada.**

### FASE 2: Componentes base y layouts
**Tareas:**
1. Componentes: `Button`, `Card`, `Badge`, `StatCard`, `Input`, `Select`, `Textarea`, `Checkbox`, `Stepper`, `Accordion`, `Modal`, `Table`, `Tabs`, `EmptyState`, `Spinner`, `Toast`, `Logo` (provisional), `MathText` (KaTeX), `PendienteTag`.
2. Fondos decorativos reutilizables (cuadrícula, fórmulas, red de nodos).
3. Layouts: `PublicLayout` (header con menú móvil + footer), `AlumnoLayout` y `AdminLayout` (sidebar colapsable en móvil, topbar).
4. Página `/dev/componentes` (solo en desarrollo) para ver todos los componentes.

**Aceptación:** los componentes se ven como en el prototipo; el sidebar y el menú funcionan en 390 px; navegación con teclado y foco visible.
**⏸ Parada.**

### FASE 3: Sitio público (contenido estático)
**Tareas:**
1. Landing completa según el prototipo, con los textos tomados de `src/content/` (con `PENDIENTE()` donde falte).
2. Cuenta regresiva leyendo la fecha de `content` (y más adelante de `configuracion`).
3. Sílabos `/cursos/:slug`, cronograma, política de privacidad, términos y condiciones, Libro de Reclamaciones (solo UI) y login (solo UI).
4. Corregir los enlaces de "Matricúlate" e "Intranet".
5. SEO básico: `<title>` y meta description por página, Open Graph, favicon provisional, `robots.txt`, `sitemap.xml`.
6. Imágenes: placeholders locales (sin imágenes de Stitch).

**Aceptación:** sitio navegable completo, responsive, sin enlaces rotos y con cada dato faltante marcado como `[Pendiente: …]`.
**Manual:** entregar los contenidos reales que ya tenga (M13).
**⏸ Parada.**

### FASE 4: Formularios públicos + Firestore
**Tareas:**
1. Matrícula por pasos con React Hook Form + Zod (DNI de 8 dígitos, celular de 9, correo, fechas válidas), checkbox de privacidad obligatorio, estado de envío y pantalla de éxito. Guarda en `solicitudesMatricula`.
2. Libro de Reclamaciones → `reclamaciones` (muestra el código generado y permite imprimir o guardar la constancia).
3. Contacto → `mensajesContacto`.
4. Reglas de `create` con validación de campos para estas 3 colecciones.
5. App Check con reCAPTCHA v3 (con token de depuración en desarrollo).
6. Tests de reglas para estas colecciones.

**Aceptación:** los formularios guardan en el emulador; los envíos inválidos son rechazados por las reglas; un anónimo no puede leer lo enviado.
**Manual:** M6 (habilitar Firestore) y M8 (App Check / reCAPTCHA).
**⏸ Parada.**

### FASE 5: Autenticación y roles
**Tareas:**
1. Login con correo y contraseña (y Google si así se decide), recuperar contraseña y cerrar sesión.
2. `AuthProvider`, `useAuth` y `useRole`, que leen `users/{uid}`.
3. Rutas protegidas: `/intranet/*` (alumno activo) y `/admin/*` (admin); redirección según rol después del login.
4. Reglas para `users`.
5. Script `seed` para el emulador: 1 admin y 3 alumnos demo, con datos claramente ficticios y marcados como demo.

**Aceptación:** un alumno no entra a `/admin`; un usuario sin sesión es redirigido a `/login`; un alumno no puede cambiar su rol (test de reglas).
**Manual:** M7 (habilitar Email/Password) y M9 (crear el primer admin en producción).
**⏸ Parada.**

### FASE 6: Intranet del alumno
**Tareas (cada pantalla con estados de carga, vacío y error):**
1. Dashboard: próxima clase en vivo, KPIs del alumno, gráfico de progreso, últimos comunicados y accesos a los cursos.
2. Mis cursos y detalle del curso (sílabo, clases y material de ese curso).
3. Clases grabadas (YouTube embebido, filtros por curso y semana).
4. Material (enlaces a Drive por curso y semana).
5. Banco de preguntas (práctica con KaTeX, filtros por curso, tema y dificultad; muestra la solución).
6. Simulacros: lista, rendir (temporizador, navegación entre preguntas, guardado local del progreso, envío único) y resultados (solo después de que el admin corrija).
7. Notas y progreso (tabla + gráficos), asistencia (calendario), ranking, pagos (solo lectura + instrucciones de pago según la dec. 3), comunicados y perfil (cambiar contraseña).
8. Reglas de lectura de estas colecciones + tests.

**Aceptación:** con los datos del seed, cada pantalla funciona; el alumno A nunca ve datos del alumno B (test).
**Manual:** M10 y M11 (Drive y YouTube).
**⏸ Parada.**

### FASE 7: Panel de administración
**Tareas:**
1. Dashboard con KPIs reales (consultas con conteo agregado para ahorrar lecturas).
2. Matrículas: listar, filtrar, ver detalle, **aprobar** (crea cuenta + `users` + `alumnos` + envía correo para definir contraseña) o **rechazar** (con motivo).
3. Alumnos (editar, dar de baja), docentes, cursos y sílabos, cronograma, configuración (ciclo activo, fechas, contacto, medios de pago).
4. Clases grabadas (pegar link de YouTube → extrae `youtubeId`), clases en vivo, material (pegar link de Drive).
5. Notas: tabla editable + importación desde CSV/Excel con vista previa y validación. Asistencia por fecha.
6. Banco de preguntas y simulacros (editor con vista previa KaTeX y clave aparte); corrección en lote; publicar resultados; recalcular el ranking.
7. Pagos (crear cuotas, marcar pagado o validado), comunicados, noticias, reclamaciones (responder y cambiar estado), mensajes de contacto.
8. Reportes (rendimiento por curso, asistencia, pagos) con exportación a CSV.
9. Reglas de escritura del admin + tests.

**Aceptación:** el flujo completo funciona en el emulador: solicitud → aprobación → el alumno inicia sesión → rinde un simulacro → el admin corrige → el alumno ve su nota y su ranking.
**⏸ Parada.**

### FASE 8: Seguridad, calidad y pruebas finales
1. Revisión completa de `firestore.rules` contra `04_reglas_de_seguridad.md` (todo lo no listado, denegado).
2. Suite de tests de reglas completa (sección 9) en verde.
3. Índices compuestos en `firestore.indexes.json`.
4. Accesibilidad (contraste, `alt`, labels, teclado) y revisión responsive en 390, 768 y 1440 px.
5. Rendimiento: Lighthouse ≥ 90 en la landing; imágenes optimizadas; code splitting.
6. Revisión de lecturas y escrituras para no exceder el plan Spark.

**⏸ Parada.**

### FASE 9: Despliegue
1. `npm run check:pendientes` debe pasar. Si hay pendientes, **no desplegar** y listarlos al usuario.
2. `firebase deploy --only firestore:rules,firestore:indexes,hosting`.
3. Verificar en la URL `.web.app`: navegación, formularios, login de admin y de un alumno de prueba real.
4. (Opcional) GitHub Actions para desplegar al hacer merge a `main` (requiere configurar un secreto en GitHub → tarea manual).
5. Documentar en `docs/` cómo desplegar y cómo administrar (manual corto para el admin).

**Manual:** M14 y M15.
**⏸ Parada final:** checklist de lanzamiento revisado con el usuario.

---

## 12. Tareas manuales del usuario (lista inicial)

| # | Tarea | Fase | Estado |
|---|---|---|---|
| M1 | Crear proyecto Firebase en plan Spark | — | ✅ Hecho (`academia-nexum-789c1`) |
| M2 | Crear el repo en GitHub (privado), clonar y poner este archivo en `docs/` y el zip descomprimido en `docs/prototipo/` | 0 | |
| M3 | Instalar Node.js LTS, Git, Java JDK y Firebase CLI (`npm i -g firebase-tools`) | 1 | |
| M4 | Ejecutar `firebase login` (abre el navegador para iniciar sesión) | 1 | |
| M5 | En la consola de Firebase: **Agregar app → Web**, copiar la config (`apiKey`, `authDomain`, `projectId`, `appId`…) y pasarla a Claude Code o pegarla en `.env.local` | 1 | |
| M6 | Crear **Cloud Firestore** en modo producción y elegir la ubicación (cercana a Perú, ej. `southamerica-west1` Santiago, si aparece). **La ubicación no se puede cambiar después** | 4 | |
| M7 | Authentication → habilitar **Correo/contraseña** (y Google si se decide) | 5 | |
| M8 | Crear la clave **reCAPTCHA v3** y registrar **App Check** para la app web | 4 | |
| M9 | Crear el **primer admin**: usuario en Authentication + documento `users/{uid}` con `rol: "admin"` (Claude Code dará los pasos exactos) | 5 | |
| M10 | Crear la carpeta de material en **Google Drive** con permiso "cualquiera con el enlace" | 6 | |
| M11 | Crear el canal de **YouTube** para las clases (videos "No listados") | 6 | |
| M12 | Responder las **decisiones pendientes** (sección 2) | 0 | |
| M13 | Entregar los contenidos reales: docentes + fotos + autorización, temarios, fechas, horarios, contacto, textos | 3 | |
| M14 | Revisar los textos legales (privacidad, términos, Libro de Reclamaciones) con los datos legales reales | 9 | |
| M15 | (Opcional) Hosting → agregar un *site* con un nombre más limpio, si está disponible | 9 | |
