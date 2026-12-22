
document.addEventListener("DOMContentLoaded", () => {
  const $ = id => document.getElementById(id);

  const messages = $("messages");
  const input = $("messageInput");
  const sendBtn = $("sendBtn");
  const welcome = $("welcome");
  const toast = $("toast");

  const read = (key, fallback) => {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return value ?? fallback;
    } catch {
      return fallback;
    }
  };

  let history = read("kunda_history", []);
  let memories = read("kunda_memories", []);
  let sending = false;

  function saveHistory() {
    localStorage.setItem("kunda_history", JSON.stringify(history));
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2500);
  }

  function displayMessage(text, sender) {
    const div = document.createElement("div");
    div.className = `message ${sender}`;
    div.textContent = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }

  function refreshChat() {
    messages.innerHTML = "";
    history.forEach(item => {
      displayMessage(
        item.content,
        item.role === "user" ? "user" : "bot"
      );
    });
    welcome.hidden = history.length > 0;
  }

  refreshChat();

  // Navigation
  const titles = {
    chat: "Chat with Kunda's AI",
    notes: "My notes",
    memory: "My memories",
    tools: "Timer & stopwatch",
    settings: "Settings"
  };

  document.querySelectorAll("[data-panel]").forEach(button => {
    button.addEventListener("click", () => {
      const panel = button.dataset.panel;

      document.querySelectorAll(".panel").forEach(item => {
        item.classList.remove("active");
      });

      const target = $(`panel-${panel}`);
      if (target) target.classList.add("active");

      document.querySelectorAll(".nav-btn").forEach(item => {
        item.classList.toggle("active", item === button);
      });

      $("topbarTitle").textContent = titles[panel] || "Kunda's AI";
      $("sidebar").classList.remove("open");
    });
  });

  // New chat
  $("newChatBtn").addEventListener("click", () => {
    history = [];
    saveHistory();
    refreshChat();
    input.value = "";
    showToast("New chat started!");
  });

  // Chat
  async function sendMessage() {
    const text = input.value.trim();

    if (!text || sending) return;

    sending = true;
    sendBtn.disabled = true;
    input.value = "";

    welcome.hidden = true;

    history.push({ role: "user", content: text });
    saveHistory();
    displayMessage(text, "user");

    const loading = document.createElement("div");
    loading.className = "message bot";
    loading.textContent = "Thinking...";
    messages.appendChild(loading);

    try {
      const response = await fetch("/.netlify/functions/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "system",
              content:
                "You are Kunda's friendly, cheerful and respectful AI assistant. Be clear, patient and helpful. Address the user as Kunda when natural. Saved memories: " +
                memories.join("; ")
            },
            ...history.slice(-20)
          ]
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "The AI service returned an error.");
      }

      if (!data.reply) {
        throw new Error("The AI returned an empty response.");
      }

      loading.remove();

      history.push({
        role: "assistant",
        content: data.reply
      });

      saveHistory();
      displayMessage(data.reply, "bot");

      if ($("speakToggle").checked && "speechSynthesis" in window) {
        speechSynthesis.cancel();
        speechSynthesis.speak(
          new SpeechSynthesisUtterance(data.reply)
        );
      }

    } catch (error) {
      console.error("Chat error:", error);
      loading.textContent = "Sorry, something went wrong: " + error.message;
      showToast("Couldn't reach Kunda's AI.");
    } finally {
      sending = false;
      sendBtn.disabled = false;
      input.focus();
    }
  }

  sendBtn.addEventListener("click", sendMessage);

  input.addEventListener("keydown", event => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  });

  // Suggested prompts
  document.querySelectorAll("[data-prompt]").forEach(button => {
    button.addEventListener("click", () => {
      input.value = button.dataset.prompt;
      sendMessage();
    });
  });

  // Notes
  $("notesArea").value = localStorage.getItem("kunda_notes") || "";

  $("saveNotesBtn").addEventListener("click", () => {
    localStorage.setItem("kunda_notes", $("notesArea").value);
    $("notesStatus").textContent = "Saved just now";
    showToast("Notes saved!");
  });

  // Memories
  function renderMemories() {
    const list = $("memoryList");
    list.innerHTML = "";

    memories.forEach((memory, index) => {
      const item = document.createElement("div");
      item.className = "memory-item";

      const text = document.createElement("span");
      text.textContent = memory;

      const remove = document.createElement("button");
      remove.className = "text-btn";
      remove.textContent = "Delete";
      remove.addEventListener("click", () => {
        memories.splice(index, 1);
        localStorage.setItem("kunda_memories", JSON.stringify(memories));
        renderMemories();
        showToast("Memory deleted.");
      });

      item.append(text, remove);
      list.appendChild(item);
    });
  }

  renderMemories();

  $("saveMemoryBtn").addEventListener("click", () => {
    const value = $("memoryInput").value.trim();

    if (!value) {
      showToast("Write a memory first.");
      return;
    }

    memories.push(value);
    localStorage.setItem("kunda_memories", JSON.stringify(memories));
    $("memoryInput").value = "";
    renderMemories();
    showToast("Memory saved!");
  });

  // Timer
  let timerRemaining = 60;
  let timerInterval = null;

  function updateTimer() {
    const mins = Math.floor(timerRemaining / 60);
    const secs = timerRemaining % 60;
    $("timerDisplay").textContent =
      `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  $("timerBtn").addEventListener("click", () => {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
      $("timerBtn").textContent = "Resume timer";
      $("timerStatus").textContent = "Paused";
      return;
    }

    if (timerRemaining <= 0) {
      timerRemaining = 60;
      updateTimer();
    }

    $("timerBtn").textContent = "Pause timer";
    $("timerStatus").textContent = "Timer running";

    timerInterval = setInterval(() => {
      timerRemaining--;
      updateTimer();

      if (timerRemaining <= 0) {
        clearInterval(timerInterval);
        timerInterval = null;
        $("timerBtn").textContent = "Start timer";
        $("timerStatus").textContent = "Time is up!";
        showToast("One minute is up!");
      }
    }, 1000);
  });

  // Stopwatch
  let stopwatchSeconds = 0;
  let stopwatchInterval = null;

  function updateStopwatch() {
    const mins = Math.floor(stopwatchSeconds / 60);
    const secs = stopwatchSeconds % 60;

    $("stopwatchDisplay").textContent =
      `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  $("stopwatchBtn").addEventListener("click", () => {
    if (stopwatchInterval) {
      clearInterval(stopwatchInterval);
      stopwatchInterval = null;
      $("stopwatchBtn").textContent = "Resume stopwatch";
      $("stopwatchStatus").textContent = "Paused";
    } else {
      stopwatchInterval = setInterval(() => {
        stopwatchSeconds++;
        updateStopwatch();
      }, 1000);

      $("stopwatchBtn").textContent = "Pause stopwatch";
      $("stopwatchStatus").textContent = "Running";
    }
  });

  $("resetStopwatchBtn").addEventListener("click", () => {
    clearInterval(stopwatchInterval);
    stopwatchInterval = null;
    stopwatchSeconds = 0;
    updateStopwatch();
    $("stopwatchBtn").textContent = "Start stopwatch";
    $("stopwatchStatus").textContent = "Not running";
  });

  // Settings
  $("saveSettingsBtn").addEventListener("click", () => {
    localStorage.setItem(
      "kunda_model",
      $("modelInput").value.trim()
    );
    showToast("Settings saved!");
  });

  $("modelInput").value =
    localStorage.getItem("kunda_model") || "openai/gpt-oss-20b";

  $("speakToggle").checked =
    localStorage.getItem("kunda_speak") !== "false";

  $("speakToggle").addEventListener("change", event => {
    localStorage.setItem("kunda_speak", event.target.checked);
  });

  // Clear browser data
  $("clearDataBtn").addEventListener("click", () => {
    if (!confirm("Are you sure you want to clear chats, notes and memories on this browser?")) {
      return;
    }

    ["kunda_history", "kunda_notes", "kunda_memories", "kunda_model", "kunda_speak"]
      .forEach(key => localStorage.removeItem(key));

    history = [];
    memories = [];
    $("notesArea").value = "";
    $("modelInput").value = "openai/gpt-oss-20b";
    $("speakToggle").checked = true;

    renderMemories();
    refreshChat();
    showToast("Browser data cleared.");
  });

  // Voice input
  $("voiceBtn").addEventListener("click", () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      showToast("Voice input isn't supported by this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;

    recognition.onresult = event => {
      input.value = event.results[0][0].transcript;
      input.focus();
    };

    recognition.onerror = () => {
      showToast("Couldn't use the microphone.");
    };

    recognition.start();
  });

  // Mobile menu
  $("menuBtn").addEventListener("click", () => {
    $("sidebar").classList.toggle("open");
  });
});
