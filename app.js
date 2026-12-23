/* KUNDA'S AI — APP.JS
   Offline study companion.
   No APIs, API keys or paid services.
*/

(() => {
  "use strict";

  const $ = id => document.getElementById(id);

  const STORAGE = {
    chats: "kunda_chat_history_v1",
    notes: "kunda_notes_v1",
    memories: "kunda_memories_v1",
    voice: "kunda_voice_enabled"
  };

  const el = {
    messages: $("messages"),
    input: $("messageInput"),
    send: $("sendBtn"),
    welcome: $("welcome"),
    toast: $("toast"),
    notes: $("notesList"),
    noteInput: $("noteInput"),
    saveNote: $("saveNoteBtn"),
    memories: $("memoriesList"),
    memoryInput: $("memoryInput"),
    saveMemory: $("saveMemoryBtn"),
    timerDisplay: $("timerDisplay"),
    startTimer: $("startTimerBtn"),
    stopTimer: $("stopTimerBtn"),
    stopwatchDisplay: $("stopwatchDisplay"),
    startStopwatch: $("startStopwatchBtn"),
    stopStopwatch: $("stopStopwatchBtn"),
    voiceToggle: $("voiceToggle")
  };

  function read(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value === null ? fallback : JSON.parse(value);
    } catch (error) {
      return fallback;
    }
  }

  function write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      showToast("Unable to save browser data.");
    }
  }

  function showToast(message) {
    if (!el.toast) {
      console.log(message);
      return;
    }

    el.toast.textContent = message;
    el.toast.classList.add("show");

    clearTimeout(showToast.timeout);

    showToast.timeout = setTimeout(() => {
      el.toast.classList.remove("show");
    }, 2800);
  }

  let chat = read(STORAGE.chats, []);
  let notes = read(STORAGE.notes, []);
  let memories = read(STORAGE.memories, []);

  if (!Array.isArray(chat)) chat = [];
  if (!Array.isArray(notes)) notes = [];
  if (!Array.isArray(memories)) memories = [];

  let sending = false;

  function displayMessage(role, content, save = true) {
    if (!el.messages) return;

    if (el.welcome) {
      el.welcome.style.display = "none";
    }

    const message = document.createElement("div");

    message.className =
      role === "user" ? "message user" : "message bot";

    message.textContent = String(content);

    el.messages.appendChild(message);

    el.messages.scrollTop = el.messages.scrollHeight;

    if (save) {
      chat.push({
        role,
        content: String(content),
        time: Date.now()
      });

      if (chat.length > 300) {
        chat = chat.slice(-300);
      }

      write(STORAGE.chats, chat);
    }
  }

  function restoreChat() {
    if (!el.messages) return;

    el.messages.innerHTML = "";

    if (!chat.length) {
      if (el.welcome) el.welcome.style.display = "";
      return;
    }

    if (el.welcome) el.welcome.style.display = "none";

    chat.forEach(item => {
      const message = document.createElement("div");

      message.className =
        item.role === "user"
          ? "message user"
          : "message bot";

      message.textContent = item.content || "";

      el.messages.appendChild(message);
    });

    el.messages.scrollTop = el.messages.scrollHeight;
  }

  function getStudyEngine() {
    const engine = window.KundaStudy;

    if (
      engine &&
      typeof engine.answer === "function"
    ) {
      return engine;
    }

    return null;
  }

  async function sendMessage() {
    if (sending || !el.input || !el.send) return;

    const question = el.input.value.trim();

    if (!question) return;

    const engine = getStudyEngine();

    if (!engine) {
      showToast(
        "Study engine unavailable. Check study-engine.js."
      );

      console.error(
        "window.KundaStudy.answer is missing."
      );

      return;
    }

    sending = true;

    el.send.disabled = true;

    const originalText = el.send.textContent;

    el.send.textContent = "Thinking...";

    el.input.value = "";

    displayMessage("user", question);

    try {
      const result = await Promise.resolve(
        engine.answer(question)
      );

      let answer;

      if (typeof result === "string") {
        answer = result;
      } else if (
        result &&
        typeof result.answer === "string"
      ) {
        answer = result.answer;
      } else if (
        result &&
        typeof result.text === "string"
      ) {
        answer = result.text;
      } else {
        answer =
          "I couldn't find a reliable answer in my built-in study material yet. Try including the subject and topic.";
      }

      displayMessage("bot", answer);

      const voiceEnabled = el.voiceToggle
        ? el.voiceToggle.checked
        : localStorage.getItem(STORAGE.voice) === "true";

      if (
        voiceEnabled &&
        "speechSynthesis" in window
      ) {
        window.speechSynthesis.cancel();

        const speech = new SpeechSynthesisUtterance(answer);

        speech.lang = "en-ZM";

        window.speechSynthesis.speak(speech);
      }

    } catch (error) {
      console.error("Study engine error:", error);

      displayMessage(
        "bot",
        "Sorry, something went wrong while preparing that answer. Please try again."
      );

      showToast("Study engine error.");

    } finally {
      sending = false;

      el.send.disabled = false;

      el.send.textContent = originalText || "Send";

      el.input.focus();
    }
  }

  function renderList(container, items, type) {
    if (!container) return;

    container.innerHTML = "";

    if (!items.length) {
      const empty = document.createElement("p");

      empty.textContent =
        type === "note"
          ? "No notes saved yet."
          : "No memories saved yet.";

      container.appendChild(empty);

      return;
    }

    items.forEach((value, index) => {
      const row = document.createElement("div");

      row.className = "saved-item";

      const text = document.createElement("span");

      text.textContent = value;

      const remove = document.createElement("button");

      remove.type = "button";

      remove.textContent = "Delete";

      remove.addEventListener("click", () => {
        items.splice(index, 1);

        write(
          type === "note"
            ? STORAGE.notes
            : STORAGE.memories,
          items
        );

        renderList(container, items, type);
      });

      row.appendChild(text);
      row.appendChild(remove);

      container.appendChild(row);
    });
  }

  function addItem(input, items, key, container, type) {
    if (!input) return;

    const value = input.value.trim();

    if (!value) {
      showToast("Write something first.");
      return;
    }

    items.unshift(value);

    write(key, items);

    input.value = "";

    renderList(container, items, type);

    showToast(
      type === "note"
        ? "Note saved."
        : "Memory saved."
    );
  }

  // CHAT BUTTON

  if (el.send) {
    el.send.addEventListener("click", sendMessage);
  }

  if (el.input) {
    el.input.addEventListener("keydown", event => {
      if (
        event.key === "Enter" &&
        !event.shiftKey
      ) {
        event.preventDefault();
        sendMessage();
      }
    });
  }

  // NOTES

  if (el.saveNote) {
    el.saveNote.addEventListener("click", () => {
      addItem(
        el.noteInput,
        notes,
        STORAGE.notes,
        el.notes,
        "note"
      );
    });
  }

  // MEMORIES

  if (el.saveMemory) {
    el.saveMemory.addEventListener("click", () => {
      addItem(
        el.memoryInput,
        memories,
        STORAGE.memories,
        el.memories,
        "memory"
      );
    });
  }

  // TIMER

  let timerInterval = null;

  function formatTime(seconds) {
    seconds = Math.max(0, Math.floor(seconds));

    const minutes = Math.floor(seconds / 60);

    const remainingSeconds = seconds % 60;

    return (
      String(minutes).padStart(2, "0") +
      ":" +
      String(remainingSeconds).padStart(2, "0")
    );
  }

  let timerEnd = 0;

  function updateTimer() {
    const remaining = Math.max(
      0,
      Math.ceil((timerEnd - Date.now()) / 1000)
    );

    if (el.timerDisplay) {
      el.timerDisplay.textContent = formatTime(remaining);
    }

    if (remaining <= 0 && timerInterval) {
      clearInterval(timerInterval);

      timerInterval = null;

      showToast("Timer finished.");
    }
  }

  if (el.startTimer) {
    el.startTimer.addEventListener("click", () => {
      const minutesInput = $("timerMinutes");
      const secondsInput = $("timerSeconds");

      const minutes = minutesInput
        ? Number(minutesInput.value) || 0
        : 1;

      const seconds = secondsInput
        ? Number(secondsInput.value) || 0
        : 0;

      const total = Math.max(
        1,
        minutes * 60 + seconds
      );

      if (timerInterval) {
        clearInterval(timerInterval);
      }

      timerEnd = Date.now() + total * 1000;

      updateTimer();

      timerInterval = setInterval(updateTimer, 250);
    });
  }

  if (el.stopTimer) {
    el.stopTimer.addEventListener("click", () => {
      if (timerInterval) {
        clearInterval(timerInterval);
      }

      timerInterval = null;

      if (el.timerDisplay) {
        el.timerDisplay.textContent = "00:00";
      }
    });
  }

  // STOPWATCH

  let stopwatchInterval = null;
  let stopwatchStarted = 0;
  let stopwatchElapsed = 0;

  function updateStopwatch() {
    const total =
      stopwatchElapsed +
      (Date.now() - stopwatchStarted);

    if (el.stopwatchDisplay) {
      el.stopwatchDisplay.textContent =
        formatTime(total / 1000);
    }
  }

  if (el.startStopwatch) {
    el.startStopwatch.addEventListener("click", () => {
      if (stopwatchInterval) return;

      stopwatchStarted = Date.now();

      stopwatchInterval = setInterval(
        updateStopwatch,
        250
      );
    });
  }

  if (el.stopStopwatch) {
    el.stopStopwatch.addEventListener("click", () => {
      if (stopwatchInterval) {
        stopwatchElapsed +=
          Date.now() - stopwatchStarted;

        clearInterval(stopwatchInterval);

        stopwatchInterval = null;

        updateStopwatch();

      } else {
        stopwatchElapsed = 0;

        if (el.stopwatchDisplay) {
          el.stopwatchDisplay.textContent = "00:00";
        }
      }
    });
  }

  // VOICE

  if (el.voiceToggle) {
    el.voiceToggle.checked =
      localStorage.getItem(STORAGE.voice) === "true";

    el.voiceToggle.addEventListener("change", () => {
      localStorage.setItem(
        STORAGE.voice,
        String(el.voiceToggle.checked)
      );

      if (
        !el.voiceToggle.checked &&
        "speechSynthesis" in window
      ) {
        window.speechSynthesis.cancel();
      }
    });
  }

  // NAVIGATION

  document.querySelectorAll("[data-panel]").forEach(button => {
    button.addEventListener("click", () => {
      const panelName =
        button.getAttribute("data-panel");

      document.querySelectorAll(".panel").forEach(panel => {
        panel.classList.remove("active");
      });

      const target = $("panel-" + panelName);

      if (target) {
        target.classList.add("active");
      }

      document.querySelectorAll("[data-panel]").forEach(item => {
        item.classList.remove("active");
      });

      button.classList.add("active");
    });
  });

  // SUGGESTION BUTTONS

  document.querySelectorAll("[data-question]").forEach(button => {
    button.addEventListener("click", () => {
      if (!el.input) return;

      el.input.value =
        button.getAttribute("data-question") ||
        button.textContent.trim();

      sendMessage();
    });
  });

  // INITIALISE

  restoreChat();

  renderList(el.notes, notes, "note");

  renderList(el.memories, memories, "memory");

  console.info(
    "Kunda's AI ready. Study engine available:",
    Boolean(getStudyEngine())
  );

})();
