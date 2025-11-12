let button, iframeContainer;
let lastSelectedText = "";

// Listen for text selection
document.addEventListener("mouseup", (e) => {
  const selectedText = window.getSelection().toString().trim();

  // Ignore mouseup events that occur on the button itself
  if (button && button.contains(e.target)) return;

  // Remove button if no text
  if (!selectedText) {
    if (button) button.style.display = "none";
    lastSelectedText = "";
    return;
  }

  lastSelectedText = selectedText;

  // Create the floating "Ask DevDocs+" button if not already created
  if (!button) {
    button = document.createElement("button");
    button.innerText = "Ask DevDocs+";
    Object.assign(button.style, {
      position: "absolute",
      background: "#4F46E5",
      color: "white",
      border: "none",
      padding: "6px 10px",
      borderRadius: "6px",
      boxShadow: "0 2px 5px rgba(0,0,0,0.3)",
      cursor: "pointer",
      fontSize: "13px",
      zIndex: 999999,
    });
    document.body.appendChild(button);

    // Prevent click from bubbling
    button.addEventListener("mousedown", (event) => event.stopPropagation());
    button.addEventListener("mouseup", (event) => event.stopPropagation());

    button.addEventListener("click", () => {
      openDevDocsPopup(lastSelectedText);
    });
  }

  // Position button near selection
  button.style.top = `${e.pageY + 10}px`;
  button.style.left = `${e.pageX + 10}px`;
  button.style.display = "block";
});

// Function to open DevDocs+ popup
function openDevDocsPopup(text) {
  if (iframeContainer) iframeContainer.remove();

  iframeContainer = document.createElement("div");
  Object.assign(iframeContainer.style, {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    width: "420px",
    height: "520px",
    background: "white",
    border: "1px solid #ccc",
    borderRadius: "10px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.3)",
    zIndex: 999999,
    overflow: "hidden",
  });

  const closeBtn = document.createElement("button");
  closeBtn.innerText = "✖";
  Object.assign(closeBtn.style, {
    position: "absolute",
    top: "5px",
    right: "10px",
    background: "transparent",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
  });
  closeBtn.addEventListener("click", () => iframeContainer.remove());

  const iframe = document.createElement("iframe");
  iframe.src = chrome.runtime.getURL("popup.html");
  Object.assign(iframe.style, {
    width: "100%",
    height: "100%",
    border: "none",
    borderRadius: "10px",
  });


  iframe.onload = () => {
  iframe.contentWindow.postMessage({ type: "SET_QUERY", query: text }, "*");
};


  iframeContainer.appendChild(iframe);
  iframeContainer.appendChild(closeBtn);
  document.body.appendChild(iframeContainer);
}
