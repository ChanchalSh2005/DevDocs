// ================================
// DevDocs+ Popup Script (Fixed)
// ================================
// Listen for messages from the content script (iframe communication)
window.addEventListener("message", (event) => {
  const { type, query } = event.data || {};
  if (type === "SET_QUERY" && query) {
    const inputText = document.getElementById("inputText");
    inputText.value = query;
  }
});

const API_BASE_URL = "http://127.0.0.1:8000/api";


const inputText = document.getElementById("inputText");
const outputBox = document.getElementById("outputBox");
const explainBtn = document.getElementById("explainBtn");
const summarizeBtn = document.getElementById("summarizeBtn");
const searchBtn = document.getElementById("searchBtn");
const settingsBtn = document.getElementById("settingsBtn");


function showOutput(message, isLoading = false, isMarkdown = false) {
  if (isMarkdown) {
    outputBox.innerHTML = marked.parse(message);
  } else {
    outputBox.innerHTML = `<p class="${isLoading ? "loading" : ""}">${message}</p>`;
  }
}

// ================================
// 1️⃣ Explain Button
// ================================
explainBtn.addEventListener("click", async () => {
  const text = inputText.value.trim();
  if (!text) return showOutput("⚠️ Please enter or paste some code/text first!");

  showOutput("🧠 Thinking... please wait.", true);

  try {
    const response = await fetch(`${API_BASE_URL}/explain`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.detail || "Server error");

    showOutput(`💡 <strong>Explanation:</strong><br>${data.result}`);
  } catch (error) {
    console.error(error);
    showOutput("❌ Failed to fetch explanation. Check backend connection.");
  }
});

// ================================
// 2️⃣ Summarize Button
// ================================
summarizeBtn.addEventListener("click", async () => {
  const text = inputText.value.trim();
  if (!text) return showOutput("⚠️ Please enter or paste some code/text first!");

  showOutput("🧾 Summarizing...", true);

  try {
    const response = await fetch(`${API_BASE_URL}/summarize`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.detail || "Server error");

    showOutput(`📝 <strong>Summary:</strong><br>${data.result}`);
  } catch (error) {
    console.error(error);
    showOutput("❌ Failed to fetch summary. Check backend connection.");
  }
});

// ================================
// 3️⃣ Search Button (Fixed)
// ================================
searchBtn.addEventListener("click", async () => {
  const query = inputText.value.trim();
  if (!query) return showOutput("⚠️ Please type what you want to search first!");

  showOutput("🔍 Searching documentation...", true);

  try {
    const response = await fetch(`${API_BASE_URL}/search`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }), // ✅ FIXED key name
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.detail || "Server error");

    showOutput(`🌐 <strong>Search Result:</strong><br>${data.result}`);
  } catch (error) {
    console.error(error);
    showOutput("❌ Failed to perform search. Check backend connection.");
  }
});

settingsBtn.addEventListener("click", () => {
  alert("⚙️ Settings will be available in a future update!");
});
