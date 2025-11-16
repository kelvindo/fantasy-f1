import { useDraft } from './hooks/useDraft';
import { SetupScreen } from './components/SetupScreen';
import { DraftScreen } from './components/DraftScreen';
import { SummaryScreen } from './components/SummaryScreen';
import './App.css';

function App() {
  const {
    state,
    setPlayers,
    startDraft,
    setPickPhase,
    setCurrentSlotDriverId,
    commitPick,
    toggleAnimationSpeed,
    restartSamePlayers,
    newSession,
  } = useDraft();

  return (
    <div className="app">
      {state.phase === 'setup' && (
        <SetupScreen
          players={state.players}
          onSetPlayers={setPlayers}
          onStartDraft={startDraft}
        />
      )}

      {state.phase === 'draft' && (
        <DraftScreen
          state={state}
          onSetPickPhase={setPickPhase}
          onSetCurrentSlotDriverId={setCurrentSlotDriverId}
          onCommitPick={commitPick}
          onToggleAnimationSpeed={toggleAnimationSpeed}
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

