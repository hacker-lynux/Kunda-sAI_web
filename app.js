
const messages = document.getElementById("messages");
const input = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

let history = JSON.parse(localStorage.getItem("kunda_history") || "[]");

function displayMessage(text, sender) {
  const div = document.createElement("div");
  div.className = `message ${sender}`;
  div.textContent = text;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

history.forEach(item => {
  displayMessage(item.content, item.role === "user" ? "user" : "bot");
});

async function sendMessage() {
  const text = input.value.trim();
  if (!text) return;

  input.value = "";
  history.push({ role: "user", content: text });
  displayMessage(text, "user");

  const loading = document.createElement("div");
  loading.className = "message bot";
  loading.textContent = "Thinking...";
  messages.appendChild(loading);

  sendBtn.disabled = true;

  try {
    const response = await fetch("/.netlify/functions/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [
          {
            role: "system",
            content: "You are Kunda's friendly, cheerful and respectful AI assistant. Be clear, patient and helpful."
          },
          ...history.slice(-20)
        ]
      })
    });

    const data = await response.json();
    loading.remove();

    if (!response.ok) throw new Error(data.error || "Request failed");

    const reply = data.reply;
    history.push({ role: "assistant", content: reply });
    localStorage.setItem("kunda_history", JSON.stringify(history));

    displayMessage(reply, "bot");

  } catch (error) {
    loading.textContent = "Sorry, something went wrong. Please try again.";
    console.error(error);
  }

  sendBtn.disabled = false;
}

sendBtn.addEventListener("click", sendMessage);

input.addEventListener("keydown", event => {
  if (event.key === "Enter") sendMessage();
});
