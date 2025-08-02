import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyAE-ApQfQBW8a1RVWISo_z0x-gCt-Z7T2k',
  authDomain: 'assign4-madhur.firebaseapp.com',
  projectId: 'assign4-madhur',
  storageBucket: 'assign4-madhur.appspot.com',
  messagingSenderId: '712030701591',
  appId: '1:712030701591:web:0b9c70ddccd5f7e007f452',
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
