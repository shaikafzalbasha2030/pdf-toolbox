const grid = document.getElementById("toolGrid");

const tools = [
  ["Merge PDF", "Combine multiple PDFs", "📑"],
  ["Split PDF", "Separate PDF pages", "✂️"],
  ["Compress PDF", "Reduce PDF file size", "📦"],
  ["JPG to PDF", "Convert images to PDF", "🖼️"],
  ["PDF to JPG", "Convert pages to images", "🌄"],
  ["Rotate PDF", "Rotate PDF pages", "🔄"],
  ["Organize PDF", "Reorder PDF pages", "📋"],
  ["Watermark", "Add a PDF watermark", "💧"],
  ["Page Numbers", "Number PDF pages", "🔢"],
  ["OCR", "Recognize text in scans", "🔍"],
  ["Protect PDF", "Password protect PDFs", "🔒"],
  ["Unlock PDF", "Remove PDF passwords", "🔓"]
];

tools.forEach(([name, description, icon]) => {
  const card = document.createElement("button");

  card.type = "button";
  card.className = "tool-card";

  card.innerHTML = `
    <span class="tool-icon">${icon}</span>
    <strong>${name}</strong>
    <small>${description}</small>
  `;

  card.addEventListener("click", () => {
    openTool(name);
  });

  grid.appendChild(card);
});

function openTool(name) {
  document.getElementById("workspace").hidden = false;
  document.getElementById("workspaceTitle").textContent = name;

  document.getElementById("workspaceDescription").textContent =
    "Select files to get started.";

  document.getElementById("workspace").scrollIntoView({
    behavior: "smooth"
  });
}
