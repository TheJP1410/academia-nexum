import { initializeApp, type FirebaseOptions } from 'firebase/app';
import { initializeAppCheck, ReCaptchaEnterpriseProvider, type AppCheck } from 'firebase/app-check';
import { connectAuthEmulator, getAuth } from 'firebase/auth';
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore';

/**
 * Configuración web de Firebase (proyecto academia-nexum-789c1).
 * Se lee de .env.local (ver .env.example). La config web no es secreta,
 * pero .env.local no se commitea.
 *
 * No se usa Google Analytics (decisión T-11): el sitio recoge datos de menores
 * y Analytics no está entre los servicios permitidos (R5/R6).
 */
function requerida(nombre: string, valor: string | undefined): string {
  if (!valor) throw new Error(`Falta la variable de entorno ${nombre}. Revisa .env.local (ver .env.example).`);
  return valor;
}

// Siempre `import.meta.env.X` por separado: `const env = import.meta.env` hace que Vite copie TODAS las variables
// VITE_* al JavaScript publicado, incluido el token de depuración de App Check (secreto).

export const firebaseConfig: FirebaseOptions = {
  apiKey: requerida('VITE_FIREBASE_API_KEY', import.meta.env.VITE_FIREBASE_API_KEY),
  authDomain: requerida('VITE_FIREBASE_AUTH_DOMAIN', import.meta.env.VITE_FIREBASE_AUTH_DOMAIN),
  projectId: requerida('VITE_FIREBASE_PROJECT_ID', import.meta.env.VITE_FIREBASE_PROJECT_ID),
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: requerida('VITE_FIREBASE_APP_ID', import.meta.env.VITE_FIREBASE_APP_ID),
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export const usaEmuladores = import.meta.env.DEV && import.meta.env.VITE_USE_EMULATORS === 'true';

if (usaEmuladores) {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  connectFirestoreEmulator(db, '127.0.0.1', 8080);
}

/**
 * App Check con Fraud Defense / reCAPTCHA Enterprise (M8, T-27; docs/04_reglas_de_seguridad.md §4): reduce el spam en los
 * formularios públicos. No se usa con los emuladores. En desarrollo usa un token de depuración:
 * la consola del navegador lo muestra la primera vez y hay que registrarlo en
 * App Check → Apps → Administrar tokens de depuración (no se commitea).
 */
const claveRecaptcha = import.meta.env.VITE_RECAPTCHA_SITE_KEY;
export let appCheck: AppCheck | null = null;
if (!usaEmuladores && claveRecaptcha) {
  if (import.meta.env.DEV) {
    (self as unknown as { FIREBASE_APPCHECK_DEBUG_TOKEN?: string | boolean }).FIREBASE_APPCHECK_DEBUG_TOKEN =
      import.meta.env.VITE_APPCHECK_DEBUG_TOKEN || true;
  }
  appCheck = initializeAppCheck(app, {
    provider: new ReCaptchaEnterpriseProvider(claveRecaptcha),
    isTokenAutoRefreshEnabled: true,
  });
} else if (!usaEmuladores && import.meta.env.PROD) {
  console.warn('App Check no está activo: falta VITE_RECAPTCHA_SITE_KEY (tarea manual M8).');
}
