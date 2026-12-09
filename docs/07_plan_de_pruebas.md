# 07 · Plan de pruebas

## 1. Tipos de prueba

| Tipo | Herramienta | Dónde |
|---|---|---|
| Unitarias (utilidades, esquemas Zod, cálculo de puntajes y ranking, `PENDIENTE`) | Vitest | `src/**/*.test.ts` |
| Reglas de Firestore | Vitest + `@firebase/rules-unit-testing` + emulador | `tests/rules/` |
| Componentes (interacción, accesibilidad básica) | Vitest + Testing Library | `src/components/**/*.test.tsx` |
| Flujos manuales en emulador | Checklist de esta guía | Navegador |
| Responsive | Navegador a 390, 768 y 1440 px | Checklist |
| Rendimiento y accesibilidad | Lighthouse | Landing y login |
| Veracidad de datos | `npm run check:pendientes` | Antes de desplegar |

Comando común en todas las fases: `npm run lint && npm run test && npm run build`.

## 2. Pruebas por fase

### Fase 1 · Setup
- [ ] `npm run dev` muestra todas las rutas de `05_pantallas_y_rutas.md` (páginas vacías con título).
- [ ] Una ruta inexistente muestra la 404.
- [ ] Fuentes y colores NEXUM aplicados.
- [ ] `npm run build`, `npm run lint` pasan.
- [ ] `npm run emulators` levanta Auth, Firestore y Hosting.
- [ ] `firestore.rules` inicial deniega todo (test).
- [ ] `check:pendientes` detecta un `PENDIENTE(...)` de prueba y falla; sin marcadores, pasa (unitario).

### Fase 2 · Componentes y layouts
- [ ] `/dev/componentes` muestra todos los componentes y no existe en el build de producción.
- [ ] Sidebar y menú móvil funcionan a 390 px (abrir, cerrar, Esc, foco).
- [ ] Todo es operable con teclado; foco visible.
- [ ] `MathText` renderiza LaTeX válido y muestra un error legible con LaTeX inválido.
- [ ] `PendienteTag` se distingue visualmente.

### Fase 3 · Sitio público
- [ ] Ningún enlace roto (revisión de todos los `href` y rutas).
- [ ] "Matricúlate" → `/matricula`; "Intranet" → `/login`.
- [ ] Todo dato no confirmado aparece como `[Pendiente: …]`.
- [ ] No aparece ninguna sección prohibida (C-14) ni imágenes de `lh3.googleusercontent.com`.
- [ ] `/cursos/xyz` → 404.
- [ ] Cuenta regresiva: con fecha pasada no muestra números negativos.
- [ ] `<title>`, meta description y Open Graph por página; `robots.txt` y `sitemap.xml` existen.
- [ ] Responsive 390 / 768 / 1440.

### Fase 4 · Formularios públicos
- [ ] Unitarios de esquemas Zod: DNI 8 dígitos, celular 9 dígitos empezando en 9, correo, fecha de nacimiento válida (no futura), privacidad obligatoria.
- [ ] Reglas: S-01 a S-04, S-15, S-16, S-19 (ver `04_reglas_de_seguridad.md` §5) y equivalentes para `mensajesContacto`.
- [ ] Los 3 formularios guardan en el emulador; un envío alterado desde la consola del navegador es rechazado.
- [ ] La constancia de reclamación muestra el código y se puede imprimir.
- [ ] Estado de envío (deshabilitar botón), mensaje de éxito y de error.

### Fase 5 · Autenticación y roles
- [x] Login correcto redirige según rol; alumno inactivo no entra.
- [x] Sin sesión, `/intranet/*` y `/admin/*` redirigen a `/login`.
- [x] Alumno no entra a `/admin`.
- [x] Recuperar contraseña muestra mensaje neutro.
- [x] Reglas: S-07, S-14, lectura de `users` ajenos.
- [x] `npm run seed` solo funciona contra el emulador (falla si no hay `FIRESTORE_EMULATOR_HOST`).
- [x] Login real del primer admin en el proyecto (2026-12-09, `npm run dev:real`).

### Fase 6 · Intranet del alumno
- [x] Cada pantalla con estados de carga, vacío y error (`ConDatos`; probado con Reintentar en `intranet-pantallas.test.tsx`).
- [x] Reglas: S-05, S-06, S-08 a S-13 (`tests/rules/intranet.test.ts`).
- [x] Simulacro: envío único y bloqueo fuera de la ventana (reglas y navegador); temporizador (unitario).
- [ ] Simulacro: recuperación del progreso tras recargar la página (implementado con `localStorage`; falta probarlo a mano).
- [x] Unitarios: cálculo de promedios, asistencia, cuotas vencidas, estado del simulacro. La extracción de `youtubeId` pasa a la Fase 7 (la hace el admin al pegar el enlace).
- [x] Alumno A nunca ve datos de B (reglas S-05/S-06 y dos sesiones del seed en el navegador, 2026-12-09).

### Fase 7 · Admin
- [x] Flujo completo en emulador: solicitud → aprobación (cuenta + docs + correo de reset en el emulador de Auth) → login del alumno → rinde simulacro → admin corrige y publica → alumno ve nota, solucionario y ranking (2026-12-09, navegador).
- [x] Unitarios: corrección de simulacro, ranking con empates, parser CSV/Excel, YouTube, notas, temario (`src/admin/*.test.ts`). Filas inválidas de la importación verificadas en el navegador.
- [x] Reglas: S-17, S-20 y escrituras de admin en todas las colecciones (`tests/rules/admin.test.ts`).
- [x] La exportación .xlsx abre bien en Excel (DNI con ceros, anchos, fechas; T-37). Verificado por el usuario el 2026-12-09 (M19): falta abrirlo en Excel real (lo hace el usuario).

### Fase 8 · Seguridad y calidad
- [x] Suite completa de reglas S-01 a S-20 en verde (66 pruebas).
- [x] Revisión línea por línea de `firestore.rules` contra la matriz de `04_reglas_de_seguridad.md` (cambios en §7 de ese documento).
- [x] Índices en `firestore.indexes.json`: no hacen falta (todas las consultas son de un campo o tienen `limit`; T-30).
- [ ] Lighthouse ≥ 90 en la landing. Escritorio: rendimiento 95, accesibilidad 100, buenas prácticas 100, SEO 100. **Móvil: rendimiento 51–60** (accesibilidad, buenas prácticas y SEO en 100). Ver la nota de abajo.
- [x] Accesibilidad 100 en las páginas públicas (landing, matrícula, cronograma, sílabo, reclamaciones, privacidad, login, recuperar contraseña). Sin desborde horizontal a 390, 768 y 1440 px.
- [x] Contraste revisado (tabla de `06_guia_de_estilo.md` §1; `primary` oscurecido, T-38).
- [x] Estimación de lecturas/escrituras por día vs. límites Spark (`03_modelo_de_datos.md`).

Nota sobre el rendimiento en móvil: Lighthouse simula un celular lento (CPU 4 veces más lenta y red 4G lenta). La página se dibuja con JavaScript (React) y el texto principal aparece cuando ese código termina de ejecutarse (LCP ~5.7 s). Se corrigió el salto de diseño (CLS 0.13 → 0.02) y se quitaron 733 KB de fuente. Para llegar a 90 haría falta generar el HTML de la landing al compilar (prerender). Queda como decisión del usuario (PD-22).

### Fase 9 · Despliegue
- [ ] `npm run check:pendientes` pasa (si no, no se despliega).
- [ ] En la URL `.web.app`: navegación, 3 formularios, login de admin y de un alumno de prueba real.
- [ ] App Check muestra tráfico verificado antes de activar enforcement.
- [ ] Cabeceras de seguridad presentes (`curl -I`).

## 3. Datos de prueba (seed)

- Solo en el emulador. Nombres claramente ficticios ("Alumno Demo Uno"), DNIs inválidos a propósito con prefijo `00` y correos `@ejemplo.test`.
- 1 admin, 3 alumnos (uno inactivo), 1 ciclo, 4 cursos, 2 simulacros (uno publicado y corregido), notas, asistencias y pagos para cada alumno.
- No se reutilizan los nombres del prototipo (Mateo Rojas, Sofía Ramírez, etc.) para no confundirlos con personas reales.
