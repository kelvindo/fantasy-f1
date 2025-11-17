# Animation Tuning Guide

Want to adjust the draft animation speed? All the timing values are configured in one easy-to-find location!

## 📍 Where to Edit

Open: `src/hooks/usePickAnimation.ts`

Look for the `ANIMATION_CONFIG` object at the top of the file (around line 5).

## ⚙️ Configuration Options

### Normal Mode (Default Experience)

```typescript
normal: {
  introDelay: 1000,           // Initial delay before lottery starts
  spinCount: 25,              // Number of rapid driver changes
  spinInterval: 100,          // Milliseconds between each change
  slowdownDelays: [150, 250, 380, 550, 800],  // Progressive slowdown
  revealPause: 1200,          // Final pause before revealing
}
```

### Fast Mode (Quick Drafts)

```typescript
fast: {
  introDelay: 400,
  spinCount: 8,
  spinInterval: 60,
  slowdownDelays: [120, 220],
  revealPause: 500,
}
```

## 🎬 Understanding Each Phase

### 1. Intro Delay (`introDelay`)
- **What it does**: Pause after showing "Now picking: PLAYER NAME"
- **Current**: 1000ms (1 second)
- **Recommended range**: 500-2000ms
- **Effect**: Builds anticipation before the lottery starts

### 2. Initial Lottery Roll

**Spin Count (`spinCount`)**
- **What it does**: How many times drivers flash rapidly
- **Current**: 25 spins
- **Recommended range**: 15-40
- **Effect**: More spins = longer excitement phase

**Spin Interval (`spinInterval`)**
- **What it does**: Speed of the rapid flashing (milliseconds)
- **Current**: 100ms
- **Recommended range**: 50-150ms
- **Effect**: Lower = faster flashing, higher = easier to see each driver

**Total lottery duration**: `spinCount × spinInterval`  
**Current**: 25 × 100ms = 2.5 seconds

### 3. Slowdown Period (`slowdownDelays`)

- **What it does**: Array of delays as the lottery progressively slows
- **Current**: [150, 250, 380, 550, 800]ms = 5 steps
- **How it works**: Each number is one "tick" getting slower
- **Effect**: Creates dramatic tension as it approaches the final driver

**Tips for tuning:**
- More numbers = more slowdown steps = longer reveal
- Larger jumps = more noticeable slowdown
- Example dramatic slowdown: [100, 200, 400, 700, 1200]
- Example subtle slowdown: [150, 200, 250, 300, 350]

### 4. Final Reveal Pause (`revealPause`)

- **What it does**: How long the winner is shown before committing
- **Current**: 1200ms (1.2 seconds)
- **Recommended range**: 800-2000ms
- **Effect**: The "ta-da!" moment - let it breathe!

## 🎯 Preset Suggestions

### Very Dramatic (Long Build-up)
```typescript
introDelay: 1500,
spinCount: 35,
spinInterval: 120,
slowdownDelays: [180, 300, 500, 800, 1200],
revealPause: 1800,
```
**Total time**: ~8-9 seconds per pick

### Quick & Snappy (For Many Players)
```typescript
introDelay: 600,
spinCount: 15,
spinInterval: 80,
slowdownDelays: [120, 200, 320],
revealPause: 800,
```
**Total time**: ~3-4 seconds per pick

### Movie Trailer Style (Maximum Drama)
```typescript
introDelay: 2000,
spinCount: 40,
spinInterval: 100,
slowdownDelays: [200, 350, 600, 1000, 1500, 2000],
revealPause: 2500,
```
**Total time**: ~12-14 seconds per pick

## 💡 Tuning Tips

1. **Start with one phase**: Change just the intro delay first to get a feel
2. **Test with 2 players**: Quick to see your changes (20 total picks)
3. **Watch the total time**: `spinCount × spinInterval` + sum of `slowdownDelays`
4. **Consider your group size**: 
   - 2-4 players: Use dramatic timings
   - 5-10 players: Use moderate timings
   - 10+ players: Use quick timings

## 🔄 After Making Changes

1. Save the file
2. The dev server will auto-reload
3. Start a new draft to test
4. Adjust and repeat until it feels right!

## 📊 Current Default Timings

**Normal Mode Total Duration**: ~5-6 seconds per pick
- Intro: 1.0s
- Spinning: 2.5s (25 × 100ms)
- Slowing: 2.13s (sum of delays)
- Reveal: 1.2s
- **Total**: ~6.8s per pick

**Fast Mode Total Duration**: ~1.5-2 seconds per pick
- Perfect for when you just want to get to the results!

## 🎨 Making It Your Own

The beauty of this config is that you can tune it to match your group's vibe:
- Watching on a big TV? Go dramatic!
- Quick draft during pre-race? Use fast mode!
- Want maximum hype? Crank up all the delays!

Have fun tuning! 🏎️💨

