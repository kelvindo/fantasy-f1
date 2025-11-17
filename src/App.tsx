import { useDraft } from './hooks/useDraft';
import { SetupScreen } from './components/SetupScreen';
import { DraftScreen } from './components/DraftScreen';
import { SummaryScreen } from './components/SummaryScreen';
import './App.css';

function App() {
  const {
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
  } = useDraft();

  return (
    <div className="app">
      {state.phase === 'setup' && (
        <SetupScreen
          players={state.players}
          seed={state.seed}
          instantMode={state.instantMode}
          onSetPlayers={setPlayers}
          onSetSeed={setSeed}
          onSetInstantMode={setInstantMode}
          onStartDraft={startDraft}
        />
      )}

      {state.phase === 'draft' && (
        <DraftScreen
          state={state}
          onSetPickPhase={setPickPhase}
          onSetCurrentSlotDriverId={setCurrentSlotDriverId}
          onCommitPick={commitPick}
          onContinueToNextPick={continueToNextPick}
          onToggleAnimationSpeed={toggleAnimationSpeed}
          onToggleManualMode={toggleManualMode}
        />
      )}

      {state.phase === 'summary' && (
        <SummaryScreen
          state={state}
          onRestartSamePlayers={restartSamePlayers}
          onNewSession={newSession}
        />
      )}
    </div>
  );
}

export default App;

