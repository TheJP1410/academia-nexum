import { initializeApp, type FirebaseOptions } from 'firebase/app';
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

const env = import.meta.env;

export const firebaseConfig: FirebaseOptions = {
  apiKey: requerida('VITE_FIREBASE_API_KEY', env.VITE_FIREBASE_API_KEY),
  authDomain: requerida('VITE_FIREBASE_AUTH_DOMAIN', env.VITE_FIREBASE_AUTH_DOMAIN),
  projectId: requerida('VITE_FIREBASE_PROJECT_ID', env.VITE_FIREBASE_PROJECT_ID),
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: requerida('VITE_FIREBASE_APP_ID', env.VITE_FIREBASE_APP_ID),
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export const usaEmuladores = env.DEV && env.VITE_USE_EMULATORS === 'true';

if (usaEmuladores) {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  connectFirestoreEmulator(db, '127.0.0.1', 8080);
}
