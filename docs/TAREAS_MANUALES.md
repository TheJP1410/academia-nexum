# Tareas manuales del usuario

Cuando Claude Code llegue a una tarea de esta lista, se detendrá y dará los pasos exactos (dónde hacer clic y qué datos traer). Estado: ⏳ pendiente · ✅ hecho · ➖ no aplica.

| # | Tarea | Fase | Estado | Notas |
|---|---|---|---|---|
| M1 | Crear proyecto Firebase en plan Spark | — | ✅ | `academia-nexum-789c1` |
| M2 | Crear el repo privado en GitHub, clonar y poner el documento maestro en `docs/` y el prototipo en `docs/prototipo/` | 0 | ✅ | Repo `TheJP1410/academia-nexum`. Archivos copiados y commiteados el 2026-12-08 |
| M3 | Instalar Node.js LTS, Git, Java JDK (11 o superior) y Firebase CLI (`npm i -g firebase-tools`) | 1 | ⏳ | Node y Git ya están en el equipo; falta verificar versión de Node, Java y Firebase CLI |
| M4 | Ejecutar `firebase login` (abre el navegador) | 1 | ⏳ | |
| M5 | Consola Firebase → Agregar app → Web; copiar la config (`apiKey`, `authDomain`, `projectId`, `appId`…) a `.env.local` o pasarla a Claude Code | 1 | ⏳ | La config web no es secreta, pero `.env.local` no se commitea |
| M6 | Crear Cloud Firestore en **modo producción**, ubicación `southamerica-west1` (si aparece). **No se puede cambiar después** | 4 | ⏳ | |
| M7 | Authentication → habilitar Correo/contraseña (y Google si Q-13 lo decide) | 5 | ⏳ | |
| M8 | Crear la clave reCAPTCHA v3 y registrar App Check para la app web | 4 | ⏳ | Verificar en ese momento que la consola no pida tarjeta (R5) |
| M9 | Crear el primer admin: usuario en Authentication + documento `users/{uid}` con `rol: "admin"` | 5 | ⏳ | Claude Code dará los pasos exactos |
| M10 | Crear la carpeta de material en Google Drive con permiso "cualquiera con el enlace puede ver" | 6 | ⏳ | |
| M11 | Crear el canal de YouTube para clases (videos "No listados") | 6 | ⏳ | |
| M12 | Responder las decisiones pendientes (Q-01 a Q-20 en `DECISIONES.md`) | 0 | ⏳ | Se pueden responder por partes |
| M13 | Entregar contenidos reales: docentes + fotos + autorización, temarios, fechas, horarios, contacto, textos | 3 | ⏳ | |
| M14 | Revisar los textos legales (privacidad, términos, Libro de Reclamaciones) con datos legales reales y, de preferencia, con un abogado o contador | 9 | ⏳ | Incluye los puntos legales de `PENDIENTES.md` §5 |
| M15 | (Opcional) Hosting → agregar un *site* con nombre más limpio | 9 | ⏳ | Depende de Q-15 |
| M16 | Aprobar la documentación de la Fase 0 | 0 | ✅ | Aprobada el 2026-12-08 |
