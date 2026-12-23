# Romantic Interactive Proposal Website ❤️

A romantic, interactive proposal story website built with React, Vite, Framer Motion, and CSS.

## 🚀 Features

- **7-Scene Interactive Flow**: Intro, Anticipation, Proposal Question, YES Celebration with Confetti, Memories Photo Gallery, Love Letter, and Final Reveal.
- **Playful Runaway NO Button**: Dodges cursor/touches with cute response prompts while keeping the app fun & usable.
- **Background Music Support**: Floating audio controller with equalizer animation and browser-safe interaction triggers.
- **Separate Config**: All personal content (names, messages, photos, captions, song URL) stored cleanly in `src/config/proposalConfig.js`.
- **GitHub Pages Ready**: Configured with `base: './'` for instant deployment.

## 🛠️ How to Customize

Open `src/config/proposalConfig.js` to change:
1. `recipientName` & `senderName`
2. `scene1` through `scene7` text & buttons
3. `memories` photos & captions
4. `music.src` audio file path
5. `theme` color accents

## 📦 How to Deploy to GitHub Pages

1. Commit and push code to your GitHub repository.
2. Build the project:
   ```bash
   npm run build
   ```
3. Push the `dist` folder to your `gh-pages` branch, or configure GitHub Actions / GitHub Pages settings to serve from the `dist` folder or main branch.
