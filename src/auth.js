console.log("Auth script loaded ✅");

import { auth, db } from './firebase-config';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

// ---------------------- SIGN UP ----------------------
const signupForm = document.getElementById('signupForm');
if (signupForm) {
  signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      await setDoc(doc(db, 'users', user.uid), {
        name,
        email
      });

      document.getElementById('signupModal').style.display = 'none';
      window.location.href = '/dashboard.html';
    } catch (err) {
      alert(err.message);
    }
  });
}

// ---------------------- LOGIN ----------------------
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    try {
      await signInWithEmailAndPassword(auth, email, password);
      document.getElementById('loginModal').style.display = 'none';
      window.location.href = '/dashboard.html';
    } catch (err) {
      alert(err.message);
    }
  });
}

// ---------------------- MODALS ----------------------

// Open modal when button is clicked
document.querySelectorAll('.open-modal').forEach((btn) => {
  btn.addEventListener('click', () => {
    const modal = document.getElementById(btn.dataset.modal);
    if (modal) {
      modal.style.display = 'flex';
    }
  });
});

// Close modal when "x" is clicked
document.querySelectorAll('.close').forEach((btn) => {
  btn.addEventListener('click', () => {
    const modal = btn.closest('.modal');
    if (modal) {
      modal.style.display = 'none';
    }
  });
});

// Close modal when clicking outside modal content
window.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal')) {
    e.target.style.display = 'none';
  }
});
