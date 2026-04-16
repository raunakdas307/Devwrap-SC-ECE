//if not seperate file, you can integrate this within main.js.

// Format date (example helper)
export function formatDate() {
  const date = new Date();
  return date.toLocaleDateString();
}

// Capitalize first letter
export function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// Simple ID generator
export function generateId() {
  return Math.floor(Math.random() * 100000);
}