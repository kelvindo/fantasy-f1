import { useState, useCallback } from 'react';
import { DraftState, Player, Assignment, AnimationSpeedMode } from '../types';
import { DRIVERS } from '../data/drivers';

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
};

export const useDraft = () => {
  const [state, setState] = useState<DraftState>(initialState);

  const setPlayers = useCallback((players: Player[]) => {
    setState(prev => ({ ...prev, players }));
  }, []);

  const startDraft = useCallback(() => {
    setState(prev => {
      if (prev.players.length === 0) return prev;

      const driversPerPlayer = Math.floor(20 / prev.players.length);
      
      // Validation: if driversPerPlayer is 0, don't start
      if (driversPerPlayer === 0) return prev;

      return {
        ...prev,
        phase: 'draft',
        driversPerPlayer,
        unassignedDriverIds: [...DRIVERS.map(d => d.id)],
        assignments: [],
        currentPlayerIndex: 0,
        currentPickIndex: 0,
        pickPhase: 'intro',
        currentSlotDriverId: undefined,
        waitingForManualContinue: false,
      };
    });
  }, []);

  const setPickPhase = useCallback((pickPhase: DraftState['pickPhase']) => {
    setState(prev => ({ ...prev, pickPhase }));
  }, []);

  const setCurrentSlotDriverId = useCallback((driverId: string | undefined) => {
    setState(prev => ({ ...prev, currentSlotDriverId: driverId }));
  }, []);

  const commitPick = useCallback((finalDriverId: string) => {
    setState(prev => {
      const currentPlayer = prev.players[prev.currentPlayerIndex];
      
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
      phase: 'setup',
    }));
  }, []);

  const newSession = useCallback(() => {
    setState(initialState);
  }, []);

  return {
    state,
    setPlayers,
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

