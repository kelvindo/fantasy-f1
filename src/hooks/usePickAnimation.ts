import { useEffect, useRef, useMemo } from 'react';
import { PickPhase, AnimationSpeedMode } from '../types';
import { createSeededRandom } from '../utils/seededRandom'; // Used only for visual animation randomness
import { lotterySounds } from '../utils/lotterySounds';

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
  precomputedPick: string; // The pre-computed driver ID for this pick
  onSetPickPhase: (phase: PickPhase) => void;
  onSetCurrentSlotDriverId: (driverId: string | undefined) => void;
  onCommitPick: () => void;
}

export const usePickAnimation = ({
  pickPhase,
  unassignedDriverIds,
  animationSpeedMode,
  precomputedPick,
  onSetPickPhase,
  onSetCurrentSlotDriverId,
  onCommitPick,
}: UsePickAnimationProps) => {
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const spinCountRef = useRef(0);
  const slowStepRef = useRef(0);

  // Create a seeded random generator for visual animation only
  // This is purely for visual effect - the final pick is pre-computed
  const visualRandom = useMemo(() => {
    // Use a different seed for visual randomness so it doesn't affect the pre-computed pick
    return createSeededRandom(`visual-${Date.now()}-${Math.random()}`);
  }, [pickPhase]); // Reset on each new pick phase

  // Get random driver from unassigned pool for visual animation only
  const getRandomDriver = () => {
    if (unassignedDriverIds.length === 0) return null;
    return visualRandom.pick(unassignedDriverIds);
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
    lotterySounds.stopSpinningSound(); // Stop any playing sounds
  };

  useEffect(() => {
    cleanup();
    lotterySounds.init(); // Initialize audio context

    // Get the current config based on speed mode
    const config = ANIMATION_CONFIG[animationSpeedMode];

    // INTRO PHASE: Show "Now picking: PLAYER"
    if (pickPhase === 'intro') {
      lotterySounds.playIntroSound().catch(() => {}); // Play intro sound (fire and forget)
      timeoutRef.current = setTimeout(() => {
        onSetPickPhase('spinning');
      }, config.introDelay);
    }

    // SPINNING PHASE: Rapid cycling through drivers
    else if (pickPhase === 'spinning') {
      spinCountRef.current = 0;
      lotterySounds.startSpinningSound(); // Start continuous spinning sound

      intervalRef.current = setInterval(() => {
        const randomDriver = getRandomDriver();
        if (randomDriver) {
          onSetCurrentSlotDriverId(randomDriver);
        }

        spinCountRef.current += 1;

        if (spinCountRef.current >= config.spinCount) {
          cleanup();
          lotterySounds.stopSpinningSound(); // Stop spinning sound
          // Use the pre-computed pick for the final reveal
          onSetCurrentSlotDriverId(precomputedPick);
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

          // Play slowdown tick with increasing drama
          lotterySounds.playSlowdownTick(
            slowStepRef.current,
            config.slowdownDelays.length
          ).catch(() => {}); // Fire and forget

          timeoutRef.current = setTimeout(() => {
            slowStepRef.current += 1;
            runSlowStep();
          }, config.slowdownDelays[slowStepRef.current]);
        } else {
          // Done slowing, move to reveal
          // Ensure pre-computed pick is shown
          onSetCurrentSlotDriverId(precomputedPick);
          onSetPickPhase('reveal');
        }
      };

      runSlowStep();
    }

    // REVEAL PHASE: Show final driver, then commit
    else if (pickPhase === 'reveal') {
      lotterySounds.playRevealJingle().catch(() => {}); // Play fun selection jingle! (fire and forget)
      timeoutRef.current = setTimeout(() => {
        // Commit the pre-computed pick
        onCommitPick();
      }, config.revealPause);
    }

    return () => {
      cleanup();
      lotterySounds.stopSpinningSound(); // Cleanup sounds on unmount
    };
  }, [
    pickPhase,
    unassignedDriverIds,
    animationSpeedMode,
    precomputedPick,
    onSetPickPhase,
    onSetCurrentSlotDriverId,
    onCommitPick,
  ]);
};

