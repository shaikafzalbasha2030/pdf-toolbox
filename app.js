
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("toolGrid");
  const count = document.getElementById("toolCount");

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

  grid.innerHTML = "";

  tools.forEach(([name, description, icon]) => {
    const card = document.createElement("button");
    card.className = "tool-card";
    card.type = "button";

    card.innerHTML = `
      <span class="tool-icon">${icon}</span>
      <h3>${name}</h3>
      <p>${description}</p>
    `;

    grid.appendChild(card);
  });

  count.textContent = `${tools.length} tools`;
});
