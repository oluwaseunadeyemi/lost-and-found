import { db } from './firebase-config.js';
import { collection, getDocs } from 'firebase/firestore';

// DOM Elements
const lostBtn = document.getElementById('lostBtn');
const foundBtn = document.getElementById('foundBtn');
const lostSection = document.getElementById('lostSection');
const foundSection = document.getElementById('foundSection');
const lostItemsContainer = document.getElementById('lostItems');
const foundItemsContainer = document.getElementById('foundItems');
const searchInput = document.getElementById('searchInput');

let lostItems = [];
let foundItems = [];

// Toggle between Lost and Found sections
lostBtn.addEventListener('click', () => {
  lostSection.style.display = 'block';
  foundSection.style.display = 'none';
  filterItems(); // Filter immediately when switching
});

foundBtn.addEventListener('click', () => {
  lostSection.style.display = 'none';
  foundSection.style.display = 'block';
  filterItems(); // Filter immediately when switching
});

// Load items from Firestore
async function loadItems(type) {
  const colRef = collection(db, type); // 'lostItems' or 'foundItems'
  const snapshot = await getDocs(colRef);
  const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

  if (type === 'lostItems') {
    lostItems = items;
    renderItems(lostItems, lostItemsContainer);
  } else {
    foundItems = items;
    renderItems(foundItems, foundItemsContainer);
  }
}

// Render items to the DOM
function renderItems(items, container) {
  container.innerHTML = ''; // Clear previous items

  if (items.length === 0) {
    container.innerHTML = '<p>No items found.</p>';
    return;
  }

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

// Filter items by search input
function filterItems() {
  const query = searchInput.value.toLowerCase();

  const isLostActive = lostSection.style.display === 'block';
  const activeItems = isLostActive ? lostItems : foundItems;
  const activeContainer = isLostActive ? lostItemsContainer : foundItemsContainer;

  const filtered = activeItems.filter(item => {
    const name = item.name?.toLowerCase() || '';
    const desc = item.description?.toLowerCase() || '';
    const location = item.location?.toLowerCase() || '';
    return name.includes(query) || desc.includes(query) || location.includes(query);
  });

  renderItems(filtered, activeContainer);
}

// Listen to search input
searchInput.addEventListener('input', filterItems);

// Load both sets of items
loadItems('lostItems');
loadItems('foundItems');
