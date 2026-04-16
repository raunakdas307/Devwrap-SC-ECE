export function createCard() {
  const div = document.createElement("div");
  div.innerHTML = `
    <div style="padding:10px; background:#eee; margin-top:10px;">
      Sample Component Card
    </div>
  `;
  return div;
}