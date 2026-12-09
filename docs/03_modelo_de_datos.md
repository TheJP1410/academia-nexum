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
| `solicitudesMatricula` | admin | **cualquiera** (validado) | admin |
| `configuracion` | público | admin | admin |
| `ciclos` | público | admin | admin |
| `cursos` | público | admin | admin |
| `docentes` | público (si `publicado`), admin | admin | admin |
| `eventosCronograma` | público | admin | admin |
| `clases` | alumno, admin | admin | admin |
| `clasesEnVivo` | alumno, admin | admin | admin |
| `materiales` | alumno, admin | admin | admin |
| `bancoPreguntas` | alumno, admin | admin | admin |
| `simulacros` | alumno (si `publicado`), admin | admin | admin |
| `simulacrosClaves` | admin | admin | admin |
| `solucionarios` | alumno (si resultados publicados), admin | admin | admin |
| `intentos` | el propio alumno, admin | el propio alumno (una vez) | admin |
| `notas` | el propio alumno, admin | admin | admin |
| `asistencias` | el propio alumno, admin | admin | admin |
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
| `rol` | `'alumno' \| 'admin'` | Inmutable para el propio usuario |
| `nombre` | string ≤ 120 | |
| `email` | string ≤ 254 | |
| `alumnoId` | string? | Igual al `uid` (DECISIONES T-01) |
| `activo` | bool | `false` bloquea el acceso a la intranet |
| `creadoEn` | Timestamp | |

```json
{ "rol": "alumno", "nombre": "Alumno Demo Uno", "email": "demo1@ejemplo.test", "alumnoId": "<uid>", "activo": true, "creadoEn": "<ts>" }
```

### `alumnos/{uid}`
| Campo | Tipo | Notas |
|---|---|---|
| `nombres`, `apellidos` | string ≤ 80 | |
| `dni` | string `^\d{8}$` | Dato sensible |
| `fechaNacimiento` | Timestamp | |
| `colegio` | string ≤ 120 | |
| `grado` | `'4sec' \| '5sec' \| 'egresado'` | |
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

> Nota: `instruccionesPago` es legible por el público porque `configuracion` es pública. Si Q-03 decide mostrar números de cuenta solo a alumnos, se moverá a `configuracion/privada` (lectura: alumno, admin).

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

## Presupuesto de lecturas (estimado, a validar en la fase 8)

Supuesto: `PENDIENTE("número esperado de alumnos")` → se calcula con N alumnos.
- Login: 1 lectura (`users/{uid}`) + 1 por cada `get()` de reglas en las consultas siguientes.
- Dashboard alumno: ~1 (clase en vivo) + ~10 (notas) + 1 (ranking) + ~3 (comunicados) + ~2 (pagos) ≈ 20 lecturas.
- Con N = 150 alumnos entrando 2 veces al día y navegando ~5 pantallas: ≈ 150 × 2 × 5 × 20 = 30 000 lecturas/día → dentro de 50K, pero con poco margen. Se usará caché en memoria por sesión y paginación.
