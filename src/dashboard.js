import { auth, db } from './firebase-config';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

onAuthStateChanged(auth, async (user) => {
  if (user) {
    const userRef = doc(db, 'users', user.uid);
    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {
      const name = userSnap.data().name || user.email;
      document.getElementById('user-name').textContent = `Welcome, ${name}`;
      document.getElementById('welcome-msg').textContent = `Hello, ${name}!`;
    } else {
      console.log('User doc does not exist.');
      document.getElementById('user-name').textContent = `Welcome, ${user.email}`;
    }
  } else {
    window.location.href = '/';
  }
});

document.getElementById('logout-btn').addEventListener('click', () => {
  signOut(auth).then(() => {
    window.location.href = '/';
  });
});
