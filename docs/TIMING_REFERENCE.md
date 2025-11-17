# Quick Timing Reference Card

## 🎬 Current Animation Timings

### Normal Mode (Dramatic & Engaging)

| Phase | Duration | What Happens |
|-------|----------|--------------|
| **Intro** | 1.0s | Shows "Now picking: PLAYER" |
| **Spinning** | 2.5s | 25 rapid flashes @ 100ms each |
| **Slowdown** | 2.1s | 5 progressive steps: 150→250→380→550→800ms |
| **Reveal** | 1.2s | Final driver shown, pause for effect |
| **TOTAL** | ~6.8s | Per driver assignment |

### Fast Mode (Quick Results)

| Phase | Duration | What Happens |
|-------|----------|--------------|
| **Intro** | 0.4s | Quick player name flash |
| **Spinning** | 0.5s | 8 rapid flashes @ 60ms each |
| **Slowdown** | 0.3s | 2 quick steps: 120→220ms |
| **Reveal** | 0.5s | Brief pause |
| **TOTAL** | ~1.7s | Per driver assignment |

## ⏱️ Example Draft Durations

With 2 players (10 picks each = 20 total picks):
- **Normal Mode**: ~2 minutes 16 seconds
- **Fast Mode**: ~34 seconds

With 4 players (5 picks each = 20 total picks):
- **Normal Mode**: ~2 minutes 16 seconds  
- **Fast Mode**: ~34 seconds

With 10 players (2 picks each = 20 total picks):
- **Normal Mode**: ~2 minutes 16 seconds
- **Fast Mode**: ~34 seconds

## 🎯 To Adjust Timings

Open `src/hooks/usePickAnimation.ts` and edit the `ANIMATION_CONFIG` object at the top.

See **[Animation Tuning Guide](ANIMATION_TUNING_GUIDE.md)** for detailed instructions!

---

💡 **Tip**: The dev server hot-reloads changes instantly. Adjust timings, save the file, and start a new draft to test!

