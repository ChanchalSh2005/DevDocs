let askButton;

document.addEventListener("mouseup", () => {
  const selectedText = window.getSelection().toString().trim();
  if (!selectedText) {
    if (askButton) askButton.remove();
    return;
  }

  const range = window.getSelection().getRangeAt(0);
  const rect = range.getBoundingClientRect();

  showAskButton(selectedText, rect.left + window.scrollX, rect.top + window.scrollY - 40);
});

function showAskButton(text, x, y) {
  if (askButton) askButton.remove();

  askButton = document.createElement("button");
  askButton.innerText = "Ask DevDocs+";
  askButton.style.position = "absolute";
  askButton.style.top = `${y}px`;
  askButton.style.left = `${x}px`;
  askButton.style.background = "#2563EB";
  askButton.style.color = "white";
  askButton.style.padding = "6px 10px";
  askButton.style.border = "none";
  askButton.style.borderRadius = "8px";
  askButton.style.cursor = "pointer";
  askButton.style.zIndex = 99999;
  askButton.style.fontSize = "12px";
  askButton.style.boxShadow = "0 2px 8px rgba(0,0,0,0.2)";
  askButton.style.fontFamily = "sans-serif";

  document.body.appendChild(askButton);

  askButton.onclick = () => {
    askDevDocs(text);
    askButton.remove();
  };

  setTimeout(() => askButton && askButton.remove(), 5000);
}

async function askDevDocs(text) {
  const popup = createPopup("💭 Thinking...");

  try {
    const response = await fetch("http://127.0.0.1:8000/api/explain", { // ✅ Fixed endpoint
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });

    const data = await response.json();
    popup.innerHTML = `<h4 style="margin:0 0 6px;">🧠 DevDocs+ Says:</h4><p>${data.result}</p>`;
  } catch (err) {
    popup.innerHTML = `<p style="color:red;">❌ Error: ${err.message}</p>`;
  }
}

function createPopup(message) {
  const popup = document.createElement("div");
  popup.style.position = "fixed";
  popup.style.bottom = "20px";
  popup.style.right = "20px";
  popup.style.width = "320px";
  popup.style.background = "white";
  popup.style.border = "1px solid #ddd";
  popup.style.borderRadius = "8px";
  popup.style.boxShadow = "0 2px 10px rgba(0,0,0,0.3)";
  popup.style.padding = "10px";
  popup.style.fontFamily = "sans-serif";
  popup.style.fontSize = "14px";
  popup.style.zIndex = 100000;
  popup.innerHTML = `<p>${message}</p>`;

  const closeBtn = document.createElement("span");
  closeBtn.innerHTML = "✕";
  closeBtn.style.float = "right";
  closeBtn.style.cursor = "pointer";
  closeBtn.onclick = () => popup.remove();
  popup.appendChild(closeBtn);

  document.body.appendChild(popup);
  return popup;
}
