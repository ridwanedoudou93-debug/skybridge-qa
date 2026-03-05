const firebaseConfig = {
  apiKey: "AIzaSyABrBg3yTQR6S_tQ1vAATCu9iesGc2Mo8w",
  authDomain: "skybridge-qa.firebaseapp.com",
  projectId: "skybridge-qa",
  storageBucket: "skybridge-qa.firebasestorage.app",
  messagingSenderId: "844941020457",
  appId: "1:844941020457:web:7cd4d12e73dd140342bb38"
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();