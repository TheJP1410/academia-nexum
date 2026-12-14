# 04 · Reglas de seguridad

Sin backend propio, **`firestore.rules` es la única barrera real**. Las rutas protegidas de React son solo experiencia de usuario. Se guardan datos de menores de edad (Ley 29733).

Principio: **todo lo no listado está denegado** (`match /{document=**} { allow read, write: if false; }`).

## 1. Funciones auxiliares

```
function signedIn()      { return request.auth != null; }
function perfil()        { return get(/databases/$(database)/documents/users/$(request.auth.uid)).data; }
function isAdmin()       { return signedIn() && perfil().rol == 'admin'; }
function isAlumno()      { return signedIn() && perfil().rol == 'alumno' && perfil().activo == true; }
function esDueno(id)     { return signedIn() && request.auth.uid == id; }
function soloCampos(ks)  { return request.resource.data.keys().hasOnly(ks); }
function tieneCampos(ks) { return request.resource.data.keys().hasAll(ks); }
function str(v, max)     { return v is string && v.size() > 0 && v.size() <= max; }
function dni(v)          { return v is string && v.matches('^[0-9]{8}$'); }
function celular(v)      { return v is string && v.matches('^9[0-9]{8}$'); }
function correo(v)       { return v is string && v.size() <= 254 && v.matches('^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$'); }
```

Nota de costo: cada `get()` en las reglas cuenta como una lectura. Por eso `alumnoId == uid` (DECISIONES T-01): "lo suyo" se comprueba sin `get()` extra.

## 2. Matriz colección × rol × operación

Leyenda: ✅ permitido · ❌ denegado · ⚠️ permitido con condiciones (ver §3).

| Colección | Anónimo R | Anónimo W | Alumno R | Alumno W | Admin R | Admin W |
|---|---|---|---|---|---|---|
| `users/{uid}` | ❌ | ❌ | ⚠️ solo el suyo | ❌ | ✅ | ✅ |
| `alumnos/{uid}` | ❌ | ❌ | ⚠️ solo el suyo | ❌ | ✅ | ✅ |
| `solicitudesMatricula` | ❌ | ⚠️ create validado | ❌ | ⚠️ create validado | ✅ | ✅ |
| `configuracion` (salvo `privada`) | ✅ | ❌ | ✅ | ❌ | ✅ | ✅ |
| `configuracion/privada` | ❌ | ❌ | ✅ (activo) | ❌ | ✅ | ✅ |
| `ciclos` | ✅ | ❌ | ✅ | ❌ | ✅ | ✅ |
| `cursos` | ✅ | ❌ | ✅ | ❌ | ✅ | ✅ |
| `docentes` | ⚠️ si `publicado` | ❌ | ⚠️ si `publicado` | ❌ | ✅ | ✅ |
| `eventosCronograma` | ✅ | ❌ | ✅ | ❌ | ✅ | ✅ |
| `noticias` | ⚠️ si `publicada` | ❌ | ⚠️ si `publicada` | ❌ | ✅ | ✅ |
| `clases`, `clasesEnVivo`, `materiales`, `bancoPreguntas`, `ranking` | ❌ | ❌ | ✅ (activo) | ❌ | ✅ | ✅ |
| `simulacros` | ❌ | ❌ | ⚠️ si `publicado` | ❌ | ✅ | ✅ |
| `simulacrosClaves` | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ |
| `solucionarios/{simId}` | ❌ | ❌ | ⚠️ si `simulacros/{simId}.resultadosPublicados` | ❌ | ✅ | ✅ |
| `intentos/{simId_uid}` | ❌ | ❌ | ⚠️ solo el suyo | ⚠️ create una vez | ✅ | ✅ |
| `notas`, `asistencias`, `pagos` | ❌ | ❌ | ⚠️ `alumnoId == uid` | ❌ | ✅ | ✅ |
| `comunicados` | ❌ | ❌ | ⚠️ destinatario y `visibleDesde <= now` | ❌ | ✅ | ✅ |
| `reclamaciones` | ❌ | ⚠️ create validado | ❌ | ⚠️ create validado | ✅ | ✅ |
| `contadores/reclamaciones` | ✅ get (T-23) | ⚠️ +1 junto a la reclamación | ✅ get | ⚠️ ídem | ✅ | ✅ |
| `mensajesContacto` | ❌ | ⚠️ create validado | ❌ | ⚠️ create validado | ✅ | ✅ |
| Cualquier otra | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |

"Admin W" en `users` incluye crear el documento de otro usuario (alta de alumno) y cambiar `rol` / `activo`. Nadie puede borrar documentos de `reclamaciones` (ni el admin) para preservar el registro: `allow delete: if false`.

## 3. Condiciones detalladas

### `users/{uid}`
- `get`: `esDueno(uid) || isAdmin()`. `list`: `isAdmin()`.
- `create, update, delete`: `isAdmin()`. El usuario **no** escribe su propio documento (así no puede cambiar `rol` ni `activo`).

### `alumnos/{uid}`
- `get`: `(esDueno(uid) && isAlumno()) || isAdmin()`. `list`: `isAdmin()`.

### `solicitudesMatricula` — create público
- `soloCampos([...])` con exactamente los campos de `03_modelo_de_datos.md`.
- `aceptaPrivacidad == true`, `estado == 'pendiente'`, `creadoEn == request.time`.
- Sin `revisadoPor`, `revisadoEn`, `motivoRechazo`.
- `dni(alumno.dni)`, `dni(apoderado.dni)`, `celular(apoderado.celular)`, `correo(apoderado.correo)`, longitudes con `str()`.
- `alumno.fechaNacimiento is timestamp`, `grado in ['1sec','2sec','3sec','4sec','5sec','egresado','universitario']`.
- Tamaño total limitado por las longitudes (evita documentos gigantes).
- `read, update, delete`: `isAdmin()`.

### `intentos/{intentoId}`
- `create`: `isAlumno()` y
  - `intentoId == request.resource.data.simulacroId + '_' + request.auth.uid`
  - `request.resource.data.alumnoId == request.auth.uid`
  - `soloCampos(['simulacroId','alumnoId','respuestas','iniciadoEn','enviadoEn','corregido'])`
  - `corregido == false`, `enviadoEn == request.time`
  - `respuestas is list && respuestas.size() <= 100`
  - el simulacro existe, está `publicado` y `request.time` está entre `disponibleDesde` y `disponibleHasta` (un `get()`).
  - Como el id es determinista, un segundo `create` sobre el mismo id es un `update` → denegado.
- `get`: `isAdmin()` o alumno activo con `resource == null` (aún no rindió) o `resource.data.alumnoId == request.auth.uid`.
- El número de respuestas debe ser igual al de preguntas del simulacro y `iniciadoEn <= request.time`.
- `list`: `isAdmin()` (el alumno solo hace `get` de su id).
- `update, delete`: `isAdmin()`.

### `notas`, `asistencias`, `pagos`
- `read`: `(isAlumno() && resource.data.alumnoId == request.auth.uid) || isAdmin()`.
- Las consultas del alumno **deben** incluir `where('alumnoId', '==', uid)`; si no, Firestore rechaza la consulta completa.
- `write`: `isAdmin()`; `notas.nota` entre 0 y 20.
- Docente (T-47): lee y escribe `notas` y `asistencias` solo de su curso (`isDocenteDe(cursoSlug)`); no toca notas con `simulacroId`; su asistencia siempre lleva `cursoSlug`. No lee `pagos`.

### Docente (T-47)
- `isDocente()`: `rol` `docente` o `admin`, `activo == true` y `cursoSlug` no vacío. `isDocenteDe(slug)`: además `cursoSlug == slug`.
- `clases`, `clasesEnVivo`, `materiales`: lee, crea, edita y borra solo documentos de su curso (lo que había y lo que queda). Las consultas deben filtrar `cursoSlug`.
- `listaClase`: lee (solo nombre, grado y si está activo). No lee `alumnos`, `solicitudesMatricula`, `pagos` ni nada más del admin.
- `users`: solo su propio documento, sin poder cambiarlo.
- Borrados del admin: `delete` va aparte de `create, update`, porque en un borrado no hay datos nuevos que validar.

### `comunicados`
- `read`: `isAdmin() || (isAlumno() && resource.data.visibleDesde <= request.time)` (T-29: hay un solo turno, Q-06, y no hay comunicados solo para apoderados, Q-19).
- La consulta del alumno filtra `visibleDesde <= ahora − 10 min` para que un reloj del navegador adelantado no haga rechazar la consulta.
- Si más adelante hay varios turnos, se vuelve a la condición por destinatario (guardando `turno` en `users/{uid}` para no sumar un `get()`).

### `reclamaciones` + `contadores/reclamaciones` (T-06)
- `create` de `reclamaciones/{id}`: campos validados como en matrícula, `estado == 'pendiente'`, sin campos de respuesta, y
  `getAfter(/contadores/reclamaciones).data.ultimo == request.resource.data.numero` y
  `get(/contadores/reclamaciones).data.ultimo + 1 == request.resource.data.numero`.
- `update` de `contadores/reclamaciones` por no-admin: solo el campo `ultimo`, exactamente `+1`, y `existsAfter(/reclamaciones/<id>)` con ese número (el cliente usa el número como id del documento: `reclamaciones/{AAAA-NNNNNN}`).
- `update` de `reclamaciones`: `isAdmin()`. `delete`: nadie.

### `mensajesContacto`
- `create` validado (`atendido == false`, `creadoEn == request.time`, longitudes). `read, update, delete`: `isAdmin()`.

## 4. App Check

- Proveedor reCAPTCHA v3 (M8). En desarrollo: token de depuración (no se commitea).
- Se activa "enforcement" de App Check para Firestore **después** de verificar en producción que las métricas de App Check muestran tráfico verificado (si se activa antes, la web deja de funcionar).
- App Check reduce el spam, pero no reemplaza las validaciones de las reglas.

## 5. Tests de reglas obligatorios (`tests/rules/`)

| # | Caso | Esperado |
|---|---|---|
| S-01 | Anónimo lee `solicitudesMatricula` | ❌ |
| S-02 | Anónimo crea solicitud válida | ✅ |
| S-03 | Anónimo crea solicitud con `estado: 'aprobada'` o sin `aceptaPrivacidad` | ❌ |
| S-04 | Anónimo crea solicitud con DNI de 7 dígitos / campo extra | ❌ |
| S-05 | Alumno A lee `alumnos/{B}` | ❌ |
| S-06 | Alumno A lista `notas` sin filtro o con `alumnoId == B` | ❌ |
| S-07 | Alumno se cambia `rol` a `admin` en `users/{su uid}` | ❌ |
| S-08 | Alumno lee `simulacrosClaves/{id}` | ❌ |
| S-09 | Alumno crea su intento dentro de la ventana | ✅ |
| S-10 | Alumno crea un segundo intento / modifica su intento / escribe `puntaje` | ❌ |
| S-11 | Alumno crea intento para otro alumno | ❌ |
| S-12 | Alumno modifica su nota | ❌ |
| S-13 | Alumno lee `solucionarios` antes de publicar resultados | ❌ |
| S-14 | Alumno inactivo (`activo: false`) lee `clases` | ❌ |
| S-15 | Anónimo crea reclamación con número correlativo correcto | ✅ |
| S-16 | Anónimo crea reclamación saltándose el número / incrementa el contador en 2 | ❌ |
| S-17 | Admin borra una reclamación | ❌ |
| S-18 | Anónimo lee docente no publicado / noticia no publicada | ❌ |
| S-19 | Cualquiera escribe en una colección no listada | ❌ |
| S-20 | Admin aprueba matrícula (crea `users` + `alumnos`) | ✅ |

## 6. Riesgos y limitaciones conocidas

1. **Copia de la hoja de reclamación al consumidor (Q-18).** Firebase Spark no envía correos arbitrarios (solo los de Auth). Opciones:
   - (a) La constancia se muestra en pantalla para imprimir/guardar en PDF y el admin envía la copia por correo manualmente desde la cuenta oficial (Q-09).
   - (b) Usar un servicio externo gratuito de correo desde el navegador (ej. EmailJS): **no está en la lista de servicios permitidos** (R5); requiere decisión explícita del usuario.
   - La obligación y el plazo exactos los debe confirmar un asesor legal (M14).
2. **Enlaces de Drive y YouTube** son accesibles por cualquiera que tenga el enlace. No usar para material confidencial.
3. **Spam en formularios públicos:** App Check + validación estricta + longitudes máximas. No hay límite de frecuencia por IP sin backend.
4. **Tiempo del simulacro:** se controla en el cliente; las reglas solo garantizan la ventana de fechas.
5. **Datos personales en el navegador del admin:** las exportaciones a Excel (.xlsx, T-37) contienen datos de menores; el manual del admin debe indicar cómo guardarlas y borrarlas.
6. **Puntaje del intento antes de publicar (aceptado en la Fase 8).** Cuando el admin corrige un simulacro, el puntaje queda en `intentos/{id}`, que el alumno puede leer (es suyo). La intranet no lo muestra hasta que se publican los resultados, pero alguien con conocimientos técnicos podría leerlo antes con el SDK. Las notas y el solucionario sí quedan ocultos hasta publicar. Se acepta porque es su propio puntaje y evitarlo exigiría una colección aparte escrita solo por el admin. Para que no ocurra, corregir y publicar en el mismo momento.

## 7. Revisión de la Fase 8 (2026-12-09)

Se revisó `firestore.rules` línea por línea contra la matriz del §2. Cambios:
- `fichaValida` (matrícula): el objeto `apoderado` ahora se valida campo por campo (nombre, DNI, teléfono, parentesco, con tipos y longitudes), igual que el del alumno. Antes solo se comprobaban los nombres de los campos.
- `docentes`: `fotoUrl` es opcional pero, si está, debe ser texto de 9 a 500 caracteres que empiece con `https://`.
- Pruebas nuevas: S-18 completo (anónimo y alumno leen solo docentes y noticias publicados; una consulta de noticias sin el filtro `publicada == true` se rechaza), apoderado inválido y `fotoUrl` inválida. Total: 66 pruebas de reglas en verde.
- Desplegadas a producción el 2026-12-09 (Fase 8 aprobada). Verificado: un acceso anónimo a `configuracion/privada`, `alumnos`, `simulacrosClaves`, `intentos`, `docentes` y `noticias` sin filtro recibe 403.
