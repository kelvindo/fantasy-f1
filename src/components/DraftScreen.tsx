import { useState } from 'react';
import { DraftState, Driver } from '../types';
import { usePickAnimation } from '../hooks/usePickAnimation';
import { DriverPhoto } from './DriverPhoto';
import { DriverModal } from './DriverModal';
import { RulesModal } from './RulesModal';
import './DraftScreen.css';

interface DraftScreenProps {
  state: DraftState;
  onSetPickPhase: (phase: DraftState['pickPhase']) => void;
  onSetCurrentSlotDriverId: (driverId: string | undefined) => void;
  onCommitPick: () => void;
  onContinueToNextPick: () => void;
  onToggleAnimationSpeed: () => void;
  onToggleManualMode: () => void;
}

export const DraftScreen = ({
  state,
  onSetPickPhase,
  onSetCurrentSlotDriverId,
  onCommitPick,
  onContinueToNextPick,
  onToggleAnimationSpeed,
  onToggleManualMode,
}: DraftScreenProps) => {
  const [showDriverModal, setShowDriverModal] = useState(false);
  const [modalDriver, setModalDriver] = useState<Driver | null>(null);
  const [showRulesModal, setShowRulesModal] = useState(false);

  // Use the animation hook only when not waiting for manual continue
  // Get the pre-computed pick for the current pick index
  const precomputedPick = state.precomputedPicks[state.currentPickIndex] || '';
  
  usePickAnimation({
    pickPhase: state.waitingForManualContinue ? 'idle' : state.pickPhase,
    unassignedDriverIds: state.unassignedDriverIds,
    animationSpeedMode: state.animationSpeedMode,
    precomputedPick,
    onSetPickPhase,
    onSetCurrentSlotDriverId,
    onCommitPick,
  });

  const currentPlayer = state.players[state.currentPlayerIndex];
  const totalPicks = state.driversPerPlayer * state.players.length;
  const currentDriver = state.drivers.find(d => d.id === state.currentSlotDriverId);

  const handleInfoClick = (driver: Driver) => {
    setModalDriver(driver);
    setShowDriverModal(true);
  };

  const closeModal = () => {
    setShowDriverModal(false);
    setModalDriver(null);
  };

  // Get assignments for each player
  const getPlayerAssignments = (playerId: string): Driver[] => {
    const playerAssignments = state.assignments.filter(a => a.playerId === playerId);
    return playerAssignments
      .map(a => state.drivers.find(d => d.id === a.driverId))
      .filter(d => d !== undefined) as Driver[];
  };

  return (
    <div className="draft-screen">
      {/* Top bar */}
      <div className="draft-header">
        <div className="draft-header-left">
          <h2 className="draft-title">F1 Driver Lottery</h2>
          <button 
            onClick={() => setShowRulesModal(true)}
            className="rules-btn"
            title="View Rules & Awards"
          >
            📋 Rules & Awards
          </button>
        </div>
        <div className="pick-counter">
          Pick {state.currentPickIndex + 1} of {totalPicks}
        </div>
        <div className="draft-controls">
          <button 
            onClick={onToggleAnimationSpeed} 
            className="control-btn speed-toggle-btn"
          >
            {state.animationSpeedMode === 'normal' ? '⚡ Fast Mode' : '🐢 Normal Speed'}
          </button>
          <button 
            onClick={onToggleManualMode} 
            className={`control-btn manual-toggle-btn ${state.manualMode ? 'active' : ''}`}
          >
            {state.manualMode ? '⏸️ Manual Mode' : '▶️ Auto Mode'}
          </button>
        </div>
      </div>

      {/* Middle: Current Pick */}
      <div className="draft-main">
        <div className="current-pick-header">
          <h3 className="now-picking">Now picking:</h3>
          <h2 className="player-name-large">{currentPlayer?.name}</h2>
        </div>

        {/* Driver Slot */}
        <div className="driver-slot-container">
          {currentDriver ? (
            <div 
              className={`driver-slot ${state.pickPhase === 'spinning' || state.pickPhase === 'slowing' ? 'spinning' : ''} ${state.pickPhase === 'reveal' ? 'reveal' : ''} ${(state.pickPhase === 'reveal' || state.waitingForManualContinue) ? 'clickable' : ''}`}
              style={{ borderLeftColor: currentDriver.teamColor }}
              onClick={(state.pickPhase === 'reveal' || state.waitingForManualContinue) ? () => handleInfoClick(currentDriver) : undefined}
            >
              <DriverPhoto driver={currentDriver} size="large" />
              <div className="driver-info">
                <h3 className="driver-name">{currentDriver.name}</h3>
                <div className="driver-team" style={{ color: currentDriver.teamColor }}>
                  {currentDriver.team}
                </div>
              </div>
            </div>
          ) : (
            <div className="driver-slot empty">
              <div className="slot-placeholder">?</div>
            </div>
          )}
        </div>

        {/* Manual Continue Button */}
        {state.waitingForManualContinue && (
          <div className="manual-continue-container">
            <button 
              onClick={onContinueToNextPick}
              className="continue-btn"
            >
              Continue to Next Pick →
            </button>
          </div>
        )}
      </div>

      {/* Rules & Awards Modal */}
      {showRulesModal && (
        <RulesModal onClose={() => setShowRulesModal(false)} />
      )}

      {/* Driver Info Modal */}
      {showDriverModal && modalDriver && (
        <DriverModal driver={modalDriver} onClose={closeModal} />
      )}

      {/* Bottom: Player Strip */}
      <div className="player-strip">
        {state.players.map((player, index) => {
          const playerDrivers = getPlayerAssignments(player.id);
          const isCurrentPlayer = index === state.currentPlayerIndex;

          return (
            <div 
              key={player.id} 
              className={`player-card ${isCurrentPlayer ? 'active' : ''}`}
            >
              <div className="player-card-header">
                <div className="player-avatar">
                  {player.name.substring(0, 2).toUpperCase()}
                </div>
                <div className="player-card-name">{player.name}</div>
              </div>
              <div className="player-drivers">
                {playerDrivers.map(driver => (
                  <div 
                    key={driver.id} 
                    className="driver-tag clickable"
                    style={{ borderLeftColor: driver.teamColor }}
                    onClick={() => handleInfoClick(driver)}
                  >
                    <span className="driver-tag-name">{driver.name.split(' ').pop()}</span>
                  </div>
                ))}
                {playerDrivers.length === 0 && (
                  <div className="no-drivers">No drivers yet</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

