import { useEffect, useRef, useMemo } from 'react';
import { PickPhase, AnimationSpeedMode } from '../types';
import { createSeededRandom } from '../utils/seededRandom';

// ⚙️ ANIMATION TIMING CONFIG - Tune these values to adjust the draft experience!
const ANIMATION_CONFIG = {
  normal: {
    // Initial intro delay before starting the lottery roll
    introDelay: 1000,           // 1 second
    
    // Initial lottery roll - fast spinning through drivers
    spinCount: 25,              // Number of rapid driver changes
    spinInterval: 100,          // Milliseconds between each change
    
    // Slowdown period - progressive delays as it slows down
    slowdownDelays: [150, 250, 380, 550, 800],  // Each step gets slower
    
    // Final pause before committing the revealed driver
    revealPause: 1200,          // 1.2 seconds to savor the moment
  },
  fast: {
    introDelay: 400,
    spinCount: 8,
    spinInterval: 60,
    slowdownDelays: [120, 220],
    revealPause: 500,
  }
};

interface UsePickAnimationProps {
  pickPhase: PickPhase;
  unassignedDriverIds: string[];
  animationSpeedMode: AnimationSpeedMode;
  seed: string;
  currentPickIndex: number;
  onSetPickPhase: (phase: PickPhase) => void;
  onSetCurrentSlotDriverId: (driverId: string | undefined) => void;
  onCommitPick: (finalDriverId: string) => void;
}

export const usePickAnimation = ({
  pickPhase,
  unassignedDriverIds,
  animationSpeedMode,
  seed,
  currentPickIndex,
  onSetPickPhase,
  onSetCurrentSlotDriverId,
  onCommitPick,
}: UsePickAnimationProps) => {
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const spinCountRef = useRef(0);
  const slowStepRef = useRef(0);
  const finalDriverRef = useRef<string | null>(null);

  // Create a seeded random generator for this specific pick
  // Combine seed with pick index to ensure each pick uses a different sequence
  const seededRandom = useMemo(() => {
    const pickSeed = `${seed}-pick-${currentPickIndex}`;
    return createSeededRandom(pickSeed);
  }, [seed, currentPickIndex]);

  // Get random driver from unassigned pool using seeded random
  const getRandomDriver = () => {
    if (unassignedDriverIds.length === 0) return null;
    return seededRandom.pick(unassignedDriverIds);
  };

  // Cleanup function
  const cleanup = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  useEffect(() => {
    cleanup();

    // Get the current config based on speed mode
    const config = ANIMATION_CONFIG[animationSpeedMode];

    // INTRO PHASE: Show "Now picking: PLAYER"
    if (pickPhase === 'intro') {
      timeoutRef.current = setTimeout(() => {
        onSetPickPhase('spinning');
      }, config.introDelay);
    }

    // SPINNING PHASE: Rapid cycling through drivers
    else if (pickPhase === 'spinning') {
      spinCountRef.current = 0;

      intervalRef.current = setInterval(() => {
        const randomDriver = getRandomDriver();
        if (randomDriver) {
          onSetCurrentSlotDriverId(randomDriver);
        }

        spinCountRef.current += 1;

        if (spinCountRef.current >= config.spinCount) {
          cleanup();
          // Pick the final driver
          finalDriverRef.current = getRandomDriver();
          if (finalDriverRef.current) {
            onSetCurrentSlotDriverId(finalDriverRef.current);
          }
          onSetPickPhase('slowing');
        }
      }, config.spinInterval);
    }

    // SLOWING PHASE: Gradually slow down with increasing delays
    else if (pickPhase === 'slowing') {
      slowStepRef.current = 0;

      const runSlowStep = () => {
        if (slowStepRef.current < config.slowdownDelays.length) {
          // Show a random driver (or keep cycling toward final)
          const randomDriver = getRandomDriver();
          if (randomDriver) {
            onSetCurrentSlotDriverId(randomDriver);
          }

          timeoutRef.current = setTimeout(() => {
            slowStepRef.current += 1;
            runSlowStep();
          }, config.slowdownDelays[slowStepRef.current]);
        } else {
          // Done slowing, move to reveal
          if (finalDriverRef.current) {
            onSetCurrentSlotDriverId(finalDriverRef.current);
          }
          onSetPickPhase('reveal');
        }
      };

      runSlowStep();
    }

    // REVEAL PHASE: Show final driver, then commit
    else if (pickPhase === 'reveal') {
      timeoutRef.current = setTimeout(() => {
        if (finalDriverRef.current) {
          onCommitPick(finalDriverRef.current);
          finalDriverRef.current = null;
        }
      }, config.revealPause);
    }

    return cleanup;
  }, [
    pickPhase,
    unassignedDriverIds,
    animationSpeedMode,
    onSetPickPhase,
    onSetCurrentSlotDriverId,
    onCommitPick,
  ]);
};

