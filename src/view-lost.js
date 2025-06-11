import { db } from "./firebase-config.js";
import { collection, getDocs } from "firebase/firestore";

const lostItemsContainer = document.getElementById("lostItemsContainer");

async function loadLostItems() {
  try {
    const querySnapshot = await getDocs(collection(db, "lostItems"));
    lostItemsContainer.innerHTML = "";

    if (querySnapshot.empty) {
      lostItemsContainer.innerHTML = '<p class="no-items">No lost items found.</p>';
      return;
    }

    querySnapshot.forEach((doc) => {
      const data = doc.data();

      const itemDiv = document.createElement("div");
      itemDiv.classList.add("item");

      const reportedDate = data.timestamp?.seconds
        ? new Date(data.timestamp.seconds * 1000).toLocaleString()
        : "Unknown";

      itemDiv.innerHTML = `
        <h3>${data.name || "Unnamed Item"}</h3>
        <p><strong>Description:</strong> ${data.description || "N/A"}</p>
        <p><strong>Location:</strong> ${data.location || "N/A"}</p>
        <p><strong>Reported:</strong> ${reportedDate}</p>
        ${data.imageUrl ? `<img src="${data.imageUrl}" alt="Lost item image" />` : ""}
      `;

      lostItemsContainer.appendChild(itemDiv);
    });
  } catch (error) {
    console.error("Error loading lost items:", error);
    lostItemsContainer.innerHTML = "<p class='no-items'>Failed to load lost items.</p>";
  }
}

loadLostItems();
