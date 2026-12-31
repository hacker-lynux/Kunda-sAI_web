/* KUNDA'S AI — APP CONTROLLER
   Works with the matching index.html. All data is stored locally in this browser.
*/
(function () {
  "use strict";

  const $ = id => document.getElementById(id);
  const STORE = {
    history: "kunda_ai_history_v1",
    notes: "kunda_ai_notes_v1",
    memories: "kunda_ai_memories_v1",
    settings: "kunda_ai_settings_v1"
  };
  const read = (key, fallback) => {
    try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
    catch (_) { return fallback; }
  };
  const write = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch (_) { toast("Couldn't save. Browser storage may be full."); }
  };
  const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
  const formatText = value => escapeHTML(value).replace(/\n/g, "<br>");

  let history = read(STORE.history, []);
  let notes = read(STORE.notes, []);
  let memories = read(STORE.memories, []);
  let timerInterval = null, stopwatchInterval = null;
  let timerRemaining = 0, stopwatchStarted = 0, stopwatchElapsed = 0;
  let recognition = null;

  function toast(message) {
    const el = $("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => el.classList.remove("show"), 2400);
  }

  function addMessage(role, text, save = true) {
    const container = $("messages");
    if (!container) return;
    const item = document.createElement("div");
    item.className = "message " + (role === "user" ? "user-message" : "assistant-message");
    item.innerHTML = '<div class="message-content">' + formatText(text) + "</div>";
    container.appendChild(item);
    container.scrollTop = container.scrollHeight;
    if (save) {
      history.push({ role, text, at: Date.now() });
      write(STORE.history, history.slice(-150));
    }
  }

  function renderHistory() {
    const container = $("messages");
    if (!container) return;
    container.innerHTML = "";
    if (!history.length) {
      const welcome = $("welcome");
      if (welcome) welcome.hidden = false;
      return;
    }
    const welcome = $("welcome");
    if (welcome) welcome.hidden = true;
    history.forEach(m => addMessage(m.role, m.text, false));
  }

  function sendMessage() {
    const input = $("messageInput");
    if (!input) return;
    const question = input.value.trim();
    if (!question) return;
    if (!window.KundaStudy || typeof window.KundaStudy.answer !== "function") {
      toast("Study engine hasn't loaded. Check the script order in index.html.");
      return;
    }
    const welcome = $("welcome");
    if (welcome) welcome.hidden = true;
    addMessage("user", question);
    input.value = "";
    const reply = window.KundaStudy.answer(question);
    addMessage("assistant", reply);
    const settings = read(STORE.settings, { voice: false });
    if (settings.voice) speak(reply);
  }

  function showPanel(name) {
    document.querySelectorAll("[data-panel]").forEach(panel => {
      panel.hidden = panel.dataset.panel !== name;
    });
    document.querySelectorAll("[data-nav]").forEach(button => {
      button.classList.toggle("active", button.dataset.nav === name);
    });
    const title = $("pageTitle");
    if (title) title.textContent = name === "chat" ? "Chat" :
      name === "notes" ? "My notes" :
      name === "memories" ? "My memories" :
      name === "timer" ? "Timer & stopwatch" : "Settings";
  }

  function renderItems(list, targetId, emptyText, removeFn) {
    const target = $(targetId);
    if (!target) return;
    target.innerHTML = "";
    if (!list.length) {
      const p = document.createElement("p");
      p.className = "empty-state";
      p.textContent = emptyText;
      target.appendChild(p);
      return;
    }
    list.forEach((entry, index) => {
      const card = document.createElement("div");
      card.className = "saved-item";
      const content = document.createElement("p");
      content.textContent = entry.text;
      const remove = document.createElement("button");
      remove.type = "button";
      remove.textContent = "Delete";
      remove.addEventListener("click", () => removeFn(index));
      card.append(content, remove);
      target.appendChild(card);
    });
  }

  function renderNotes() {
    renderItems(notes, "notesList", "No notes saved yet.", index => {
      notes.splice(index, 1); write(STORE.notes, notes); renderNotes();
    });
  }
  function renderMemories() {
    renderItems(memories, "memoriesList", "No memories saved yet.", index => {
      memories.splice(index, 1); write(STORE.memories, memories); renderMemories();
    });
  }
  function addSavedItem(inputId, listName) {
    const input = $(inputId);
    if (!input || !input.value.trim()) return;
    const value = input.value.trim();
    if (listName === "notes") {
      notes.push({ text: value, at: Date.now() }); write(STORE.notes, notes); renderNotes();
    } else {
      memories.push({ text: value, at: Date.now() }); write(STORE.memories, memories); renderMemories();
    }
    input.value = "";
    toast("Saved on this device.");
  }

  function speak(text) {
    if (!("speechSynthesis" in window)) { toast("Speech is not supported by this browser."); return; }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    window.speechSynthesis.speak(utterance);
  }

  function setupVoice() {
    const toggle = $("voiceToggle");
    const settings = read(STORE.settings, { voice: false });
    if (toggle) toggle.checked = !!settings.voice;
    if (toggle) toggle.addEventListener("change", () => {
      settings.voice = toggle.checked; write(STORE.settings, settings);
      toast(toggle.checked ? "Voice replies enabled." : "Voice replies disabled.");
    });
    const voiceButton = $("voiceInputBtn");
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (voiceButton && SpeechRecognition) {
      recognition = new SpeechRecognition();
      recognition.lang = "en-ZM";
      recognition.interimResults = false;
      recognition.onresult = event => {
        const input = $("messageInput");
        if (input) input.value = event.results[0][0].transcript;
      };
      recognition.onerror = () => toast("Voice input wasn't available. You can type instead.");
      voiceButton.addEventListener("click", () => {
        try { recognition.start(); } catch (_) { toast("Voice input is already starting."); }
      });
    } else if (voiceButton) {
      voiceButton.disabled = true;
      voiceButton.title = "Voice input is not supported in this browser.";
    }
  }

  function clockText(seconds) {
    const s = Math.max(0, Math.floor(seconds));
    const h = String(Math.floor(s / 3600)).padStart(2, "0");
    const m = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
    const sec = String(s % 60).padStart(2, "0");
    return h + ":" + m + ":" + sec;
  }
  function updateTimer() {
    const el = $("timerDisplay");
    if (el) el.textContent = clockText(timerRemaining);
  }
  function startTimer() {
    if (timerInterval) return;
    const minutes = Number($("timerMinutes")?.value || 0);
    if (timerRemaining <= 0) timerRemaining = Math.max(0, minutes * 60);
    if (timerRemaining <= 0) { toast("Enter a timer duration in minutes."); return; }
    timerInterval = setInterval(() => {
      timerRemaining--;
      updateTimer();
      if (timerRemaining <= 0) {
        clearInterval(timerInterval); timerInterval = null;
        toast("Timer finished.");
        if ("speechSynthesis" in window) speak("Your timer has finished.");
      }
    }, 1000);
  }
  function pauseTimer() { clearInterval(timerInterval); timerInterval = null; }
  function resetTimer() {
    pauseTimer();
    timerRemaining = Math.max(0, Number($("timerMinutes")?.value || 0) * 60);
    updateTimer();
  }
  function updateStopwatch() {
    const elapsed = stopwatchElapsed + (stopwatchStarted ? (Date.now() - stopwatchStarted) / 1000 : 0);
    const el = $("stopwatchDisplay");
    if (el) el.textContent = clockText(elapsed);
  }
  function startStopwatch() {
    if (stopwatchStarted) return;
    stopwatchStarted = Date.now();
    if (!stopwatchInterval) stopwatchInterval = setInterval(updateStopwatch, 250);
  }
  function pauseStopwatch() {
    if (stopwatchStarted) stopwatchElapsed += (Date.now() - stopwatchStarted) / 1000;
    stopwatchStarted = 0;
    updateStopwatch();
  }
  function resetStopwatch() {
    pauseStopwatch(); stopwatchElapsed = 0; updateStopwatch();
  }

  function bind(id, event, handler) {
    const el = $(id);
    if (el) el.addEventListener(event, handler);
  }

  function init() {
    renderHistory();
    renderNotes();
    renderMemories();
    updateTimer();
    updateStopwatch();
    bind("sendBtn", "click", sendMessage);
    bind("messageInput", "keydown", event => {
      if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); sendMessage(); }
    });
    document.querySelectorAll("[data-nav]").forEach(button => {
      button.addEventListener("click", () => showPanel(button.dataset.nav));
    });
    bind("addNoteBtn", "click", () => addSavedItem("noteInput", "notes"));
    bind("addMemoryBtn", "click", () => addSavedItem("memoryInput", "memories"));
    bind("startTimerBtn", "click", startTimer);
    bind("pauseTimerBtn", "click", pauseTimer);
    bind("resetTimerBtn", "click", resetTimer);
    bind("startStopwatchBtn", "click", startStopwatch);
    bind("pauseStopwatchBtn", "click", pauseStopwatch);
    bind("resetStopwatchBtn", "click", resetStopwatch);
    bind("clearChatBtn", "click", () => {
      if (!window.confirm("Clear the saved chat history on this device?")) return;
      history = []; write(STORE.history, history); renderHistory(); toast("Chat history cleared.");
    });
    bind("clearDataBtn", "click", () => {
      if (!window.confirm("Delete all Kunda's AI notes, memories, and chat history saved on this device?")) return;
      history = []; notes = []; memories = [];
      Object.values(STORE).forEach(key => localStorage.removeItem(key));
      renderHistory(); renderNotes(); renderMemories(); toast("Local app data cleared.");
    });
    setupVoice();
    document.querySelectorAll("[data-nav]").forEach(button => {
      if (button.dataset.nav === "chat") button.classList.add("active");
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
