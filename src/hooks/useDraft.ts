import { useState, useCallback } from 'react';
import { DraftState, Player, Assignment } from '../types';
import { DRIVERS } from '../data/drivers';
import { createSeededRandom } from '../utils/seededRandom';

const calculateDraftResult = (seed: string, players: Player[]) => {
  const driversPerPlayer = Math.floor(20 / players.length);
  if (driversPerPlayer === 0) return null;

  const availableDrivers = [...DRIVERS.map(d => d.id)];
  const precomputedPicks: string[] = [];
  const totalPicks = driversPerPlayer * players.length;

  for (let pickIndex = 0; pickIndex < totalPicks; pickIndex++) {
    const pickSeed = `${seed}-pick-${pickIndex}`;
    const pickRandom = createSeededRandom(pickSeed);
    
    const selectedDriver = pickRandom.pick(availableDrivers);
    precomputedPicks.push(selectedDriver);
    availableDrivers.splice(availableDrivers.indexOf(selectedDriver), 1);
  }

  const assignments: Assignment[] = [];
  for (let pickIndex = 0; pickIndex < totalPicks; pickIndex++) {
    const playerIndex = pickIndex % players.length;
    const player = players[playerIndex];
    const driverId = precomputedPicks[pickIndex];
    assignments.push({ playerId: player.id, driverId });
  }

  return {
    driversPerPlayer,
    assignments,
    unassignedDriverIds: availableDrivers,
    precomputedPicks,
    totalPicks
  };
};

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
  manualMode: true,
  waitingForManualContinue: false,
  seed: '',
  instantMode: false,
  precomputedPicks: [],
};

const getInitialStateFromUrl = (): DraftState | null => {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const seed = params.get('seed');
  const playersParam = params.get('players');

  if (!seed || !playersParam) return null;

  const playerNames = playersParam.split(',').map(p => decodeURIComponent(p.trim())).filter(Boolean);
  if (playerNames.length === 0) return null;

  const players: Player[] = playerNames.map((name, index) => ({
    id: `player-${index}-shared-${Date.now()}`,
    name
  }));

  const result = calculateDraftResult(seed, players);
  if (!result) return null;

  return {
    ...initialState,
    phase: 'summary',
    players,
    seed,
    instantMode: true,
    driversPerPlayer: result.driversPerPlayer,
    assignments: result.assignments,
    unassignedDriverIds: result.unassignedDriverIds,
    precomputedPicks: result.precomputedPicks,
    currentPickIndex: result.totalPicks,
  };
};

export const useDraft = () => {
  const [state, setState] = useState<DraftState>(() => getInitialStateFromUrl() || initialState);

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

      // Use provided seed or existing seed, or generate one from timestamp
      const finalSeed = seed !== undefined ? seed : (prev.seed || Date.now().toString());
      
      const result = calculateDraftResult(finalSeed, playersToUse);
      // Validation handled in helper
      if (!result) return prev;

      const { driversPerPlayer, assignments, unassignedDriverIds, precomputedPicks, totalPicks } = result;

      // If instant mode, assign all drivers immediately
      if (prev.instantMode) {
        return {
          ...prev,
          players: playersToUse,
          phase: 'summary',
          driversPerPlayer,
          unassignedDriverIds,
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
    // Clean up URL params when restarting
    window.history.replaceState({}, '', window.location.pathname);
    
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
    // Clean up URL params when starting new
    window.history.replaceState({}, '', window.location.pathname);
    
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
