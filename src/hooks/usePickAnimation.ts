import { useEffect, useRef } from 'react';
import { DraftState, PickPhase, AnimationSpeedMode } from '../types';

interface UsePickAnimationProps {
  pickPhase: PickPhase;
  unassignedDriverIds: string[];
  animationSpeedMode: AnimationSpeedMode;
  onSetPickPhase: (phase: PickPhase) => void;
  onSetCurrentSlotDriverId: (driverId: string | undefined) => void;
  onCommitPick: (finalDriverId: string) => void;
}

export const usePickAnimation = ({
  pickPhase,
  unassignedDriverIds,
  animationSpeedMode,
  onSetPickPhase,
  onSetCurrentSlotDriverId,
  onCommitPick,
}: UsePickAnimationProps) => {
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const spinCountRef = useRef(0);
  const slowStepRef = useRef(0);
  const finalDriverRef = useRef<string | null>(null);

  // Get random driver from unassigned pool
  const getRandomDriver = () => {
    if (unassignedDriverIds.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * unassignedDriverIds.length);
    return unassignedDriverIds[randomIndex];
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

    // INTRO PHASE: Show "Now picking: PLAYER"
    if (pickPhase === 'intro') {
      const delay = animationSpeedMode === 'fast' ? 300 : 600;
      timeoutRef.current = setTimeout(() => {
        onSetPickPhase('spinning');
      }, delay);
    }

    // SPINNING PHASE: Rapid cycling through drivers
    else if (pickPhase === 'spinning') {
      spinCountRef.current = 0;
      const maxSpins = animationSpeedMode === 'fast' ? 5 : 14;
      const spinInterval = animationSpeedMode === 'fast' ? 50 : 70;

      intervalRef.current = setInterval(() => {
        const randomDriver = getRandomDriver();
        if (randomDriver) {
          onSetCurrentSlotDriverId(randomDriver);
        }

        spinCountRef.current += 1;

        if (spinCountRef.current >= maxSpins) {
          cleanup();
          // Pick the final driver
          finalDriverRef.current = getRandomDriver();
          if (finalDriverRef.current) {
            onSetCurrentSlotDriverId(finalDriverRef.current);
          }
          onSetPickPhase('slowing');
        }
      }, spinInterval);
    }

    // SLOWING PHASE: Gradually slow down with increasing delays
    else if (pickPhase === 'slowing') {
      slowStepRef.current = 0;
      const delays = animationSpeedMode === 'fast' 
        ? [100, 200] 
        : [120, 180, 250, 350];

      const runSlowStep = () => {
        if (slowStepRef.current < delays.length) {
          // Show a random driver (or keep cycling toward final)
          const randomDriver = getRandomDriver();
          if (randomDriver) {
            onSetCurrentSlotDriverId(randomDriver);
          }

          timeoutRef.current = setTimeout(() => {
            slowStepRef.current += 1;
            runSlowStep();
          }, delays[slowStepRef.current]);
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
      const delay = animationSpeedMode === 'fast' ? 400 : 700;
      timeoutRef.current = setTimeout(() => {
        if (finalDriverRef.current) {
          onCommitPick(finalDriverRef.current);
          finalDriverRef.current = null;
        }
      }, delay);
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

