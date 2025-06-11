import { db } from "./firebase-config.js";
import { collection, getDocs } from "firebase/firestore";

const foundItemsContainer = document.getElementById("foundItemsContainer");

async function loadFoundItems() {
  try {
    const querySnapshot = await getDocs(collection(db, "foundItems"));
    foundItemsContainer.innerHTML = "";

    if (querySnapshot.empty) {
      foundItemsContainer.innerHTML = '<p class="no-items">No found items reported.</p>';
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
        ${data.imageUrl ? `<img src="${data.imageUrl}" alt="Found item image" />` : ""}
      `;

      foundItemsContainer.appendChild(itemDiv);
    });
  } catch (error) {
    console.error("Error loading found items:", error);
    foundItemsContainer.innerHTML = "<p class='no-items'>Failed to load found items.</p>";
  }
}

loadFoundItems();
