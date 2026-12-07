# Happy Birthday Rasgulla ❤️

A cinematic, romantic, interactive birthday surprise website made with love by **Udit** for **Rasgulla**.

## Features

- **Opening Surprise (`IntroScreen.jsx`)**: Full-screen cinematic introduction (`"Hey Rasgulla... 🍡❤️"`) with heart burst transition and music activation after interaction.
- **Birthday Celebration (`BirthdayHero.jsx`)**: Animated `"HAPPY BIRTHDAY RASGULLA! 🎂"` header, interactive poppable pink balloons, confetti, stars, and quick chapter navigation.
- **Memory Gallery (`MemoryGallery.jsx`)**: Romantic photo cards with replaceable placeholders, live real-photo upload, and a fullscreen lightbox with keyboard navigation.
- **Love Letter (`LoveLetter.jsx`)**: Animated pink wax-sealed envelope (`"Open My Heart ❤️"`) that reveals Udit's letter with a typewriter animation and live edit mode.
- **Interactive Birthday Cake (`BirthdayCake.jsx`)**: Pink tiered cake with flickering candle flames, `"Blow The Candles"` interaction, rising smoke puffs, confetti explosion, and wish reveal.
- **Our Special Memories (`MemoryTimeline.jsx`)**: Cinematic timeline where Udit can edit existing memories and add new chapters with photos.
- **Secret Surprise (`SecretMessage.jsx`)**: Hidden vault reveal (`"Unlock My Secret Message 🔐"`) with glowing heart animations.
- **Final Cinematic Surprise (`FinalSurprise.jsx`)**: Heart explosion, pink & gold canvas fireworks, floating rose petals, confetti, and Udit's forever message.
- **Background Music Player (`MusicPlayer.jsx`)**: Play/pause, volume slider, mute toggle, local `.mp3`/`.wav` file support, and a built-in romantic music-box fallback.

## Personalization

Edit [`src/config/birthdayConfig.js`](src/config/birthdayConfig.js) to customize:
- Names, dates, messages, love letter, secret message, and final message.
- **Real Photos**: Put your photos inside `public/photos/` (e.g. `public/photos/memory-1.jpg`) and set `src: '/photos/memory-1.jpg'` in `birthdayConfig.js`, or upload them directly in the browser UI.
- **Background Music**: Put your MP3/WAV file at `public/music/romantic-birthday.mp3` (or upload a file using the music player's upload icon).

## Installation & Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub & Vercel

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Happy Birthday Rasgulla surprise website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/happy-birthday-rasgulla.git
   git push -u origin main
   ```
2. **Deploy on Vercel**:
   - Visit [vercel.com](https://vercel.com) and sign in with GitHub.
   - Click **Add New → Project** and import your `happy-birthday-rasgulla` repository.
   - Framework Preset: **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
   - Click **Deploy**.
