// Conexión base con Firebase para Control Educativo Comunitario.
// Esta capa crea una identidad técnica anónima por instalación.
// No lee ni transmite registros de IndexedDB y no activa sincronización.

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {
  getAuth,
  setPersistence,
  browserLocalPersistence,
  signInAnonymously
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAKZY68irL3Ls5puApFCC9CbtZ0xGYSXkc",
  authDomain: "red-educativa-comunitaria.firebaseapp.com",
  projectId: "red-educativa-comunitaria",
  storageBucket: "red-educativa-comunitaria.firebasestorage.app",
  messagingSenderId: "550574553727",
  appId: "1:550574553727:web:e23d8ced3884239dce9d4a"
};

try {
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);

  // Mantiene la identidad en este navegador/dispositivo.
  await setPersistence(auth, browserLocalPersistence);

  // Espera a que Firebase restaure la sesión guardada antes de decidir
  // si necesita crear una identidad anónima nueva. Evita duplicados
  // por leer currentUser demasiado pronto al iniciar la aplicación.
  await auth.authStateReady();

  const user = auth.currentUser || (await signInAnonymously(auth)).user;

  window.REC_FIREBASE = Object.freeze({
    app,
    auth,
    uid: user.uid,
    isAnonymous: user.isAnonymous,
    ready: true
  });

  window.dispatchEvent(new CustomEvent("rec-firebase-ready", {
    detail: { uid: user.uid, isAnonymous: user.isAnonymous }
  }));

  console.info("Identidad técnica de Red Educativa Comunitaria preparada.");
} catch (error) {
  // Un fallo de conexión/autenticación no debe impedir el uso local de la app.
  window.REC_FIREBASE = Object.freeze({
    ready: false,
    errorCode: error?.code || "firebase-init-error"
  });

  window.dispatchEvent(new CustomEvent("rec-firebase-error", {
    detail: { code: error?.code || "firebase-init-error" }
  }));

  console.warn("Firebase no está disponible; la aplicación seguirá en modo local.", error);
}
