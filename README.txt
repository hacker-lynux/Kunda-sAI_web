KUNDA'S AI — JAVASCRIPT FILES

Files:
- study-engine.js: built-in offline educational explanations.
- app.js: chat UI controller, local notes/memories/history, voice, timer and stopwatch.

IMPORTANT:
1. Keep your existing index.html and style.css.
2. In index.html, load scripts in this exact order just before </body>:
   <script src="study-engine.js"></script>
   <script src="app.js"></script>
3. The HTML should contain these main chat IDs:
   messages, messageInput, sendBtn
4. Optional feature IDs used by app.js:
   welcome, toast, pageTitle,
   notesList, noteInput, addNoteBtn,
   memoriesList, memoryInput, addMemoryBtn,
   voiceToggle, voiceInputBtn,
   timerMinutes, timerDisplay, startTimerBtn, pauseTimerBtn, resetTimerBtn,
   stopwatchDisplay, startStopwatchBtn, pauseStopwatchBtn, resetStopwatchBtn,
   clearChatBtn, clearDataBtn
5. Navigation buttons use data-nav="chat|notes|memories|timer|settings".
   Panels use data-panel with the matching value.
6. This app does not connect to an online AI. The study engine only answers topics
   included in its built-in lesson library and will say when it does not know.

All saved data stays in the browser's local storage on that device.
