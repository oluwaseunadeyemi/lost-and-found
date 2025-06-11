import { db } from './firebase-config.js';
import { collection, getDocs } from 'firebase/firestore';

// DOM Elements
const lostBtn = document.getElementById('lostBtn');
const foundBtn = document.getElementById('foundBtn');
const lostSection = document.getElementById('lostSection');
const foundSection = document.getElementById('foundSection');
const lostItemsContainer = document.getElementById('lostItems');
const foundItemsContainer = document.getElementById('foundItems');

// Toggle between Lost and Found sections
lostBtn.addEventListener('click', () => {
  lostSection.style.display = 'block';
  foundSection.style.display = 'none';
});

foundBtn.addEventListener('click', () => {
  lostSection.style.display = 'none';
  foundSection.style.display = 'block';
});

// Function to load items from Firestore
async function loadItems(type) {
  const container = type === 'lostItems' ? lostItemsContainer : foundItemsContainer;
  container.innerHTML = ''; // Clear existing content

  const colRef = collection(db, type); // 'lostItems' or 'foundItems'
  const snapshot = await getDocs(colRef);
  const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

  items.forEach(item => {
    const itemDiv = document.createElement('div');
    itemDiv.classList.add('item-card');
    itemDiv.innerHTML = `
      <h3>${item.name || 'Unnamed Item'}</h3>
      <p><strong>Description:</strong> ${item.description || 'N/A'}</p>
      <p><strong>Location:</strong> ${item.location || 'N/A'}</p>
      ${item.imageUrl ? `<img src="${item.imageUrl}" alt="Item image" style="max-width: 100px;" />` : ''}
    `;
    container.appendChild(itemDiv);
  });
}

// Load both categories initially (hidden/shown based on buttons)
loadItems('lostItems');
loadItems('foundItems');
