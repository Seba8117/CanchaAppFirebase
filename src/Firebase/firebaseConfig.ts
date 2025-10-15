// 1. Importa las funciones necesarias
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// Si vas a usar Analytics, también puedes importarlo
// import { getAnalytics } from "firebase/analytics";

// 2. Pega aquí la configuración que te dio Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCC0pI-oUXG2TLC3Af7YgdzsCSUqdFcaM4", // Reemplaza con tus datos
  authDomain: "canchaapp-8df2c.firebaseapp.com",
  projectId: "canchaapp-8df2c",
  storageBucket: "canchaapp-8df2c.appspot.com",
  messagingSenderId: "199638668823",
  appId: "1:199638668823:web:2b03df30cedbd26fa56e52",
  measurementId: "G-1LYYC1G85S"
};

// 3. Inicializa Firebase
const app = initializeApp(firebaseConfig);

// 4. Exporta los servicios que usarás en tu app. ¡Esto es muy importante!
export const auth = getAuth(app);
export const db = getFirestore(app);
// export const analytics = getAnalytics(app);