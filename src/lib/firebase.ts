import { initializeApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// La apiKey es pública por diseño (viaja en el navegador); no es un secreto.
const firebaseConfig = {
  apiKey: 'AIzaSyCPWbBdpFpRjc6dM0HaUoh8Tj1WCRZuPuo',
  authDomain: 'farmacia-9737f.firebaseapp.com',
  projectId: 'farmacia-9737f',
  storageBucket: 'farmacia-9737f.firebasestorage.app',
  messagingSenderId: '265524327894',
  appId: '1:265524327894:web:6667357bba828bde362077',
};

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);

// La base de datos del proyecto se llama «farmacia» (no la «(default)»).
export const db = getFirestore(app, 'farmacia');