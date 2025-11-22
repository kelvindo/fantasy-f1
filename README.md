# F1 Driver Lottery

A small, local "F1 Driver Lottery" web app used on race day to randomly assign F1 drivers to players in a casual betting pool.

## Features

- 🎰 Random driver assignment with dramatic draft-style animation
- 👥 Support for 1-20 players
- 🏎️ All 20 F1 drivers from the 2025 grid
- ⚡ Fast mode & Instant mode for quick assignments
- 🎲 Seeded randomness for reproducible drafts (share the seed!)
- 📸 Driver photo gallery with multiple angles
- 📋 Built-in rules and awards reference
- 🎨 Minimalist UI with F1 team colors as accents
- 📱 Responsive design (works on laptop, tablet, or TV)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone or navigate to the repository:
```bash
cd fantasy-f1
```

2. Install dependencies:
```bash
npm install
```

3. **(Optional)** Download driver photos for better performance:
```bash
node scripts/download-driver-photos.js
```
This downloads all 20 F1 driver photos to `public/images/drivers/`. If you skip this step, the app will show driver initials instead of photos (which still works perfectly fine!).

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready to be deployed or served locally.

### Deployment to GitHub Pages

This project is configured for automatic deployment to GitHub Pages.

1. Update `vite.config.ts` base path to match your repository name (if it's not `fantasy-f1`).
2. Push your code to GitHub.
3. In your GitHub repository, go to **Settings > Pages**.
4. Under **Source**, select **GitHub Actions**.
5. The deployment will happen automatically on every push to `main`.

## How to Use

### Setup Phase
1. Enter player names (or leave blank for auto-generated names like "Player 1")
2. **Optional**: Enter a custom seed (e.g., "Bahrain2025") to get the same results every time
3. **Optional**: Toggle "Instant Mode" to skip all animations and see results immediately
4. Click "Start Draft" to begin

### Draft Phase
1. Players are shown one at a time
2. Driver cards rapidly cycle through the available drivers
3. The animation slows down and reveals the assigned driver
4. **Manual Mode**: By default, the draft pauses after each pick so you can discuss. Click "Continue" to proceed.
5. **Fast Mode**: Toggle the rabbit icon 🐰 to speed up animations.
6. Click on any driver card to view more photos.

### Summary Phase
1. View all player teams with their assigned drivers
2. See any unassigned drivers (if players don't divide evenly into 20)
3. Click "Run Again (Same Players)" to keep the same players and re-assign
4. Click "New Session" to start completely fresh

## Customizing Animation Speed

Want to adjust how fast or slow the draft animation runs? Check out the **[Animation Tuning Guide](docs/ANIMATION_TUNING_GUIDE.md)** for detailed instructions!

**Quick summary**: Edit `src/hooks/usePickAnimation.ts` and adjust the `ANIMATION_CONFIG` values:
- `introDelay`: Pause before lottery starts
- `spinCount` & `spinInterval`: Initial rapid lottery roll
- `slowdownDelays`: Progressive slowdown steps
- `revealPause`: Final dramatic pause

Current normal mode timing: ~6-7 seconds per pick (nice and dramatic!)

## Edge Cases Handled

- **Too many players (>20)**: Error message shown, draft won't start
- **Empty player names**: Auto-generates names like "Player 1", "Player 2"
- **Single player**: Works fine - they get all 20 drivers
- **Unassigned drivers**: Clearly displayed in the summary screen
- **Fast mode**: Available throughout the draft for quick assignments

## Technology Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **CSS3** - Styling with animations

## Project Structure

```
src/
├── components/          # React components
│   ├── SetupScreen.tsx
│   ├── DraftScreen.tsx
│   ├── SummaryScreen.tsx
│   └── *.css
├── hooks/              # Custom React hooks
│   ├── useDraft.ts     # Main state management
│   └── usePickAnimation.ts  # Animation logic
├── data/               # Static data
│   └── drivers.ts      # F1 2025 driver data
├── types/              # TypeScript types
│   └── index.ts
├── styles/             # Global styles
│   └── index.css
├── App.tsx             # Main app component
└── main.tsx           # Entry point
```

## F1 2025 Teams & Colors

- McLaren: #FF8000 (papaya orange)
- Mercedes: #27F4D2 (teal)
- Red Bull: #3671C6 (blue)
- Ferrari: #E8002D (red)
- Williams: #64C4FF (light blue)
- Racing Bulls: #6692FF (blue)
- Aston Martin: #229971 (green)
- Haas: #B6BABD (grey)
- Kick Sauber: #52E252 (green)
- Alpine: #FF87BC (pink)

## Documentation

Additional documentation is available in the [`docs/`](docs/) folder:
- **[Project Summary](docs/PROJECT_SUMMARY.md)** - Complete implementation overview
- **[Animation Tuning Guide](docs/ANIMATION_TUNING_GUIDE.md)** - Customize animation speeds
- **[Timing Reference](docs/TIMING_REFERENCE.md)** - Quick reference for current timings

## License

This is a personal project for casual use with friends.

