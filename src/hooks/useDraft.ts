import { useState, useCallback } from 'react';
import { DraftState, Player, Assignment, AnimationSpeedMode } from '../types';
import { DRIVERS } from '../data/drivers';
import { createSeededRandom } from '../utils/seededRandom';

const initialState: DraftState = {
  phase: 'setup',
  players: [],
  drivers: DRIVERS,
  unassignedDriverIds: DRIVERS.map(d => d.id),
  assignments: [],
  driversPerPlayer: 0,
  currentPlayerIndex: 0,
  currentPickIndex: 0,
  pickPhase: 'idle',
  currentSlotDriverId: undefined,
  animationSpeedMode: 'normal',
  manualMode: false,
  waitingForManualContinue: false,
  seed: '',
  instantMode: false,
  precomputedPicks: [],
};

export const useDraft = () => {
  const [state, setState] = useState<DraftState>(initialState);

  const setPlayers = useCallback((players: Player[]) => {
    setState(prev => ({ ...prev, players }));
  }, []);

  const setSeed = useCallback((seed: string) => {
    setState(prev => ({ ...prev, seed }));
  }, []);

  const setInstantMode = useCallback((instantMode: boolean) => {
    setState(prev => ({ ...prev, instantMode }));
  }, []);

  const startDraft = useCallback((seed?: string, playersOverride?: Player[]) => {
    setState(prev => {
      // Use provided players or current state players
      const playersToUse = playersOverride || prev.players;
      
      if (playersToUse.length === 0) return prev;

      const driversPerPlayer = Math.floor(20 / playersToUse.length);
      
      // Validation: if driversPerPlayer is 0, don't start
      if (driversPerPlayer === 0) return prev;

      // Use provided seed or existing seed, or generate one from timestamp
      const finalSeed = seed !== undefined ? seed : (prev.seed || Date.now().toString());

      // Pre-compute all picks deterministically upfront
      // This ensures instant mode and animation mode produce identical results
      const availableDrivers = [...DRIVERS.map(d => d.id)];
      const precomputedPicks: string[] = [];
      const totalPicks = driversPerPlayer * playersToUse.length;

      // Pre-compute all driver assignments in round-robin order
      for (let pickIndex = 0; pickIndex < totalPicks; pickIndex++) {
        const pickSeed = `${finalSeed}-pick-${pickIndex}`;
        const pickRandom = createSeededRandom(pickSeed);
        
        // Pick one driver from available pool
        const selectedDriver = pickRandom.pick(availableDrivers);
        precomputedPicks.push(selectedDriver);
        
        // Remove assigned driver from available pool
        availableDrivers.splice(availableDrivers.indexOf(selectedDriver), 1);
      }

      // If instant mode, assign all drivers immediately
      if (prev.instantMode) {
        const assignments: Assignment[] = [];
        
        for (let pickIndex = 0; pickIndex < totalPicks; pickIndex++) {
          const playerIndex = pickIndex % playersToUse.length;
          const player = playersToUse[playerIndex];
          const driverId = precomputedPicks[pickIndex];
          
          assignments.push({
            playerId: player.id,
            driverId,
          });
        }

        return {
          ...prev,
          players: playersToUse,
          phase: 'summary',
          driversPerPlayer,
          unassignedDriverIds: availableDrivers,
          assignments,
          currentPlayerIndex: 0,
          currentPickIndex: totalPicks,
          pickPhase: 'idle',
          currentSlotDriverId: undefined,
          waitingForManualContinue: false,
          seed: finalSeed,
          precomputedPicks,
        };
      }

      // Normal draft mode - proceed with animations using pre-computed picks
      return {
        ...prev,
        players: playersToUse,
        phase: 'draft',
        driversPerPlayer,
        unassignedDriverIds: [...DRIVERS.map(d => d.id)],
        assignments: [],
        currentPlayerIndex: 0,
        currentPickIndex: 0,
        pickPhase: 'intro',
        currentSlotDriverId: undefined,
        waitingForManualContinue: false,
        seed: finalSeed,
        precomputedPicks,
      };
    });
  }, []);

  const setPickPhase = useCallback((pickPhase: DraftState['pickPhase']) => {
    setState(prev => ({ ...prev, pickPhase }));
  }, []);

  const setCurrentSlotDriverId = useCallback((driverId: string | undefined) => {
    setState(prev => ({ ...prev, currentSlotDriverId: driverId }));
  }, []);

  const commitPick = useCallback(() => {
    setState(prev => {
      const currentPlayer = prev.players[prev.currentPlayerIndex];
      
      // Use pre-computed pick instead of passed driver ID
      const finalDriverId = prev.precomputedPicks[prev.currentPickIndex];
      
      const newAssignment: Assignment = {
        playerId: currentPlayer.id,
        driverId: finalDriverId,
      };

      const newAssignments = [...prev.assignments, newAssignment];
      const newUnassignedDriverIds = prev.unassignedDriverIds.filter(id => id !== finalDriverId);
      const newPickIndex = prev.currentPickIndex + 1;
      const totalPicks = prev.driversPerPlayer * prev.players.length;

      // Check if draft is complete
      if (newPickIndex >= totalPicks) {
        return {
          ...prev,
          assignments: newAssignments,
          unassignedDriverIds: newUnassignedDriverIds,
          currentPickIndex: newPickIndex,
          phase: 'summary',
          pickPhase: 'idle',
          waitingForManualContinue: false,
        };
      }

      // If manual mode is enabled, pause and wait for continue button
      if (prev.manualMode) {
        return {
          ...prev,
          assignments: newAssignments,
          unassignedDriverIds: newUnassignedDriverIds,
          currentPickIndex: newPickIndex,
          pickPhase: 'idle',
          waitingForManualContinue: true,
          // Keep the current driver visible while paused
          currentSlotDriverId: finalDriverId,
        };
      }

      // Move to next pick automatically
      const newPlayerIndex = newPickIndex % prev.players.length;

      return {
        ...prev,
        assignments: newAssignments,
        unassignedDriverIds: newUnassignedDriverIds,
        currentPickIndex: newPickIndex,
        currentPlayerIndex: newPlayerIndex,
        pickPhase: 'intro',
        currentSlotDriverId: undefined,
        waitingForManualContinue: false,
      };
    });
  }, []);

  const continueToNextPick = useCallback(() => {
    setState(prev => {
      const newPlayerIndex = prev.currentPickIndex % prev.players.length;
      return {
        ...prev,
        currentPlayerIndex: newPlayerIndex,
        pickPhase: 'intro',
        currentSlotDriverId: undefined,
        waitingForManualContinue: false,
      };
    });
  }, []);

  const toggleAnimationSpeed = useCallback(() => {
    setState(prev => ({
      ...prev,
      animationSpeedMode: prev.animationSpeedMode === 'normal' ? 'fast' : 'normal',
    }));
  }, []);

  const toggleManualMode = useCallback(() => {
    setState(prev => ({
      ...prev,
      manualMode: !prev.manualMode,
      // If turning off manual mode and we're waiting, continue automatically
      waitingForManualContinue: prev.manualMode && prev.waitingForManualContinue ? false : prev.waitingForManualContinue,
      // If turning off manual mode and waiting, trigger next pick
      ...(prev.manualMode && prev.waitingForManualContinue ? {
        currentPlayerIndex: prev.currentPickIndex % prev.players.length,
        pickPhase: 'intro' as const,
        currentSlotDriverId: undefined,
      } : {}),
    }));
  }, []);

  const restartSamePlayers = useCallback(() => {
    setState(prev => ({
      ...initialState,
      players: prev.players,
      seed: '', // Reset seed for new draft
      instantMode: prev.instantMode, // Keep instant mode setting
      precomputedPicks: [], // Reset precomputed picks
      phase: 'setup',
    }));
  }, []);

  const newSession = useCallback(() => {
    setState(initialState);
  }, []);

  return {
    state,
    setPlayers,
    setSeed,
    setInstantMode,
    startDraft,
    setPickPhase,
    setCurrentSlotDriverId,
    commitPick,
    continueToNextPick,
    toggleAnimationSpeed,
    toggleManualMode,
    restartSamePlayers,
    newSession,
  };
};

