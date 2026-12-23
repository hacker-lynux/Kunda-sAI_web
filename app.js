
  // Chat
  async function sendMessage() {
    const text = input.value.trim();

    if (!text || sending) return;

    sending = true;
    sendBtn.disabled = true;
    input.value = "";

    welcome.hidden = true;

    history.push({
      role: "user",
      content: text
    });

    saveHistory();
    displayMessage(text, "user");

    const loading = document.createElement("div");
    loading.className = "message bot";
    loading.textContent = "Preparing your lesson...";
    messages.appendChild(loading);
    messages.scrollTop = messages.scrollHeight;

    try {
      const response = await fetch("/.netlify/functions/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: history.slice(-20)
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to get a response.");
      }

      const reply = data.reply;

      if (!reply) {
        throw new Error("The study engine returned an empty response.");
      }

      loading.remove();

      history.push({
        role: "assistant",
        content: reply
      });

      saveHistory();
      displayMessage(reply, "bot");

    } catch (error) {
      loading.remove();

      const errorMessage =
        "Sorry, I couldn't process that question. Please try again.";

      displayMessage(errorMessage, "bot");
      showToast(error.message || "Connection error.");

    } finally {
      sending = false;
      sendBtn.disabled = false;
      input.focus();
    }
  }
