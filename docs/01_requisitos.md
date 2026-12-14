# 01 · Requisitos

> Todo dato concreto (fechas, horarios, montos, nombres) sale de `DECISIONES.md`. Lo que falte se marca `PENDIENTE(...)`.

## 1. Actores

| Actor | Descripción | Acceso |
|---|---|---|
| **Visitante** | Cualquier persona en la web pública (postulante, apoderado, curioso) | Sin sesión |
| **Alumno** | Matriculado y aprobado por el admin; cuenta con `rol: 'alumno'` y `activo: true` | `/intranet/*` |
| **Admin** | Coordinación de NEXUM; cuenta con `rol: 'admin'` | `/admin/*` |
| **Apoderado** | Padre, madre o tutor. Hoy solo es un dato dentro de la matrícula. Si Q-11 decide que tiene acceso propio, se agregará como actor | `PENDIENTE("Q-11 acceso del apoderado")` |
| **Docente** | Aparece como dato público (nombre, curso, formación). Desde T-47 inicia sesión en `/docente`: clases, material, notas y asistencia **solo de su curso**. De los alumnos ve solo nombre y grado. Un admin puede ser también docente de un curso | Cuenta creada por el admin en Admin → Docentes → Accesos al panel |

## 2. Requisitos funcionales

### 2.1 Visitante (sitio público)
- RF-V01. Ver la landing con: inicio (hero + CTA + cuenta regresiva), público objetivo, nosotros (misión, visión, por qué NEXUM), cursos (4 tarjetas), metodología, modalidad y horarios, plana docente, universidades objetivo (solo nombres), material (vista previa bloqueada), medios de pago (informativo, sin precios), noticias, preguntas frecuentes, contacto.
- RF-V02. Ver el sílabo de cada curso en `/cursos/:slug`.
- RF-V03. Ver el cronograma del ciclo en `/cronograma`.
- RF-V04. Enviar una solicitud de matrícula en 3 pasos (alumno, apoderado, turno y confirmación) con aceptación obligatoria de la política de privacidad.
- RF-V05. Enviar un mensaje de contacto.
- RF-V06. Registrar una hoja en el Libro de Reclamaciones y obtener su número como constancia (imprimible).
- RF-V07. Leer la política de privacidad y los términos y condiciones.
- RF-V08. Ir a `/login` desde "Intranet" y a `/matricula` desde "Matricúlate".
- RF-V09. Ver una página 404 ante rutas inexistentes.

### 2.2 Alumno (intranet)
- RF-A01. Iniciar sesión, recuperar contraseña, cerrar sesión, cambiar su contraseña.
- RF-A02. Dashboard: próxima clase en vivo, KPIs propios (promedio, asistencia, puesto, cuota pendiente), gráfico de progreso en simulacros, últimos comunicados, accesos a los 4 cursos.
- RF-A03. Ver sus cursos y el detalle de cada uno (sílabo, clases y material del curso).
- RF-A04. Ver clases grabadas (YouTube embebido) filtrando por curso y semana.
- RF-A05. Abrir material (enlaces de Drive) por curso y semana.
- RF-A06. Practicar con el banco de preguntas (filtros por curso, tema y dificultad; ver solución).
- RF-A07. Ver la lista de simulacros; rendir uno dentro de su ventana (temporizador, navegación, progreso guardado en el navegador, **envío único**).
- RF-A08. Ver resultados y solucionario **solo después** de que el admin publique la corrección.
- RF-A09. Ver sus notas (tabla + gráficos), su asistencia (calendario), el ranking (según Q-12), sus pagos (solo lectura + instrucciones según Q-03) y los comunicados dirigidos a él.
- RF-A10. Nunca ver datos personales, notas, asistencias, pagos ni intentos de otro alumno.

### 2.3 Admin
- RF-AD01. Dashboard con KPIs reales (alumnos activos, matrículas pendientes, pagos pendientes, asistencia promedio) y alertas (pagos por validar, reclamaciones nuevas).
- RF-AD02. Matrículas: listar, filtrar, ver detalle, **aprobar** (crea la cuenta del alumno, `users/{uid}`, `alumnos/{uid}` y envía correo para definir contraseña) o **rechazar** con motivo.
- RF-AD03. Alumnos: editar, dar de baja (`estado: 'retirado'`, `activo: false`).
- RF-AD04. Gestionar docentes, cursos y sílabos, cronograma y configuración general (ciclo activo, fechas, contacto, medios de pago).
- RF-AD05. Clases grabadas (pegar enlace de YouTube → se extrae `youtubeId`), clases en vivo (enlace según Q-01), material (pegar enlace de Drive).
- RF-AD06. Notas: tabla editable + importación CSV/Excel con vista previa y validación. Asistencia por fecha.
- RF-AD07. Banco de preguntas y simulacros: editor con vista previa KaTeX y clave aparte; corrección en lote; publicar resultados y solucionario; recalcular ranking.
- RF-AD08. Pagos: crear cuotas, marcar como pagado/validado con medio y n.º de operación.
- RF-AD09. Comunicados (con destinatarios y fecha programada) y noticias públicas.
- RF-AD10. Reclamaciones (responder y cambiar estado) y mensajes de contacto (marcar atendido).
- RF-AD11. Reportes (rendimiento por curso, asistencia, pagos) con exportación a CSV.

## 3. Requisitos no funcionales

| ID | Requisito | Criterio verificable |
|---|---|---|
| RNF-01 | **Costo cero** | Solo Firebase Spark (Hosting, Auth, Firestore, App Check), Google Drive y YouTube. Ningún servicio pide tarjeta |
| RNF-02 | **Límites Spark** | Uso diario estimado bajo 50K lecturas y 20K escrituras de Firestore y 360 MB de transferencia de Hosting. Paginación, sin listeners sobre colecciones completas, conteos con `getCountFromServer` |
| RNF-03 | **Responsive** | Correcto en 390, 768 y 1440 px; sidebar colapsable en móvil |
| RNF-04 | **Accesibilidad** | Contraste AA, `alt` en imágenes, `label` en campos, navegación con teclado, foco visible |
| RNF-05 | **Rendimiento** | Lighthouse ≥ 90 en la landing; imágenes WebP dimensionadas; code splitting por zona |
| RNF-06 | **Privacidad** | Datos de menores protegidos por reglas; mínimo de datos necesarios; consentimiento explícito; sin datos reales en el repo ni en el emulador |
| RNF-07 | **Seguridad** | Reglas de Firestore con todo lo no listado denegado; tests de reglas en verde; App Check en formularios públicos |
| RNF-08 | **Veracidad** | Ningún dato inventado aparece como real; `check:pendientes` debe pasar antes de desplegar |
| RNF-09 | **Idioma** | Español (Perú), fechas en formato `dd/mm/aaaa` y zona horaria `America/Lima` |
| RNF-10 | **Mantenibilidad** | TypeScript estricto, textos editables en `src/content/`, ESLint + Prettier sin errores |

## 4. Casos de uso principales

### CU-01 Matricularse (visitante)
1. El visitante entra a `/matricula`.
2. Paso 1: datos del alumno (nombres, apellidos, DNI de 8 dígitos, fecha de nacimiento, colegio, grado, universidad objetivo).
3. Paso 2: datos del apoderado (nombre, parentesco, DNI, celular de 9 dígitos, correo).
4. Paso 3: turno, "¿cómo te enteraste?", acepta la política de privacidad.
5. El sistema valida (Zod + reglas) y crea `solicitudesMatricula/{id}` con `estado: 'pendiente'`.
6. Se muestra la pantalla de éxito.
- **Alternos:** datos inválidos → mensajes por campo; App Check falla o no hay red → mensaje de error y el formulario no se pierde.

### CU-02 Iniciar sesión (alumno o admin)
1. Ingresa correo y contraseña en `/login`.
2. Firebase Auth valida; la app lee `users/{uid}`.
3. Si `rol == 'admin'` → `/admin`; si `rol == 'alumno'` y `activo` → `/intranet`; si no → mensaje "cuenta inactiva" y cierre de sesión.
- **Alterno:** olvidó su contraseña → `/recuperar-contrasena` envía correo de restablecimiento (mensaje neutro, no revela si el correo existe).

### CU-03 Ver clase grabada (alumno)
1. Entra a `/intranet/clases`, filtra por curso y semana.
2. Abre una clase: se muestra el reproductor de YouTube embebido (`youtube-nocookie.com`).

### CU-04 Rendir simulacro (alumno)
1. En `/intranet/simulacros` elige un simulacro disponible (dentro de su ventana y sin intento previo).
2. Responde con temporizador; el progreso se guarda en `localStorage`.
3. Al finalizar (o al acabarse el tiempo) se crea **una vez** `intentos/{simulacroId}_{uid}`.
4. Ve "Enviado, espera la publicación de resultados".
- **Alterno:** ya existe el intento → las reglas rechazan la creación y la UI muestra el estado.

### CU-05 Aprobar matrícula (admin)
1. En `/admin/matriculas` abre una solicitud pendiente.
2. Pulsa "Aprobar": con una instancia secundaria de Firebase se crea la cuenta (correo según Q-11, contraseña aleatoria temporal).
3. Se crean `users/{uid}` (`rol: 'alumno'`, `activo: true`) y `alumnos/{uid}`; la solicitud pasa a `aprobada` con `revisadoPor` y `revisadoEn`.
4. Se envía `sendPasswordResetEmail` para que el alumno defina su contraseña.
- **Alterno:** el correo ya tiene cuenta → error claro, nada se escribe. Rechazar → `estado: 'rechazada'` + `motivoRechazo`.

### CU-06 Publicar notas (admin)
1. En `/admin/notas` elige curso y evaluación.
2. Edita en la tabla o importa CSV/Excel → vista previa con validación (0–20, alumnos existentes).
3. Guarda en lote (`writeBatch`, máx. 500 por lote).

### CU-07 Validar pago (admin)
1. El alumno envía su comprobante por el canal de Q-03 (fuera del sistema).
2. En `/admin/pagos` el admin busca la cuota, registra medio y n.º de operación y la marca `pagado` (`validadoPor`, `validadoEn`).

### CU-08 Responder reclamo (admin)
1. En `/admin/reclamaciones` abre la hoja.
2. Escribe la respuesta, cambia el estado y registra `respondidoEn`.
3. Envía la respuesta al consumidor según Q-18 (dentro del plazo legal; ver PENDIENTES §5).

### CU-09 Corregir simulacro y publicar ranking (admin)
1. Abre el simulacro cerrado; la app lee `simulacrosClaves/{id}` y todos los `intentos` de ese simulacro.
2. Calcula puntajes en el navegador, guarda en lote `puntaje`, `aciertosPorCurso`, `corregido: true` y crea `notas` asociadas.
3. Publica: escribe `solucionarios/{id}` y `resultadosPublicados: true`.
4. Recalcula el ranking → `ranking/{cicloId}`.
