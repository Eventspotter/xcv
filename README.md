# Futuristic OTP Dial Website

Interactive Rotary Dial Passcode System with cyberpunk aesthetics, neon glow effects, synthetic audio feedback, and multi-page routing. Built with pure HTML5, CSS3, and modern Vanilla JavaScript for 100% compatibility with **GitHub Pages** (no build tools, no servers, zero headache).

## Features
- **Exact Visual Match**: Inspired by the viral rotary dial animation with neon coral/pink glow ring, radial tick marks, dynamic rotating wheel, and top alignment notch.
- **Passcode Authentication**: Target passcode is **`1901`**. Entering `1901` triggers a celebratory chime, glows green, and unlocks the portal to Page 2.
- **Audio Synthesizer**: Built using native Web Audio API (mechanical clicks, error buzzer, unlock chime) with no external audio files required. Includes mute/unmute toggle.
- **Interactive Input**: Supports physical keyboard input (`0`-`9`, `Backspace`, `Clear`), direct clicking on any number on the dial wheel, or drag/touch interaction.
- **Live Event Terminal**: Embedded code monitor showing real-time execution logs (`keydown`, `dial.turnTo`, `POST /verify`).
- **Multi-Page Architecture**: Each page is stored in a clean, separate `.html` file (`index.html`, `page2.html`) allowing endless modular expansion.

## 🚀 Instant Deployment to GitHub Pages
1. Push this repository to GitHub.
2. In your GitHub repository, navigate to **Settings** → **Pages**.
3. Under **Branch**, select `main` (or `master`) and directory `/ (root)`.
4. Click **Save**. Your site is instantly live!
