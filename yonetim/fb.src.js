/* Yönetim panelinin Firebase parçaları (firestore/lite: anlık dinleme yok, dosya küçük). Derleme: yonetim/OKU.md */
export {initializeApp} from 'firebase/app';
export {initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, signInAnonymously, connectAuthEmulator} from 'firebase/auth';
export {getFirestore, connectFirestoreEmulator, collection, doc, getDocs, query, where, runTransaction, setDoc, deleteDoc, serverTimestamp, deleteField, FieldPath} from 'firebase/firestore/lite';
