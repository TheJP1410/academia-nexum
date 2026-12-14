# 03 · Modelo de datos (Cloud Firestore)

Convenciones:
- Fechas: `Timestamp` de Firestore (se muestran en `America/Lima`). Campos `creadoEn` siempre con `serverTimestamp()`.
- Textos con longitud máxima validada en las reglas (ver `04_reglas_de_seguridad.md`).
- `cursoSlug ∈ {'algebra','aritmetica','geometria','trigonometria'}`.
- `?` = campo opcional.
- Los ejemplos usan datos **claramente ficticios** ("Alumno Demo"); no son datos reales.
- **Alumno** en la columna "Lee" significa *alumno activo* (`users/{uid}.rol == 'alumno' && activo == true`).

## Resumen de acceso

| Colección | Lee | Crea | Actualiza / borra |
|---|---|---|---|
| `users` | el propio usuario, admin | admin | admin |
| `alumnos` | el propio alumno, admin | admin | admin |
| `listaClase` | docente, admin | admin | admin |
| `solicitudesMatricula` | admin | **cualquiera** (validado) | admin |
| `configuracion` | público | admin | admin |
| `ciclos` | público | admin | admin |
| `cursos` | público | admin | admin |
| `docentes` | público (si `publicado`), admin | admin | admin |
| `eventosCronograma` | público | admin | admin |
| `clases` | alumno, docente (su curso), admin | docente (su curso), admin | docente (su curso), admin |
| `clasesEnVivo` | alumno, docente (su curso), admin | docente (su curso), admin | docente (su curso), admin |
| `materiales` | alumno, docente (su curso), admin | docente (su curso), admin | docente (su curso), admin |
| `bancoPreguntas` | alumno, admin | admin | admin |
| `simulacros` | alumno (si `publicado`), admin | admin | admin |
| `simulacrosClaves` | admin | admin | admin |
| `solucionarios` | alumno (si resultados publicados), admin | admin | admin |
| `intentos` | el propio alumno, admin | el propio alumno (una vez) | admin |
| `notas` | el propio alumno, docente (su curso), admin | docente (su curso, sin `simulacroId`), admin | docente (su curso, sin `simulacroId`), admin |
| `asistencias` | el propio alumno, docente (su curso), admin | docente (con su `cursoSlug`), admin | docente (con su `cursoSlug`), admin |
| `pagos` | el propio alumno, admin | admin | admin |
| `comunicados` | alumno (destinatario y ya visible), admin | admin | admin |
| `noticias` | público (si `publicada`), admin | admin | admin |
| `ranking` | alumno, admin | admin | admin |
| `reclamaciones` | admin | **cualquiera** (validado) | admin |
| `contadores` | admin | — | cualquiera solo +1 en `reclamaciones` (validado), admin |
| `mensajesContacto` | admin | **cualquiera** (validado) | admin |

---

## Colecciones

### `users/{uid}`
| Campo | Tipo | Notas |
|---|---|---|
| `rol` | `'alumno' \| 'admin' \| 'docente'` | Inmutable para el propio usuario. `docente` desde T-47 |
| `cursoSlug` | string? | Curso que dicta (T-47). Obligatorio si `rol == 'docente'`; opcional en un admin que también es docente; nunca en un alumno |
| `nombre` | string ≤ 120 | |
| `email` | string ≤ 254 | |
| `alumnoId` | string? | Igual al `uid` (DECISIONES T-01) |
| `activo` | bool | `false` bloquea el acceso a la intranet |
| `creadoEn` | Timestamp | |

```json
{ "rol": "alumno", "nombre": "Alumno Demo Uno", "email": "demo1@ejemplo.test", "alumnoId": "<uid>", "activo": true, "creadoEn": "<ts>" }
```

**Docente** en las tablas significa `rol` `docente` o `admin`, `activo == true` y con `cursoSlug`; "su curso" = documentos con ese `cursoSlug` (las consultas deben filtrar por él).

### `listaClase/{uid}` (T-47)
Copia mínima de la ficha para el panel docente: así un docente pone notas y asistencia sin leer `alumnos` (DNI, apoderado).
| Campo | Tipo | Notas |
|---|---|---|
| `nombres`, `apellidos` | string ≤ 80 | |
| `grado` | igual que en `alumnos` | |
| `activo` | bool | `estado == 'activo'` de la ficha |

La escribe el admin al aprobar una matrícula, al editar o dar de baja a un alumno, y con "Actualizar lista de alumnos" (Admin → Docentes).

### `alumnos/{uid}`
| Campo | Tipo | Notas |
|---|---|---|
| `nombres`, `apellidos` | string ≤ 80 | |
| `dni` | string `^\d{8}$` | Dato sensible |
| `fechaNacimiento` | Timestamp | |
| `colegio` | string ≤ 120 | |
| `grado` | `'1sec' \| '2sec' \| '3sec' \| '4sec' \| '5sec' \| 'egresado' \| 'universitario'` | |
| `universidadObjetivo` | string (código) | Lista en `src/content` (T-10, Q-17) |
| `turno` | string (id de turno del ciclo) | Q-06 |
| `apoderado` | map `{nombre, parentesco, dni, celular, correo}` | `celular ^9\d{8}$` |
| `estado` | `'activo' \| 'retirado'` | |
| `uid` | string | = id del documento |
| `cicloId` | string | |
| `solicitudId` | string | Trazabilidad con la matrícula |
| `creadoEn` | Timestamp | |

### `solicitudesMatricula/{id}` (id automático)
| Campo | Tipo | Notas |
|---|---|---|
| `alumno` | map `{nombres, apellidos, dni, fechaNacimiento, colegio, grado, correo?}` | `correo` del alumno según Q-11 |
| `apoderado` | map `{nombre, parentesco, dni, celular, correo}` | |
| `turno` | string | `'por-definir'` mientras no se decida Q-06 (T-24) |
| `universidadObjetivo` | string | |
| `aceptaPrivacidad` | `true` | Obligatorio |
| `versionPrivacidad` | string | Versión del texto aceptado (trazabilidad del consentimiento) |
| `estado` | `'pendiente' \| 'aprobada' \| 'rechazada'` | Al crear: `'pendiente'` |
| `creadoEn` | Timestamp | `== request.time` |
| `revisadoPor`, `revisadoEn`, `motivoRechazo` | ? | Solo admin |

### `configuracion/general`
| Campo | Tipo |
|---|---|
| `cicloActivoId` | string |
| `contacto` | map `{correo, telefono, horario}` |
| `mediosPago` | array de `{nombre, descripcion}` (público, sin números de cuenta) |
| `instruccionesPago` | string (solo se muestra en la intranet; Q-03) |
| `fechaCuentaRegresiva` | Timestamp |

### `configuracion/privada` (T-33)
| Campo | Tipo |
|---|---|
| `cuentas` | array de `{etiqueta, valor}` (números de cuenta y Yape) |

Lectura: alumno activo y admin. El resto de `configuracion` es público.

### `ciclos/{cicloId}`
`nombre` string, `fechaInicio` Timestamp, `fechaFin` Timestamp, `activo` bool, `turnos` array `{id, nombre, horario}`.

### `cursos/{slug}`
`nombre`, `descripcion`, `orden` int, `docenteId`?, `silabo` `{objetivos: string[], semanas: [{n: int, titulo, temas: string[]}]}`, `silaboPdfUrl`? (Drive).

### `docentes/{id}`
`nombre`, `cursoSlug`, `formacion`, `fotoUrl`?, `publicado` bool, `autorizacionPublicacion` bool (Q-08). Solo se publica si ambas son `true`.

### `eventosCronograma/{id}`
`cicloId`, `fecha` Timestamp, `tipo` `'clase'|'simulacro'|'asesoria'|'hito'`, `cursoSlug`?, `turno`?, `titulo`, `descripcion`?.

### `clases/{id}`
`cicloId`, `cursoSlug`, `semana` int, `titulo`, `fecha` Timestamp, `turno`?, `youtubeId` string `^[A-Za-z0-9_-]{11}$`, `docenteId`?, `duracion`?.

### `clasesEnVivo/{id}`
`cicloId`, `cursoSlug`, `turno`, `fechaHora` Timestamp, `enlace` (URL según Q-01), `titulo`?.

### `materiales/{id}`
`cicloId`, `cursoSlug`, `semana` int, `tipo` `'separata'|'banco'|'solucionario'|'formulario'|'otro'`, `titulo`, `descripcion`?, `driveUrl` (debe empezar con `https://drive.google.com/`).

### `bancoPreguntas/{id}`
`cursoSlug`, `tema`, `dificultad` `'basica'|'intermedia'|'avanzada'`, `enunciado` (LaTeX), `alternativas` string[5], `respuesta` int 0–4, `solucion` (LaTeX).

> El banco de práctica muestra la solución al alumno, por eso `respuesta` es legible. Las preguntas de simulacro **no** salen de aquí con su clave: se copian al simulacro sin respuesta.

### `simulacros/{id}`
| Campo | Tipo |
|---|---|
| `cicloId`, `titulo` | string |
| `fecha` | Timestamp |
| `disponibleDesde`, `disponibleHasta` | Timestamp (T-05) |
| `duracionMin` | int |
| `publicado` | bool |
| `resultadosPublicados` | bool (T-05) |
| `preguntas` | array `{enunciado, alternativas[5], cursoSlug}` — **sin respuesta** |

### `simulacrosClaves/{simulacroId}` — solo admin
`respuestas` int[] (0–4), `soluciones` string[] (LaTeX).

### `solucionarios/{simulacroId}` (T-04)
`respuestas` int[], `soluciones` string[], `publicadoEn` Timestamp. Lo escribe el admin al publicar resultados.

### `intentos/{simulacroId}_{uid}`
| Campo | Tipo | Quién |
|---|---|---|
| `simulacroId`, `alumnoId` | string | alumno (al crear) |
| `respuestas` | array de int 0–4 o `null` | alumno |
| `iniciadoEn` | Timestamp | alumno |
| `enviadoEn` | Timestamp `== request.time` | alumno |
| `corregido` | bool (`false` al crear) | admin |
| `puntaje`, `aciertosPorCurso`, `puesto` | ? | **solo admin** |

### `notas/{id}`
`alumnoId`, `cicloId`, `cursoSlug`, `evaluacion` (ej. "Práctica 1", "Simulacro 3"), `nota` number 0–20, `fecha` Timestamp, `simulacroId`?.

### `asistencias/{id}`
`alumnoId`, `cicloId`, `fecha` Timestamp, `cursoSlug`?, `estado` `'presente'|'falta'|'tardanza'`.

### `pagos/{id}`
`alumnoId`, `cicloId`, `concepto` (Q-02, Q-20), `monto` number (PEN), `vence` Timestamp, `estado` `'pendiente'|'pagado'|'vencido'`, `medio`?, `operacion`?, `validadoPor`?, `validadoEn`?.

> `vencido` lo marca el admin (o la UI lo calcula al mostrar si `vence < hoy` y `estado == 'pendiente'`), porque no hay tareas programadas.

### `comunicados/{id}`
`titulo` ≤ 140, `contenido` ≤ 5000, `destinatarios` `'todos' | <turnoId>` (+ `'apoderados'` si Q-19), `publicadoEn`, `visibleDesde` Timestamp.

### `noticias/{id}` (públicas)
`titulo`, `resumen`, `contenido`, `fecha`, `publicada` bool.

### `ranking/{cicloId}`
`actualizadoEn`, `lista` array `{alumnoId, nombreCorto, promedio, puesto}`. `nombreCorto` según Q-12 (propuesta: "Nombre A.").

### `reclamaciones/{id}`
| Campo | Tipo | Notas |
|---|---|---|
| `codigo` | string `AAAA-NNNNNN` | T-06 |
| `numero` | int | Debe ser `contadores/reclamaciones.ultimo` tras el incremento |
| `creadoEn` | Timestamp | |
| `consumidor` | map `{nombres, tipoDoc: 'DNI'\|'CE', numeroDoc, domicilio?, telefono, correo}` | |
| `menorDeEdad` | bool | |
| `apoderado` | map? `{nombres, numeroDoc}` | Obligatorio si `menorDeEdad` |
| `bienContratado` | `'servicio'` | |
| `descripcionBien` | string ≤ 300 | |
| `montoReclamado` | number? | |
| `tipo` | `'reclamo' \| 'queja'` | |
| `detalle`, `pedido` | string ≤ 3000 | |
| `estado` | `'pendiente' \| 'en_proceso' \| 'respondido'` | Al crear: `'pendiente'` |
| `respuesta`, `respondidoEn`, `respondidoPor` | ? | Solo admin |

> Los campos exactos que exige la normativa se confirman en la revisión legal (M14, PENDIENTES §5).

### `contadores/reclamaciones`
`ultimo` int y `ultimoCodigo` string (id de la última hoja). Solo puede incrementarse en 1 y solo junto con la creación de la reclamación con ese número. Lectura pública (T-23).

### `mensajesContacto/{id}`
`nombre` ≤ 120, `correo` ≤ 254, `telefono`? `^9\d{8}$`, `mensaje` ≤ 2000, `creadoEn`, `atendido` (`false` al crear).

---

## Índices compuestos previstos (`firestore.indexes.json`)

| Colección | Campos |
|---|---|
| `clases` | `cicloId` ↑, `cursoSlug` ↑, `semana` ↓ |
| `materiales` | `cicloId` ↑, `cursoSlug` ↑, `semana` ↑ |
| `notas` | `alumnoId` ↑, `cicloId` ↑, `fecha` ↑ |
| `asistencias` | `alumnoId` ↑, `cicloId` ↑, `fecha` ↑ |
| `pagos` | `alumnoId` ↑, `cicloId` ↑, `vence` ↑ |
| `pagos` | `cicloId` ↑, `estado` ↑, `vence` ↑ |
| `solicitudesMatricula` | `estado` ↑, `creadoEn` ↓ |
| `comunicados` | `destinatarios` ↑, `visibleDesde` ↓ |
| `bancoPreguntas` | `cursoSlug` ↑, `tema` ↑, `dificultad` ↑ |
| `intentos` | `simulacroId` ↑, `corregido` ↑ |

## Presupuesto de lecturas y escrituras (revisado en la Fase 8)

Límites diarios del plan Spark: **50 000 lecturas, 20 000 escrituras, 20 000 borrados** (se reinician a medianoche, hora del Pacífico). Al llegar al límite Firestore rechaza operaciones hasta el reinicio; **no se cobra nada** (R5).

Datos de la revisión (código de la Fase 7):
- **El sitio público no lee Firestore.** Sus textos vienen de `src/content/`. Solo escribe al enviar la matrícula, el contacto o un reclamo (1–2 escrituras por envío).
- Todas las consultas son de un solo campo (o tienen `limit`), así que no hacen falta índices compuestos (T-30).
- La intranet guarda en caché lo que lee durante la sesión (`useDatos`): volver a una pantalla no vuelve a leer.
- Cada `get()`/`exists()` de las reglas cuenta como 1 lectura más por petición (se reutiliza dentro de la misma petición).

Lecturas por sesión de alumno (fin de ciclo, el peor caso; cada lista solo se lee al abrir su pantalla):

| Pantalla | Lecturas aprox. |
|---|---|
| Login + perfil (`users/{uid}`) | 2 |
| Inicio: clases en vivo (≤ 6) + comunicados (≤ 30) + ranking (1) | ~20 |
| Notas + asistencia + pagos (solo las suyas) | ~40 |
| Clases grabadas (de un curso) | ~20 |
| Material (de un curso) | ~15 |
| Banco de preguntas (de un curso) | ~50 |
| Simulacros + rendir uno (simulacro, solucionario) | ~10 |

- Sesión típica (inicio + 2 o 3 pantallas): **~60–100 lecturas**. Sesión que abre todo: ~160.
- Capacidad: 50 000 ÷ 100 ≈ **500 sesiones de alumno por día**. Con 2 sesiones diarias, el límite alcanza hasta unos **250 alumnos**. Con el máximo previsto de unos 60 alumnos (PD-18) se usa ~25 %.
- Panel admin: una sesión de trabajo intensa (matrículas, notas de un simulacro, reportes) lee ~500–1 500 documentos. No cambia el panorama.
- Escrituras: el día más cargado es publicar un simulacro (N intentos + N notas + ranking ≈ 2N + 2) o crear una cuota (N). Con 150 alumnos son ~300 escrituras, el **1,5 %** del límite.

Qué vigilar:
- Si el número de alumnos pasa de ~200, revisar en la consola de Firebase el uso de **Firestore → Uso** durante la primera semana de clases (M20).
- Primeras medidas si hiciera falta: paginar el banco de preguntas y las clases (`limit` + "Ver más") y bajar a 15 los comunicados de inicio.
