# NEXUM: reglas para Claude Code

Academia virtual de matemáticas (Perú). Documento maestro: [docs/NEXUM_PROYECTO.md](docs/NEXUM_PROYECTO.md).
Toda implementación sigue los documentos de `docs/` (01 a 07, DECISIONES, PENDIENTES, TAREAS_MANUALES).

## Reglas obligatorias

**R1. Primero la documentación, después el código.** No se escribe código de una fase sin que el usuario haya aprobado la documentación y la fase anterior.

**R2. No inventar datos. Nunca.**
- Fuentes de verdad: (a) sección "Datos confirmados" de `docs/NEXUM_PROYECTO.md`; (b) lo que el usuario responda en el chat; (c) `docs/DECISIONES.md`.
- El prototipo de `docs/prototipo/` es **solo referencia visual**. Sus textos, nombres, fechas, teléfonos, correos, montos, horarios, temarios y cifras son inventados.
- Dato faltante → marcador `PENDIENTE("descripción")` en `src/content/`, que en la interfaz se ve como `[Pendiente: …]`.
- Todo marcador figura en `docs/PENDIENTES.md`. `npm run check:pendientes` lista los marcadores y falla si queda alguno.

**R3. Tareas manuales: avisar y detenerse.** Si algo requiere al usuario (consola de Firebase, login, instalar, decidir, entregar contenido): detenerse, explicar en pasos numerados (dónde hacer clic, qué datos traer), registrarlo en `docs/TAREAS_MANUALES.md` y esperar confirmación.

**R4. Preguntar ante la duda.** Cada decisión del usuario se registra en `docs/DECISIONES.md` (fecha, decisión, motivo).

**R5. Costo cero.** Firebase plan Spark: solo Hosting, Authentication, Cloud Firestore y App Check. Prohibido Storage, Cloud Functions, backend propio o cualquier servicio que pida tarjeta. PDFs en Google Drive, videos en YouTube "No listado".

**R6. Seguridad primero.** Se guardan datos de **menores de edad** (Ley 29733). Las reglas de Firestore son la única barrera real; todo lo no listado se deniega. Nunca commitear cuentas de servicio, `.env` con secretos ni datos reales de alumnos. Datos demo solo en el emulador.

**R7. Cierre de cada fase.** `npm run build` sin errores + resumen de lo hecho, lo pendiente y las tareas manuales nuevas. Esperar aprobación antes de la siguiente fase.

## Git
- Commits y push solo con la cuenta del usuario. **No agregar** `Co-Authored-By: Claude`, "Generated with Claude Code" ni ninguna atribución a Claude en commits ni PRs.
- Commit o push solo cuando el usuario lo pida.

## Convenciones
- Interfaz en español (Perú), tuteo, sentence case.
- Tokens de diseño: ver `docs/06_guia_de_estilo.md` (mismos nombres que el `tailwind.config` del prototipo).
- Textos y datos editables: siempre en `src/content/`, nunca escritos directamente en los componentes.
