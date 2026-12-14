# 05 · Pantallas y rutas

Prototipos en `docs/prototipo/stitch_sitio_web_academia_nexum/<carpeta>/code.html`. "A diseñar" = no hay prototipo; sigue el estilo de las pantallas existentes.
Toda pantalla con datos tiene estados de **carga**, **vacío** y **error**.

## 1. Públicas (`PublicLayout`: header con menú móvil + footer)

| Ruta | Propósito | Datos | Acciones | Prototipo | Cambios respecto al prototipo |
|---|---|---|---|---|---|
| `/` | Landing | `src/content` → luego `configuracion`, `cursos`, `docentes`, `noticias` | CTA a `/matricula`, "Intranet" a `/login`, "Ver sílabo" a `/cursos/:slug`, enviar contacto | `nexum_p_gina_de_inicio` | Enlaces corregidos; teléfono, correo, horario, fecha, turnos, docentes, temas, FAQ, misión/visión y noticias → `PENDIENTE` o Firestore; hero con imagen local; footer con rutas legales reales; universidades según T-10 |
| `/matricula` | Solicitud de matrícula en 3 pasos | Turnos (Q-06), universidades | Enviar solicitud | `nexum_matr_cula` | Se conecta a Firestore; turnos y horarios `PENDIENTE`; se añade correo del alumno si Q-11 lo pide; texto de éxito sin prometer "en las próximas horas" ni WhatsApp hasta tener Q-09 |
| `/cursos/:slug` | Sílabo de un curso | `cursos/{slug}` | Cambiar de curso, descargar PDF (si existe) | `nexum_s_labo_del_curso` | El temario del prototipo (6 semanas por curso) es inventado → `PENDIENTE` (Q-07). Slug inválido → 404 |
| `/cronograma` | Calendario del ciclo | `eventosCronograma`, `ciclos` | Cambiar de mes | `nexum_cronograma_verano_2027` | Fechas 11 ene – 27 feb y simulacros de sábado son inventados → `PENDIENTE` (Q-05, Q-06); "constancias digitales" depende de Q-10 |
| `/libro-de-reclamaciones` | Registrar reclamo o queja | Datos legales (Q-04) | Registrar, imprimir constancia | `nexum_libro_de_reclamaciones` | "NEXUM Academia Virtual S.A.C." y "N.º 2026-000148" son inventados; el número se genera al enviar (T-06); se agregan campos legales (menor de edad, apoderado, bien contratado, monto) |
| `/politica-de-privacidad` | Texto legal | Q-04, Q-09 | — | `nexum_pol_tica_de_privacidad` | Texto = borrador; responsable, correo ARCO y finalidades → `PENDIENTE` hasta M14 |
| `/terminos-y-condiciones` | Texto legal | Q-04 | — | A diseñar (estilo de privacidad) | Contenido `PENDIENTE` hasta M14 |
| `/login` | Inicio de sesión | — | Ingresar, ir a recuperar | `nexum_acceso_a_intranet` | Correo + contraseña, sin pestañas Alumno/Admin (T-07); "Continuar con Google" solo si Q-13 |
| `/recuperar-contrasena` | Enviar correo de restablecimiento | — | Enviar | A diseñar | Mensaje neutro (no revela si el correo existe) |
| `*` | Página 404 | — | Volver al inicio | A diseñar | — |

### Secciones de la landing (anclas)
`#inicio` · `#dirigido` · `#nosotros` · `#cursos` · `#metodologia` · `#horarios` · `#docentes` · `#universidades` · `#material` · `#pagos` · `#noticias` · `#preguntas` · `#contacto`.
No van: precios, mapa/sede, descuentos/becas, clase de prueba/diagnóstico, testimonios, botón flotante de WhatsApp, redes sociales (C-14). Excepción (T-46): sección `#becas` del concurso de becas e Instagram en Contacto y en el pie.

## 2. Intranet del alumno (`AlumnoLayout`, rol `alumno` activo)

Sidebar (del prototipo): Inicio · Mis cursos · Clases grabadas · Material · Banco de preguntas · Simulacros · Notas y progreso · Asistencia · Ranking · Pagos · Comunicados · Perfil · Cerrar sesión.

| Ruta | Propósito | Datos | Acciones | Prototipo | Cambios |
|---|---|---|---|---|---|
| `/intranet` | Dashboard | `clasesEnVivo` (próxima), `notas`, `asistencias`, `ranking`, `pagos`, `comunicados` | Unirse a clase en vivo, ir a cursos | `nexum_intranet_inicio` | "Sala Zoom 01" → según Q-01; KPI "puesto" solo si Q-12 |
| `/intranet/cursos` | Lista de cursos | `cursos` | Abrir curso | A diseñar (tarjetas de "Accesos rápidos") | — |
| `/intranet/cursos/:slug` | Detalle del curso | `cursos/{slug}`, `clases`, `materiales` del curso | Ver clase, abrir material | A diseñar | — |
| `/intranet/clases` | Videoteca | `clases` (paginado) | Filtrar por curso/semana, reproducir | `nexum_intranet_clases_grabadas` | Estado "Visto/No visto" se guarda en `localStorage` (no en Firestore, para ahorrar escrituras) |
| `/intranet/material` | Biblioteca | `materiales` | Filtrar, abrir en Drive | `nexum_intranet_material_acad_mico` | "Descargar PDF" abre el enlace de Drive; sin tamaños de archivo |
| `/intranet/banco-de-preguntas` | Práctica | `bancoPreguntas` (paginado) | Filtrar curso/tema/dificultad, responder, ver solución | A diseñar (estilo de simulacro) | — |
| `/intranet/simulacros` | Lista de simulacros | `simulacros` publicados + `get` de su intento | Rendir / ver resultados | A diseñar | — |
| `/intranet/simulacros/:id` | Rendir | `simulacros/{id}` | Responder, navegar, finalizar (envío único) | `nexum_intranet_simulacro_en_l_nea` | Progreso en `localStorage`; confirmación antes de enviar; bloqueado si ya existe intento o fuera de ventana |
| `/intranet/simulacros/:id/resultados` | Resultados | `intentos/{id}_{uid}`, `solucionarios/{id}` | Ver solucionario | `nexum_intranet_resultados_del_simulacro` | Sin "Nuevo intento" (T-03); solo visible si `resultadosPublicados`; "Descargar PDF" solo si hay enlace de Drive |
| `/intranet/notas` | Notas y progreso | `notas` | — | `nexum_intranet_notas_y_progreso` | Columnas dinámicas según evaluaciones reales |
| `/intranet/asistencia` | Calendario de asistencia | `asistencias` | Cambiar de mes | `nexum_intranet_asistencia` | — |
| `/intranet/ranking` | Cuadro de mérito | `ranking/{cicloId}` | — | `nexum_intranet_ranking` | Según Q-12: nombre corto, sin asistencia de otros; el propio alumno resaltado |
| `/intranet/pagos` | Estado de cuotas | `pagos`, `configuracion` (instrucciones) | Ver instrucciones de pago | `nexum_intranet_pagos` | Sin "Subir comprobante" (T-02); conceptos y montos reales (Q-02, Q-20) |
| `/intranet/comunicados` | Comunicados | `comunicados` | — | A diseñar | — |
| `/intranet/perfil` | Datos propios y contraseña | `users/{uid}`, `alumnos/{uid}` | Cambiar contraseña (reautenticación) | A diseñar | El alumno no edita sus datos; pide cambios al admin |

## 3. Admin (`AdminLayout`, rol `admin`)

Sidebar: Dashboard · Matrículas · Alumnos · Docentes · Cursos y sílabos · Cronograma · Clases grabadas · Clases en vivo · Material · Notas · Asistencia · Banco de preguntas · Simulacros · Pagos · Comunicados · Noticias · Reclamaciones · Mensajes · Reportes · Configuración · Cerrar sesión.

| Ruta | Propósito | Acciones principales | Prototipo | Cambios |
|---|---|---|---|---|
| `/admin` | KPIs y alertas | Ir a matrículas, pagos, reclamaciones | `nexum_admin_dashboard` | KPIs con `getCountFromServer`; cifras del prototipo (128, 92.4 %…) son demo |
| `/admin/matriculas` | Solicitudes | Filtrar, buscar, ver detalle, aprobar, rechazar con motivo | `nexum_admin_gesti_n_de_matr_culas` | Aprobar crea la cuenta (CU-05) |
| `/admin/alumnos` | Alumnos | Editar, dar de baja, reenviar correo de contraseña | A diseñar | — |
| `/admin/docentes` | Docentes | CRUD, publicar | A diseñar | Exige autorización (Q-08) para publicar |
| `/admin/cursos` | Cursos y sílabos | Editar descripción, objetivos, semanas, PDF | A diseñar | — |
| `/admin/cronograma` | Eventos | CRUD de eventos | A diseñar | — |
| `/admin/clases` | Clases grabadas y en vivo | Pegar enlace YouTube → `youtubeId`; programar clase en vivo | A diseñar | — |
| `/admin/material` | Material | Pegar enlace de Drive, curso, semana, tipo | `nexum_admin_material_y_notas` | Sin subida de archivo (T-02) |
| `/admin/notas` | Notas | Tabla editable, importar CSV/Excel con vista previa | `nexum_admin_material_y_notas` (#notas) | Validación 0–20 |
| `/admin/asistencia` | Asistencia | Marcar por fecha, curso y turno | A diseñar | — |
| `/admin/banco-de-preguntas` | Banco | CRUD con vista previa KaTeX | A diseñar | — |
| `/admin/simulacros` | Simulacros | Crear, clave aparte, publicar, corregir en lote, publicar resultados, recalcular ranking | A diseñar | — |
| `/admin/pagos` | Pagos | Crear cuotas, validar, exportar | `nexum_admin_gesti_n_de_pagos` | "Notificar" → copia un texto para enviar por el canal de Q-03 (no hay envío automático) |
| `/admin/comunicados` | Comunicados | Publicar, programar | `nexum_admin_comunicados` | "Solo apoderados" según Q-19 |
| `/admin/noticias` | Noticias públicas | CRUD, publicar | A diseñar | — |
| `/admin/reclamaciones` | Libro de reclamaciones | Ver, responder, cambiar estado | A diseñar | Muestra días transcurridos vs. plazo legal |
| `/admin/mensajes` | Mensajes de contacto | Marcar atendido | A diseñar | — |
| `/admin/reportes` | Reportes | Rango de fechas, exportar CSV | `nexum_admin_reportes` | Exporta CSV (el botón PDF del prototipo se omite salvo que se pida) |
| `/admin/configuracion` | Ajustes | Ciclo activo, fechas, turnos, contacto, medios de pago | A diseñar | — |

## 3b. Panel docente (`DocenteLayout`, rol `docente`, o `admin` con `cursoSlug`; T-47)
Todas las pantallas se limitan al curso del docente (`users/{uid}.cursoSlug`); son las mismas del admin con el curso fijo.
| Ruta | Pantalla | Acciones | Notas |
|---|---|---|---|
| `/docente` | Inicio | Accesos a clases, material, notas y asistencia; ver el sílabo | Sin curso asignado: aviso, no se abre nada |
| `/docente/clases` | Clases grabadas y en vivo de su curso | Agregar, editar, borrar | — |
| `/docente/material` | Material de su curso | Agregar, editar, borrar | Enlaces de Drive (T-02) |
| `/docente/notas` | Notas de su curso | Tabla editable | Sin DNI ni importación; las notas de simulacros no se editan |
| `/docente/asistencia` | Asistencia de su curso | Marcar por fecha | Un registro por alumno, día y curso |

El menú del admin que dicta un curso muestra "Mi panel docente"; el panel docente de un admin muestra "Panel admin". En `/admin/docentes` hay dos pestañas: **Accesos al panel** (dar acceso, editar rol y curso, reenviar correo, actualizar `listaClase`) y **Datos para el sitio**.

## 4. Solo desarrollo
| Ruta | Propósito |
|---|---|
| `/dev/componentes` | Catálogo de componentes (fase 2). No se incluye en el build de producción |
