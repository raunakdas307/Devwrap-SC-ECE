import { createCard } from "../components/card.js";

const app = document.getElementById("app");

app.innerHTML = `
  <h2>Welcome to the Starter 🚀</h2>
`;

app.appendChild(createCard());