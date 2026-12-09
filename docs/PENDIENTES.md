# Pendientes

Todo dato que falta para lanzar. Cada uno se verá en la web como `[Pendiente: …]` mientras no se resuelva, y `npm run check:pendientes` fallará hasta que no quede ninguno en `src/`.
Al resolver uno: anotar la respuesta en `DECISIONES.md`, reemplazar el marcador y marcarlo aquí como ✅.

## 1. Datos del negocio

| ID | Dato faltante | Decisión | Dónde se usa | Estado |
|---|---|---|---|---|
| PD-01 | Plataforma y enlaces de clases en vivo | Q-01 | Dashboard alumno, `clasesEnVivo`, FAQ | ✅ Google Meet, enlace por clase (Q-01) |
| PD-02 | Estructura de pagos (matrícula, cuotas, montos, vencimientos) | Q-02, Q-20 | `/intranet/pagos`, `/admin/pagos` | 🔶 S/ 200 el primer mes y S/ 300 el segundo, al inicio de cada mes (Q-02). Falta Q-20 (otros conceptos) |
| PD-03 | Medios de pago concretos, instrucciones y canal para enviar comprobantes | Q-03 | Landing `#pagos`, `/intranet/pagos` | ✅ Transferencia (BCP y CCI) y Yape; comprobante por WhatsApp (Q-03). Los números se cargan en Firestore (M18, T-33) |
| PD-04 | Nombre o razón social, RUC, domicilio, correo de reclamos | Q-04 | Libro de Reclamaciones, privacidad, términos, footer | 🔶 Sin RUC ni empresa (Q-04). Faltan nombre del responsable, domicilio y correo; revisar con asesor (M14) |
| PD-05 | Fecha de inicio, fin y fecha de la cuenta regresiva | Q-05 | Hero, cronograma, `ciclos` | 🔶 Parcial: inicio 4 de enero de 2027 (8:00 a. m.). Falta fin exacto (~7 semanas) |
| PD-06 | Turnos, horarios y distribución de cursos por día | Q-06 | `#horarios`, matrícula (paso 3), cronograma | 🔶 Parcial: turno mañana 8:00 a. m. a 2:00 p. m. Falta curso por día |
| PD-07 | Sílabo real: objetivos, semanas y temas de cada curso; número de temas | Q-07 | `/cursos/:slug`, tarjetas de cursos | ⏳ |
| PD-08 | Docentes: nombre, curso, formación, foto, autorización | Q-08 | `#docentes`, intranet, `docentes` | ⏳ |
| PD-09 | Correo, teléfono y horario de atención | Q-09 | `#contacto`, footer, privacidad, matrícula (éxito) | 🔶 Parcial: teléfonos (WhatsApp) y horario de lunes a sábado. Falta el correo |
| PD-10 | ¿Certificado o constancia? | Q-10 | FAQ, cronograma (clausura) | ✅ No hay certificado (Q-10) |
| PD-11 | Correo de la cuenta del alumno; acceso del apoderado | Q-11, Q-19 | Matrícula, alta de alumno, comunicados | ✅ Correo del alumno; el apoderado no tiene perfil (Q-11) |
| PD-12 | Visibilidad del ranking | Q-12 | `/intranet/ranking`, dashboard | ✅ Nombre e inicial del apellido (Q-12) |
| PD-13 | Login con Google sí/no | Q-13 | `/login` | ✅ No (solo correo y contraseña) |
| PD-14 | Correos de administradores | Q-14 | M9 | 🔶 Primer admin creado (M9); faltan los demás correos |
| PD-15 | Nombre del sitio en Hosting | Q-15 | Deploy, Open Graph, sitemap | ✅ `academianexum.web.app` (Q-15) |
| PD-16 | Universidades a listar (¿UNALM, UNFV?) | Q-17 | Hero, matrícula | 🔶 UNI, UNMSM, UNALM, UNFV, UNAC, PUCP. Falta confirmar si se amplía |
| PD-17 | Copia de la reclamación al correo del consumidor | Q-18 | Libro de Reclamaciones | ✅ No: constancia en pantalla (Q-18, T-25) |
| PD-18 | Número esperado de alumnos (para el presupuesto de lecturas) | — | `03_modelo_de_datos.md` | ✅ Máximo unos 60 alumnos (muy por debajo del plan gratuito) |
| PD-19 | Logo definitivo (hoy se usa el provisional) | — | Header, favicon, Open Graph | ✅ Logo del usuario recoloreado, variante C (T-28, `docs/logo/`) |
| PD-20 | Imágenes reales (hero, docentes) | — | Landing | ⏳ (no bloquea: placeholders locales) |
| PD-21 | Regla de calificación de simulacros y del ranking | Q-21 | `/admin/simulacros`, notas, ranking | ✅ Sin descuento por error; el ranking promedia los simulacros (Q-21, T-35) |
| PD-22 | ¿Prerenderizar la landing para subir el rendimiento móvil de Lighthouse (estaba en 51–60) a ≥ 90? | — | Landing, build | ✅ Sí (2026-12-09). Hecho: móvil y escritorio en 100 (T-39) |

## 2. Textos a validar por el usuario (Q-16)

Stitch los redactó; no se publican como definitivos sin aprobación.

| ID | Texto | Ubicación en el prototipo | Estado |
|---|---|---|---|
| PT-01 | Hero: "Construye tu base en matemáticas antes del pre" + subtítulo | `nexum_p_gina_de_inicio` | ⏳ |
| PT-02 | "¿A quién va dirigido?" (4 perfiles) | ídem | ⏳ |
| PT-03 | Misión y visión | ídem | ⏳ |
| PT-04 | Beneficios: clases en vivo, "docentes de universidades top", seguimiento personalizado, material propio | ídem | ⏳ |
| PT-05 | Descripción de los 4 cursos | ídem | ⏳ |
| PT-06 | Metodología en 5 pasos (incluye "simulacros semanales", "asesorías", "reportes para ti y tu familia") | ídem | ⏳ |
| PT-07 | Material: separatas, banco de preguntas, clases grabadas ("alta definición", "acceso ilimitado") | ídem | ⏳ |
| PT-08 | FAQ (6 preguntas y respuestas; incluye "grabadas el mismo día" y certificado) | ídem | ⏳ |
| PT-09 | "Más de 600 problemas" | Noticia 3 | ⏳ |
| PT-10 | Frase del login ("Cada problema resuelto hoy…") | `nexum_acceso_a_intranet` | ⏳ |
| PT-11 | Texto del footer ("Academia virtual de matemáticas en Perú…") | Todas | ⏳ |
| PT-12 | Política de privacidad (borrador) | `nexum_pol_tica_de_privacidad` | ⏳ (requiere M14) |
| PT-13 | Términos y condiciones (no existe) | — | ⏳ (requiere M14) |

## 3. Datos inventados del prototipo (NO usar)

### 3.1 Del documento maestro, sección 3
Teléfono `+51 984 312 650`; correo `informes@nexum.edu.pe`; horario "Lunes a sábado, 8:30 a. m. – 8:00 p. m."; inicio "11 de enero de 2027" y cuenta regresiva; turnos 8:30–12:30 y 3:30–7:30 con su distribución por días; docentes Carlos Paredes, Valeria Salazar, Diego Huamán, Camila Quispe y su formación; temas 12/10/12/10 y descripciones; "docentes de universidades top" y "más de 600 problemas"; constancia digital; 3 noticias; FAQ; misión, visión, beneficios, metodología; temario semanal; fechas del cronograma, simulacros en sábado y cierre 27 feb 2027; alumnos ficticios, notas, asistencias, ranking y KPIs; "Sala Zoom 01"; "Matrícula + Cuota 1", "Cuota 2 — Febrero", "Transferencia BCP" y códigos de operación; celular `987 654 321` y `rosa.q@gmail.com`; "Hoja N.° 2026-000148"; títulos y tamaños de PDFs; preguntas de simulacro de ejemplo; texto legal de privacidad; imágenes de `lh3.googleusercontent.com`.

### 3.2 Encontrados en la revisión de la Fase 0 (no estaban en la sección 3)
| Dato inventado | Dónde | Acción |
|---|---|---|
| Razón social "NEXUM Academia Virtual S.A.C. · Lima, Perú" | `nexum_libro_de_reclamaciones` | PD-04 |
| Temario de 6 semanas por curso con títulos y descripciones (dentro del `<script>`) | `nexum_s_labo_del_curso` | PD-07 |
| Objetivos del curso de Álgebra | `nexum_s_labo_del_curso` | PD-07 |
| "Sesión de inducción, entrega de accesos a intranet" el día de inicio | `nexum_cronograma_verano_2027` | PD-05 |
| "Asesoría en vivo" los viernes | `nexum_cronograma_verano_2027`, landing | PD-06 |
| Universidades UNALM y UNFV | Landing, matrícula | PD-16 |
| Opciones de "¿Cómo te enteraste?" (Instagram o TikTok, recomendación, charla en colegio, Google) | `nexum_matr_cula` | Validar con el usuario |
| Parentescos (Madre, Padre, Hermano/a mayor, Tutor legal / Otro) | `nexum_matr_cula` | Validar con el usuario |
| "Un asesor se comunicará… en las próximas horas por WhatsApp y correo" | `nexum_matr_cula` (éxito) | PD-09 |
| "Taller gratuito: ¿Cómo organizar tu verano…?" (además podría chocar con "no clase de prueba gratis") | Landing, noticias | Eliminar |
| "Reserva de vacante", "Taller de Reforzamiento" como conceptos de pago | `nexum_intranet_pagos` | PD-02 (Q-20) |
| "Credenciales verificadas en modo demostración…" | `nexum_acceso_a_intranet` | Eliminar |
| "Usuario o DNI" como credencial | `nexum_acceso_a_intranet` | Reemplazado por T-07 |
| Destinatario "Solo apoderados" | `nexum_admin_comunicados` | PD-11 (Q-19) |
| "Prof. Diego Huamán" en comunicados, profesores en clases grabadas | Intranet, admin | PD-08 / demo |
| Duraciones de video (01:42:15…) | `nexum_intranet_clases_grabadas` | Demo |
| Ranking con nombres completos y asistencia de otros alumnos | `nexum_intranet_ranking` | PD-12 |
| Gráficos (matrículas por semana, % por universidad, rendimiento, estado de pagos 85 %) | Admin | Demo |
| "© 2027 NEXUM" | Footer | Usar el año actual de forma dinámica |

## 4. Conflictos del prototipo con las reglas del proyecto

| Conflicto | Regla | Resolución propuesta |
|---|---|---|
| "Subir comprobante" / "Regularizar" en pagos del alumno | R5 (sin Storage) | T-02 |
| Arrastrar PDF de hasta 25 MB en material del admin | R5 | T-02 (enlace de Drive) |
| "Nuevo intento" en resultados del simulacro | Sección 8 (intento único) | T-03 |
| Pestañas Alumno/Administrador en login | Rol desde `users/{uid}` | T-07 |
| Botones "Matricúlate" e "Intranet" hacia `#contacto`; enlaces `../x/X.html` rotos | Sección 4 | React Router |
| Tailwind por CDN, fuentes de Google Fonts | Sección 4 / 6 | Tailwind instalado, `@fontsource` |
| Hero sin imagen | Sección 4 | Placeholder local |
| Botón "PDF" en reportes | — | Solo CSV salvo que se pida |

## 5. Puntos legales a verificar con un asesor (M14)

Claude Code **no** da asesoría legal; estos puntos se listan para que el usuario los consulte con un abogado o contador antes del lanzamiento:

- (Fase 4) Textos del Libro de Reclamaciones: definiciones de reclamo y queja, plazo de respuesta ("quince días hábiles") y la leyenda sobre INDECOPI. Confirmar que estén vigentes y si basta la constancia en pantalla (T-25, Q-18).

1. **Formalización:** si la academia no tiene RUC, cómo operar el Libro de Reclamaciones y la política de privacidad (Q-04).
2. **Libro de Reclamaciones virtual:** campos obligatorios, numeración correlativa, envío de copia al correo del consumidor (Q-18) y plazo de respuesta vigente.
3. **Ley 29733 y su reglamento vigente:** reglas de consentimiento para menores de edad según su edad, si corresponde inscribir el banco de datos personales ante la autoridad de protección de datos, y cómo informar que los datos se almacenan en servidores de Google fuera del Perú (flujo transfronterizo).
4. **Plazo de conservación** de los datos de matrículas rechazadas, alumnos retirados y reclamaciones.
5. **Términos y condiciones:** condiciones del servicio, política de devoluciones, uso de grabaciones y material.
6. **Autorización de docentes** para publicar nombre y foto (Q-08).

## 6. Riesgo de calendario

Hoy es 2026-12-08. Si el ciclo empieza a inicios de enero de 2027 (dato aún no confirmado, Q-05), quedan pocas semanas para las fases 1 a 9. Conviene definir pronto qué es imprescindible para el inicio (por ejemplo: sitio público + matrícula + login + clases y material) y qué puede llegar durante el ciclo (ranking, reportes, importación de Excel).

## 7. Marcadores `PENDIENTE()` en el código (Fase 3)

`npm run check:pendientes` los lista con archivo y línea. Hoy son 26:

| Archivo | Marcadores | IDs |
|---|---|---|
| `src/content/sitio.ts` | Inicio y fin del ciclo; correo, teléfono y horario; razón social, RUC, domicilio, correo de reclamos/ARCO; eventos del cronograma | PD-04, PD-05, PD-06, PD-09 |
| `src/content/cursos.ts` | Por cada curso (×4): descripción y número de temas (el objetivo y el temario se generan con el mismo helper) | PT-05, PD-07 |
| `src/content/landing.ts` | Frase del hero; misión; visión; beneficios; metodología; turnos; plataforma de clases en vivo; docentes; medios de pago; preguntas frecuentes | PT-01, PT-03, PT-04, PT-06, PD-06, PD-01, PD-08, PD-03, PT-08 |
| `src/content/legal.ts` | Finalidades; datos de menores; plazo de conservación; servicio; matrícula y pagos; uso de la intranet; propiedad intelectual | PT-12, PT-13, Q-02 (M14) |

Los textos de Stitch PT-02, PT-07 y PT-09 no se usan: "¿A quién va dirigido?" muestra solo los 4 perfiles confirmados (C-06) sin descripciones, y la sección de material describe solo lo que hace el sistema (decisión T-18).
