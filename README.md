# Kunda's AI — Web Edition

A simple browser-based version of Kunda's personal assistant.

## Features
- Groq-powered AI chat (API key stays on the server)
- Chat history saved in this browser
- Notes and user-controlled memories saved in this browser
- Memory suggestions require an explicit Save memory click
- Browser voice input where supported
- Spoken AI replies where supported
- One-minute timer and stopwatch
- Responsive pink-and-white interface

## Run locally

1. Install Python 3.10 or newer.
2. Open a terminal in this folder.
3. Create and activate a virtual environment (optional but recommended):
   - Windows: `py -m venv .venv` then `.venv\\Scripts\\activate`
   - Linux/macOS: `python3 -m venv .venv` then `source .venv/bin/activate`
4. Install packages: `pip install -r requirements.txt`
5. Set your Groq key as an environment variable:
   - Linux/macOS: `export GROQ_API_KEY="your-key"`
   - Windows PowerShell: `$env:GROQ_API_KEY="your-key"`
6. Start: `python app.py`
7. Open `http://127.0.0.1:5000`.

Never put the Groq key in `static/app.js`, HTML, or any public file.

## Deploy online

This is a Flask app, so use a Python web host that supports environment variables.

- Build/install command: `pip install -r requirements.txt`
- Start command: `gunicorn app:app`
- Add environment variable: `GROQ_API_KEY` = your Groq API key
- Optional environment variable: `GROQ_MODEL` = `openai/gpt-oss-20b`

Use HTTPS. Do not commit your API key to GitHub.

## Important storage and privacy notes

This first version deliberately avoids sign-up and passwords. Chats, notes, memories, and settings are stored in the browser's local storage on the device being used. They do not sync between devices and can be cleared by clearing browser data. Anyone using the same browser profile can see that browser's saved content.

The website backend does not save chats or memories. The server receives the current conversation and memories when making a Groq request. Anyone who obtains the website link can open the site and use the AI, so this is easiest for a personal, trusted-use deployment but is not access-controlled. Add authentication or a private access gate before sharing widely.

The small in-memory rate limit is only a basic safeguard; it resets when the server restarts and is not a replacement for proper hosting-level limits or access control.

## Voice support
Voice input uses the browser's Web Speech API when available. Browser support varies, and microphone access generally requires HTTPS (or localhost). If voice input is unavailable, Kunda can still use the phone keyboard's microphone. Spoken replies use the browser's speech synthesis.

## Notes
The original Android Java speech integration cannot run in a browser; this project replaces it with browser speech features.
