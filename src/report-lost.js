import { db, auth } from './firebase-config.js';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const form = document.getElementById('lostForm');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = document.getElementById('lostName').value;
  const description = document.getElementById('lostDescription').value;
  const location = document.getElementById('lostLocation').value;
  const imageFile = document.getElementById('image').files[0];

  if (!imageFile) {
    alert("Please select an image!");
    return;
  }

  const user = auth.currentUser;
  if (!user) {
    alert("You must be logged in to submit.");
    return;
  }

  const formData = new FormData();
  formData.append('file', imageFile);
  formData.append('upload_preset', 'unsigned_preset');

  try {
    const cloudinaryRes = await fetch('https://api.cloudinary.com/v1_1/dtsott0er/image/upload', {
      method: 'POST',
      body: formData
    });

    const data = await cloudinaryRes.json();
    const imageUrl = data.secure_url;

    await addDoc(collection(db, 'lostItems'), {
      name,
      description,
      location,
      imageUrl,
      userId: user.uid,
      userName: user.displayName || "",
      userEmail: user.email || "",
      createdAt: serverTimestamp()
    });

    alert("Lost item submitted successfully!");
    form.reset();

  } catch (error) {
    console.error("❌ Error:", error);
    alert("Error uploading image or saving data.");
  }
});
