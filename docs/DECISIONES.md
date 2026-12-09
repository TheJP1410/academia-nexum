# Registro de decisiones

Formato: cada decisión tiene ID, fecha, decisión, motivo y fuente.
Estados posibles: **Confirmada** (la tomó el usuario o está en "Datos confirmados"), **Propuesta** (la plantea Claude Code; queda confirmada cuando el usuario aprueba esta documentación), **Sin respuesta** (se usa `PENDIENTE(...)`).

---

## 1. Datos confirmados (documento maestro, sección 1)

| ID | Fecha | Decisión | Fuente |
|---|---|---|---|
| C-01 | 2026-12-08 | Nombre: **NEXUM** | Documento maestro |
| C-02 | 2026-12-08 | Academia de matemáticas 100% virtual, Perú | Documento maestro |
| C-03 | 2026-12-08 | Ciclo actual: **Verano NEXUM 2027** | Documento maestro |
| C-04 | 2026-12-08 | Cursos: Álgebra, Aritmética, Geometría, Trigonometría | Documento maestro |
| C-05 | 2026-12-08 | Objetivo: dar base a quienes entrarán a un ciclo preuniversitario (UNI, San Marcos, PUCP, Callao, etc.) | Documento maestro |
| C-06 | 2026-12-08 | Público: escolares de 4.º y 5.º de secundaria, egresados, alumnos con vacíos o que quieren adelantarse (ajustable) | Documento maestro |
| C-07 | 2026-12-08 | Se acepta cualquier medio de pago; en la web pública solo se muestra de forma informativa | Documento maestro |
| C-08 | 2026-12-08 | **No se muestran precios** en la web pública | Documento maestro |
| C-09 | 2026-12-08 | Logo provisional: wordmark "NEXUM" en serif + ícono de nodos conectados en triángulo | Documento maestro |
| C-10 | 2026-12-08 | Paleta esmeralda + crema + dorado (tokens en `06_guia_de_estilo.md`) | Documento maestro |
| C-11 | 2026-12-08 | Firebase: proyecto `academia-nexum`, ID `academia-nexum-789c1`, plan Spark | Documento maestro |
| C-12 | 2026-12-08 | Repositorio en GitHub, privado (`TheJP1410/academia-nexum`) | Documento maestro + git remote |
| C-13 | 2026-12-08 | Interfaz en español (Perú) | Documento maestro |
| C-14 | 2026-12-08 | Secciones que NO van: precios, mapa/sede, descuentos o becas, clase de prueba gratis / examen diagnóstico, testimonios, botón flotante de WhatsApp, redes sociales | Documento maestro |
| C-15 | 2026-12-08 | Stack: Vite, React, TypeScript, React Router, Tailwind, KaTeX, Recharts, React Hook Form + Zod, Firebase SDK modular, Emulator Suite, ESLint + Prettier, Vitest, `@firebase/rules-unit-testing` | Documento maestro |

## 2. Decisiones de proceso

| ID | Fecha | Decisión | Motivo | Estado |
|---|---|---|---|---|
| P-01 | 2026-12-08 | Los commits y push se hacen solo con la cuenta git del usuario, **sin** `Co-Authored-By: Claude` ni ninguna atribución a Claude | El usuario no quiere que Claude figure como colaborador en GitHub | Confirmada |
| P-02 | 2026-12-08 | El prototipo de Stitch se guarda descomprimido en `docs/prototipo/stitch_sitio_web_academia_nexum/` | Tarea M2 del documento maestro | Confirmada |
| P-03 | 2026-12-08 | Documentación de la Fase 0 aprobada por el usuario | Punto de parada de la Fase 0 (R7) | Confirmada |

## 3. Decisiones técnicas propuestas (se confirman al aprobar esta documentación)

| ID | Fecha | Decisión | Motivo | Estado |
|---|---|---|---|---|
| T-01 | 2026-12-08 | El ID del documento `alumnos/{id}` es el **mismo `uid`** de su cuenta de Authentication (`alumnoId == uid`) | Simplifica las reglas ("lee solo lo suyo" = `resource.data.alumnoId == request.auth.uid`) y ahorra una lectura `get()` por cada consulta | Confirmada (2026-12-08, Fase 0 aprobada) |
| T-02 | 2026-12-08 | Se elimina la subida de archivos del prototipo ("Subir comprobante" en pagos, "Arrastra tu PDF" en material). En material se pega un enlace de Drive; en pagos el alumno ve las instrucciones y el admin valida | R5: subir archivos exige Firebase Storage (plan Blaze) | Confirmada (2026-12-08, Fase 0 aprobada) |
| T-03 | 2026-12-08 | El simulacro tiene **un solo intento** por alumno. Se quita el botón "Nuevo intento" del prototipo | Documento maestro, sección 8 (`intentos` se crean una sola vez) | Confirmada (2026-12-08, Fase 0 aprobada) |
| T-04 | 2026-12-08 | Se agrega la colección `solucionarios/{simulacroId}` (respuestas + soluciones). La escribe el admin al publicar resultados y solo entonces la leen los alumnos | El prototipo muestra un solucionario; la clave (`simulacrosClaves`) nunca debe llegar al alumno antes de corregir | Confirmada (2026-12-08, Fase 0 aprobada) |
| T-05 | 2026-12-08 | Se agrega a `simulacros` el campo `resultadosPublicados` (bool) y una ventana `disponibleDesde` / `disponibleHasta` | Las reglas pueden impedir crear un intento fuera de la ventana; los resultados solo se ven después de publicarse | Confirmada (2026-12-08, Fase 0 aprobada) |
| T-06 | 2026-12-08 | El número de la hoja de reclamación se genera como **correlativo** (`AAAA-NNNNNN`) con un documento contador y una escritura en lote validada por reglas (`getAfter`). El formato con sufijo aleatorio del documento maestro queda como alternativa | La normativa del Libro de Reclamaciones habla de numeración correlativa (**verificar con asesor legal**, ver PENDIENTES) | Confirmada (2026-12-08, Fase 0 aprobada) |
| T-07 | 2026-12-08 | El login es con **correo y contraseña** (no "Usuario o DNI" como el prototipo) y el rol se obtiene de `users/{uid}`; se quitan las pestañas Alumno/Administrador | Firebase Auth trabaja con correo; mostrar dos pestañas no aporta seguridad | Confirmada (2026-12-08, Fase 0 aprobada) |
| T-08 | 2026-12-08 | La ubicación propuesta de Firestore es `southamerica-west1` (Santiago) | La más cercana a Perú; no se puede cambiar después (M6) | Confirmada (2026-12-08, Fase 0 aprobada) |
| T-09 | 2026-12-08 | Las rutas protegidas se cargan con lazy loading por zona (pública, alumno, admin) | Rendimiento y menos transferencia de Hosting | Confirmada (2026-12-08, Fase 0 aprobada) |
| T-10 | 2026-12-08 | Las listas de universidades usan: UNI, UNMSM, PUCP, UNAC + "Otra / Aún por definir". UNALM y UNFV (que agregó el prototipo) solo se incluyen si el usuario lo confirma | R2: el documento maestro solo nombra UNI, San Marcos, PUCP y Callao ("etc.") | Reemplazada por Q-17 (2026-12-08): se agregan UNALM y UNFV |
| T-11 | 2026-12-08 | **No se usa Google Analytics** aunque la consola lo generó (`measurementId`). No se llama a `getAnalytics` | Recoge datos de navegación y usa cookies; el sitio trata datos de menores y Analytics no está entre los servicios permitidos (R5/R6). Si se quiere medir visitas, se decidirá aparte | Confirmada (2026-12-08, Fase 1 y 2 aprobadas) |
| T-12 | 2026-12-08 | Versiones base: Vite 8, React 19, React Router 8, Tailwind 4 (con `tailwind.config.ts` cargado por `@config`), TypeScript 6, Firebase SDK 13, Vitest 5, ESLint 10 | Últimas estables al crear el proyecto. TypeScript queda en 6 porque `typescript-eslint` aún no soporta la 7 | Confirmada (2026-12-08, Fase 1 y 2 aprobadas) |
| T-13 | 2026-12-08 | El code splitting por zona se hace con `React.lazy` + `<Routes>` dentro de cada zona (`/intranet/*`, `/admin/*`, `/*`) | Cada zona es un chunk independiente y la 404 funciona dentro de cada zona | Confirmada (2026-12-08, Fase 1 y 2 aprobadas) |
| T-14 | 2026-12-08 | Fuentes: solo subconjunto `latin` (cubre el español). Material Symbols (~760 KB) se revisará en la Fase 8 (subconjunto con los íconos usados o SVG) | Rendimiento y límite de transferencia de Hosting | Confirmada (2026-12-08, Fase 1 y 2 aprobadas) |
| T-15 | 2026-12-08 | El catálogo `/dev/componentes` (`src/pages/dev/`) solo existe en desarrollo: no entra al build de producción y `check:pendientes` lo ignora (usa marcadores de ejemplo) | Mostrar `PendienteTag` en el catálogo sin bloquear el despliegue | Confirmada (2026-12-08, Fase 2 aprobada) |
| T-16 | 2026-12-08 | `Modal` usa el `<dialog>` nativo (foco atrapado, Esc y devolución del foco los da el navegador); `Accordion` usa botones con `aria-expanded` en lugar de `<details>` del prototipo | Accesibilidad con menos código propio | Confirmada (2026-12-08, Fase 2 aprobada) |
| T-17 | 2026-12-08 | El footer usa la descripción "Academia de matemáticas 100% virtual · Perú" (datos confirmados C-02) en lugar del texto de Stitch, que queda pendiente (PT-11) | R2 | Confirmada (2026-12-08, Fase 2 aprobada) |
| T-18 | 2026-12-08 | En el sitio público solo se publican frases construidas con datos confirmados (C-02 a C-08, T-10) y descripciones de lo que hace el sistema; los textos de Stitch (PT-xx) no se usan hasta que el usuario los apruebe y en su lugar se muestra `[Pendiente: …]` | R2 y Q-16 sin respuesta | Confirmada (2026-12-08, Fase 3 aprobada) |
| T-19 | 2026-12-08 | El hero usa una composición local (red de nodos + fórmulas con KaTeX) en lugar de imagen, hasta tener imágenes propias (PD-20) | Sin imágenes de Stitch ni de terceros | Confirmada (2026-12-08, Fase 3 aprobada) |
| T-20 | 2026-12-08 | Libro de Reclamaciones y login: en la Fase 3 son solo interfaz; al enviar muestran el aviso "todavía no está habilitado". Se conectan en las Fases 4 y 5 | Alcance de la Fase 3 | Confirmada (2026-12-08, Fase 3 aprobada) |
| T-21 | 2026-12-08 | `sitemap.xml`, `robots.txt` y `og:url` usan la URL por defecto `https://academia-nexum-789c1.web.app` (dato confirmado) hasta que se decida Q-15 | Las URLs del sitemap deben ser absolutas | Confirmada (2026-12-08, Fase 3 aprobada) |
| T-22 | 2026-12-08 | Los textos legales describen datos recopilados y almacenamiento (Firestore en southamerica-west1, Santiago de Chile) según el modelo de datos; finalidades, menores y plazos quedan `PENDIENTE` hasta M14. Se muestra un aviso de borrador | No redactar contenido legal sin revisión | Confirmada (2026-12-08, Fase 3 aprobada) |
| T-23 | 2026-12-08 | `contadores/reclamaciones` se puede leer sin sesión (solo `get`) y guarda también `ultimoCodigo`; así el formulario calcula el siguiente número y las reglas verifican que la hoja exista sin armar el código con ceros | El cliente necesita leer el contador dentro de la transacción; el documento solo revela cuántas hojas hay | Propuesta (Fase 4) |
| T-24 | 2026-12-08 | La solicitud de matrícula no incluye `comoSeEntero` (no hay opciones definidas). Como hay un solo turno (Q-06), guarda `turno: 'manana'` sin preguntarlo | No inventar opciones (R2) | Propuesta (Fase 4; turno ajustado con Q-06) |
| T-25 | 2026-12-08 | Mientras se decide Q-18, la copia de la hoja de reclamación es la constancia en pantalla (imprimir o guardar en PDF), opción (a) de `04_reglas_de_seguridad.md` §6 | Spark no envía correos arbitrarios | Confirmada (2026-12-08, Q-18: sin copia por correo) |
| T-26 | 2026-12-08 | Los formularios (React Hook Form + Zod) y Firebase se cargan solo al usarse; App Check se activa solo con `VITE_RECAPTCHA_SITE_KEY` y nunca con los emuladores | Landing liviana; desarrollo local sin reCAPTCHA | Propuesta (Fase 4) |
| T-27 | 2026-12-08 | App Check usa **Fraud Defense (reCAPTCHA Enterprise)** con `ReCaptchaEnterpriseProvider` y TTL de 1 día. La consola ya no permite registrar apps nuevas con reCAPTCHA v3 clásico. El registro no pidió facturación; el nivel gratuito es de 10 000 verificaciones al mes | Única vía disponible; TTL de 1 día para gastar pocas verificaciones (R5) | Confirmada (2026-12-08, registrada por el usuario sin facturación) |
| T-28 | 2026-12-09 | Logo oficial: el diseño entregado por el usuario (libro abierto, π y Σ con órbita, cinta "NEXUM") recoloreado con la paleta del sitio, variante C. Se recorta según el tamaño: emblema completo en login, portada e imagen al compartir; π, Σ y órbita en el menú; solo π en el favicon de 16 y 32 px | El usuario pidió respetar su diseño y que al achicarse no se vea apretado | Confirmada (2026-12-09) |
| T-29 | 2026-12-09 | Comunicados: el alumno activo lee todo comunicado ya visible, sin filtrar por destinatario | Un solo turno (Q-06) y sin perfil de apoderado (Q-11, Q-19): ahorra un `get()` por lectura | Propuesta (Fase 6) |
| T-30 | 2026-12-09 | La intranet toma la lista y los nombres de los cursos de `src/content/cursos.ts` (no lee `cursos` de Firestore); clases, material, banco y simulacros sí vienen de Firestore. Las consultas filtran por un solo campo y ordenan en el navegador, sin índices compuestos | Menos lecturas y nada que configurar en la consola | Propuesta (Fase 6) |
| T-31 | 2026-12-09 | Caché en memoria por sesión para las lecturas de la intranet; se vacía al cerrar sesión y las claves de datos personales llevan el uid | Presupuesto de lecturas del plan Spark (docs/03) y privacidad entre cuentas en el mismo navegador | Propuesta (Fase 6) |
| T-32 | 2026-12-09 | Simulacro: el progreso se guarda en `localStorage` del navegador y se envía una sola vez; el tiempo termina con la duración o con el cierre de la ventana, lo que ocurra primero, y al llegar a cero se envía solo | Sin backend para controlar el tiempo (docs/04 §6.4) | Propuesta (Fase 6) |
| T-33 | 2026-12-09 | Los números de cuenta van en `configuracion/privada` (lectura: alumno activo y admin), no en el código ni en el repositorio. Sin ese documento, la pantalla de pagos pide escribir por WhatsApp | Los números no deben quedar en el historial de GitHub ni en el JavaScript público | Confirmada (2026-12-09) |
| T-34 | 2026-12-09 | Importación de notas sin librería de Excel: CSV (`,` o `;`) o pegado directo de celdas copiadas de Excel (tabulaciones), con vista previa que marca DNI no encontrado y notas fuera de 0 a 20. Las exportaciones pasaron a .xlsx (T-37) | Sin dependencias pesadas en el navegador; Excel abre el CSV directamente | Propuesta (Fase 7) |
| T-35 | 2026-12-09 | Calificación de simulacros: puntaje = aciertos ÷ preguntas × 20 (un decimal), sin descuento por error ni por pregunta en blanco; nota por curso = aciertos del curso ÷ preguntas del curso × 20; ranking = promedio de los simulacros con resultados publicados del ciclo, solo alumnos activos, empates comparten puesto. Las notas del simulacro se escriben al publicar resultados (antes no las ve el alumno) | No hay regla de calificación confirmada; es la opción más simple y se cambia en `src/admin/simulacros.ts`. Ver Q-21 | Confirmada (2026-12-09, Q-21) |
| T-36 | 2026-12-09 | Al aprobar una matrícula, la cuenta se crea desde el navegador del admin con una segunda instancia de Firebase Auth (la sesión del admin no se cierra) y se envía el correo de "crear contraseña" de Firebase; si falla el guardado en Firestore, la cuenta recién creada se elimina | Sin Cloud Functions (R5) | Propuesta (Fase 7) |
| T-38 | 2026-12-09 | Rendimiento y accesibilidad (Fase 8): la fuente de íconos se recorta a los 108 que usa la app (`scripts/subset-iconos.py`, de 744 KB a 11 KB; una prueba avisa si falta un ícono); se precargan las 3 fuentes que se ven al abrir la landing; `primary` pasa de `#10734F` a `#0E6B49` (casi igual a la vista) para tener contraste AA también sobre `cream-dark` | Lighthouse: contraste 4.4 en enlaces dentro de tarjetas y 744 KB de fuente en cada visita | Confirmada (2026-12-09, Fase 8 aprobada) |
| T-39 | 2026-12-09 | Prerender de la landing al compilar (`npm run build`): `dist/index.html` trae la landing ya dibujada y React la hidrata (la adopta sin redibujar); el resto de rutas usa `dist/app.html` (`firebase.json`). La cuenta regresiva sale con guiones en el HTML y se pone en hora al cargar. Las rutas viven en `src/arbolRutas.tsx`, compartidas por el navegador y el prerender | PD-22: el texto principal tardaba ~5,7 s en un celular lento simulado. Con prerender, Lighthouse móvil 100 (LCP 1,2 s). Sin servidor ni costo: el HTML se genera una vez al compilar | Confirmada (2026-12-09, PD-22) |
| T-37 | 2026-12-09 | Exportaciones en Excel real (.xlsx) generado en el navegador con `fflate` (gratis, ~8 KB): texto como texto (el DNI conserva sus ceros, nada se ejecuta como fórmula), números y fechas reales, ancho de columnas ajustado y encabezado fijo. Reemplaza el CSV. La importación de notas sigue aceptando CSV o pegado desde Excel | En la prueba con Excel del usuario (M19) el CSV perdía los ceros del DNI y no guardaba el ancho de columnas | Confirmada (2026-12-09) |

## 4. Decisiones pendientes (preguntas al usuario)

Mientras no haya respuesta, todo lo que dependa de ellas usa `PENDIENTE(...)` y figura en `PENDIENTES.md`.

| ID | Pregunta | Respuesta | Fecha | Estado |
|---|---|---|---|---|
| Q-01 | Plataforma de clases en vivo (Meet, Zoom, YouTube Live, Jitsi…) | **Google Meet.** El enlace se crea para cada clase y se comparte en la intranet | 2026-12-08 | Respondida |
| Q-02 | Estructura de pagos: ¿matrícula + cuotas? número, montos, vencimientos | **Primer mes: S/ 200. Segundo mes: S/ 300.** Se paga al inicio de cada mes. No va en la landing (C-14); se usa en la intranet y en los términos | 2026-12-08 | Respondida |
| Q-03 | Medios de pago concretos; ¿números de cuenta en la intranet?; ¿por qué canal envía el alumno su comprobante? | **Transferencia bancaria, Yape y Plin.** El comprobante se envía por WhatsApp a cualquiera de los dos números. Cuentas (2026-12-09): BCP Soles, CCI y Yape al 999 286 799 (se puede yapear desde Plin u otra app bancaria); se muestran solo en la intranet, leídas de `configuracion/privada` (T-33). Tarjetas y PagoEfectivo: se recomienda no incluirlos (requieren pasarela con comisión) | 2026-12-08 | Confirmada |
| Q-04 | Datos legales: nombre o razón social, RUC, domicilio, correo de reclamos; ¿academia formalizada? | **La academia no tiene RUC ni es empresa.** Se creará un correo para reclamos. Falta el nombre del responsable y el domicilio; qué exige el Libro de Reclamaciones sin RUC se consulta con un asesor (M14) | 2026-12-08 | Parcial |
| Q-05 | Fechas del ciclo: inicio, fin, fecha objetivo de la cuenta regresiva | **Inicio: lunes 4 de enero de 2027** (puede cambiar). Duración estimada: 7 semanas; fecha exacta de fin sin definir | 2026-12-08 | Parcial |
| Q-06 | Turnos, horarios y qué curso se dicta cada día | **Un turno mañana de 8:00 a. m. a 2:00 p. m., con un descanso.** Varios salones; se dictan los 4 cursos con 4 docentes. Falta qué curso va cada día | 2026-12-08 | Parcial |
| Q-07 | Temario / sílabo real por curso (semanas y temas) | Pendiente (el usuario lo enviará) | 2026-12-08 | Sin respuesta |
| Q-08 | Docentes: nombre, curso, formación, foto y autorización de publicación | Pendiente (el usuario lo enviará) | 2026-12-08 | Sin respuesta |
| Q-09 | Contacto: correo, teléfono, horario de atención | **Teléfonos 999 286 799 y 995 850 422, también WhatsApp. Atención de lunes a sábado, de 8:00 a. m. a 8:00 p. m.** Falta el correo | 2026-12-08 | Parcial |
| Q-10 | ¿Se entrega certificado o constancia? | **No se entrega certificado ni constancia** (son clases de reforzamiento) | 2026-12-08 | Respondida |
| Q-11 | Cuentas de alumnos: ¿correo del alumno o del apoderado? ¿El apoderado tiene acceso propio? | **La cuenta usa el correo del alumno.** El padre o apoderado no tiene perfil propio | 2026-12-08 | Respondida |
| Q-12 | Ranking: ¿visible a los demás? (propuesta: nombre + inicial del apellido, sin asistencia) | **El ranking muestra solo el nombre y la inicial del apellido** | 2026-12-08 | Respondida |
| Q-13 | Login: ¿solo correo/contraseña o también Google? | **Solo correo y contraseña.** Las cuentas las crea el admin al aprobar la matrícula (más simple; muchos alumnos menores no tienen cuenta de Google propia) | 2026-12-08 | Respondida |
| Q-14 | Correos de los administradores | Dos correos del usuario por ahora (no se guardan en el repositorio); el resto se enviará después. El primer admin ya se creó (M9) | 2026-12-08 | Parcial |
| Q-15 | Nombre final del sitio en Hosting (`.web.app`) | **`academianexum.web.app`** (sitio creado el 2026-12-08; `academia-nexum` estaba reservado por otro proyecto) | 2026-12-08 | Respondida |
| Q-16 | Textos de marketing (misión, visión, beneficios, metodología, FAQ, "docentes de universidades top", "más de 600 problemas"): ¿aprobar, editar o pendiente? | — | — | Sin respuesta |
| Q-17 | ¿Se incluyen UNALM y UNFV en las listas de universidades? | **Se listan UNI, UNMSM, UNALM, UNFV y UNAC** (más PUCP del documento maestro y "Otra"). El usuario dijo "etc.": se le propone ampliar la lista | 2026-12-08 | Parcial |
| Q-18 | ¿Cómo se envía la copia de la hoja de reclamación al correo del consumidor sin backend? (opciones en `04_reglas_de_seguridad.md` §6) | **No se envía copia por correo.** La copia es la constancia en pantalla, imprimible o guardable en PDF (T-25) | 2026-12-08 | Respondida |
| Q-19 | Destinatarios de comunicados: ¿existe la opción "Solo apoderados"? (depende de Q-11) | **No hay opción "Solo apoderados"**: el apoderado no tiene acceso propio (Q-11) | 2026-12-08 | Respondida |
| Q-20 | Conceptos de pago adicionales (el prototipo muestra "Reserva de vacante" y "Taller de reforzamiento"): ¿existen? | — | — | Sin respuesta |
| Q-21 | Calificación de simulacros: ¿se descuenta por respuesta incorrecta? ¿El ranking promedia todos los simulacros o solo algunos? (propuesta en T-35) | **No se descuenta por respuesta incorrecta; el ranking promedia los simulacros (T-35)** | 2026-12-09 | Respondida |
