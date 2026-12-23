
document.addEventListener("DOMContentLoaded", () => {
  const $ = id => document.getElementById(id);

  const messages = $("messages");
  const input = $("messageInput");
  const sendBtn = $("sendBtn");
  const welcome = $("welcome");
  const toast = $("toast");

  if (!messages || !input || !sendBtn) {
    console.error("Kunda's AI: Required chat elements are missing.");
    return;
  }

  const read = (key, fallback) => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  };

  const write = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
  };

  let history = read("kunda_history", []);
  let memories = read("kunda_memories", []);
  let notes = read("kunda_notes", []);
  let sending = false;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2500);
  }

  function saveHistory() {
    write("kunda_history", history);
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

    if (welcome) welcome.hidden = history.length > 0;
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

      $(`panel-${panel}`)?.classList.add("active");

      document.querySelectorAll(".nav-btn").forEach(item => {
        item.classList.toggle("active", item === button);
      });

      if ($("topbarTitle")) {
        $("topbarTitle").textContent =
          titles[panel] || "Kunda's AI";
      }

      $("sidebar")?.classList.remove("open");
    });
  });

  // New chat
  $("newChatBtn")?.addEventListener("click", () => {
    history = [];
    saveHistory();
    refreshChat();
    input.value = "";
    showToast("New chat started!");
  });

  // Local educational chat
  function sendMessage() {
    const text = input.value.trim();

    if (!text || sending) return;

    sending = true;
    sendBtn.disabled = true;
    input.value = "";

    if (welcome) welcome.hidden = true;

    history.push({ role: "user", content: text });
    saveHistory();
    displayMessage(text, "user");

    try {
      const reply = window.KundaStudy
        ? window.KundaStudy.answer(text)
        : "The study engine hasn't loaded. Please refresh the page.";

      history.push({
        role: "assistant",
        content: reply
      });

      saveHistory();
      displayMessage(reply, "bot");

      if (localStorage.getItem("kunda_voice") === "true") {
        speak(reply);
      }
    } catch (error) {
      console.error(error);
      displayMessage(
        "Something went wrong. Please try again.",
        "bot"
      );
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

  // Voice replies
  function speak(text) {
    if (!("speechSynthesis" in window)) {
      showToast("Voice replies aren't supported here.");
      return;
    }

    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-ZM";
    speechSynthesis.speak(utterance);
  }

  $("voiceToggle")?.addEventListener("change", event => {
    localStorage.setItem(
      "kunda_voice",
      String(event.target.checked)
    );
    showToast("Voice preference saved.");
  });

  // Notes
  function renderNotes() {
    const container = $("notesList");
    if (!container) return;

    container.innerHTML = "";

    notes.forEach((note, index) => {
      const item = document.createElement("div");
      item.className = "note-item";

      const content = document.createElement("p");
      content.textContent = note;

      const remove = document.createElement("button");
      remove.textContent = "Delete";
      remove.addEventListener("click", () => {
        notes.splice(index, 1);
        write("kunda_notes", notes);
        renderNotes();
      });

      item.append(content, remove);
      container.appendChild(item);
    });
  }

  $("saveNoteBtn")?.addEventListener("click", () => {
    const field = $("noteInput");
    const value = field?.value.trim();

    if (!value) return;

    notes.push(value);
    write("kunda_notes", notes);
    field.value = "";
    renderNotes();
    showToast("Note saved!");
  });

  renderNotes();

  // Memories
  function renderMemories() {
    const container = $("memoryList");
    if (!container) return;

    container.innerHTML = "";

    memories.forEach((memory, index) => {
      const item = document.createElement("div");
      item.className = "memory-item";

      const content = document.createElement("p");
      content.textContent = memory;

      const remove = document.createElement("button");
      remove.textContent = "Delete";
      remove.addEventListener("click", () => {
        memories.splice(index, 1);
        write("kunda_memories", memories);
        renderMemories();
      });

      item.append(content, remove);
      container.appendChild(item);
    });
  }

  $("saveMemoryBtn")?.addEventListener("click", () => {
    const field = $("memoryInput");
    const value = field?.value.trim();

    if (!value) return;

    memories.push(value);
    write("kunda_memories", memories);
    field.value = "";
    renderMemories();
    showToast("Memory saved!");
  });

  renderMemories();

  // Timer
  let timerInterval = null;
  let timerRemaining = 0;

  function displayTimer() {
    const minutes = Math.floor(timerRemaining / 60);
    const seconds = timerRemaining % 60;

    const display = $("timerDisplay");
    if (display) {
      display.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    }
  }

  $("startTimerBtn")?.addEventListener("click", () => {
    if (timerInterval) return;

    const minutes = Number($("timerMinutes")?.value || 0);
    if (timerRemaining <= 0) {
      timerRemaining = Math.max(0, minutes * 60);
    }

    if (timerRemaining <= 0) {
      showToast("Enter a valid timer duration.");
      return;
    }

    timerInterval = setInterval(() => {
      timerRemaining--;
      displayTimer();

      if (timerRemaining <= 0) {
        clearInterval(timerInterval);
        timerInterval = null;
        showToast("Timer finished!");
      }
    }, 1000);
  });

  $("pauseTimerBtn")?.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
  });

  $("resetTimerBtn")?.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
    timerRemaining = 0;
    displayTimer();
  });

  displayTimer();

  // Stopwatch
  let stopwatchInterval = null;
  let stopwatchSeconds = 0;

  function displayStopwatch() {
    const hours = Math.floor(stopwatchSeconds / 3600);
    const minutes = Math.floor((stopwatchSeconds % 3600) / 60);
    const seconds = stopwatchSeconds % 60;

    const display = $("stopwatchDisplay");
    if (display) {
      display.textContent =
        `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    }
  }

  $("startStopwatchBtn")?.addEventListener("click", () => {
    if (stopwatchInterval) return;

    stopwatchInterval = setInterval(() => {
      stopwatchSeconds++;
      displayStopwatch();
    }, 1000);
  });

  $("pauseStopwatchBtn")?.addEventListener("click", () => {
    clearInterval(stopwatchInterval);
    stopwatchInterval = null;
  });

  $("resetStopwatchBtn")?.addEventListener("click", () => {
    clearInterval(stopwatchInterval);
    stopwatchInterval = null;
    stopwatchSeconds = 0;
    displayStopwatch();
  });

  displayStopwatch();

  // Clear browser data
  $("clearDataBtn")?.addEventListener("click", () => {
    if (!confirm("Delete your chats, notes and memories from this browser?")) {
      return;
    }

    history = [];
    notes = [];
    memories = [];

    saveHistory();
    write("kunda_notes", notes);
    write("kunda_memories", memories);

    refreshChat();
    renderNotes();
    renderMemories();

    showToast("Browser data cleared.");
  });
});
