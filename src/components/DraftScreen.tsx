import { useEffect } from 'react';
import { DraftState, Driver, Assignment } from '../types';
import { usePickAnimation } from '../hooks/usePickAnimation';
import { getDriverInitials } from '../data/drivers';
import './DraftScreen.css';

interface DraftScreenProps {
  state: DraftState;
  onSetPickPhase: (phase: DraftState['pickPhase']) => void;
  onSetCurrentSlotDriverId: (driverId: string | undefined) => void;
  onCommitPick: (finalDriverId: string) => void;
  onToggleAnimationSpeed: () => void;
}

export const DraftScreen = ({
  state,
  onSetPickPhase,
  onSetCurrentSlotDriverId,
  onCommitPick,
  onToggleAnimationSpeed,
}: DraftScreenProps) => {
  // Use the animation hook
  usePickAnimation({
    pickPhase: state.pickPhase,
    unassignedDriverIds: state.unassignedDriverIds,
    animationSpeedMode: state.animationSpeedMode,
    onSetPickPhase,
    onSetCurrentSlotDriverId,
    onCommitPick,
  });

  const currentPlayer = state.players[state.currentPlayerIndex];
  const totalPicks = state.driversPerPlayer * state.players.length;
  const currentDriver = state.drivers.find(d => d.id === state.currentSlotDriverId);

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
        <h2 className="draft-title">F1 Driver Lottery</h2>
        <div className="pick-counter">
          Pick {state.currentPickIndex + 1} of {totalPicks}
        </div>
        <button 
          onClick={onToggleAnimationSpeed} 
          className="speed-toggle-btn"
        >
          {state.animationSpeedMode === 'normal' ? '⚡ Fast Mode' : '🐢 Normal Speed'}
        </button>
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
              className={`driver-slot ${state.pickPhase === 'spinning' || state.pickPhase === 'slowing' ? 'spinning' : ''} ${state.pickPhase === 'reveal' ? 'reveal' : ''}`}
              style={{ borderLeftColor: currentDriver.teamColor }}
            >
              <div className="driver-photo-container">
                <img 
                  src={currentDriver.photoUrl} 
                  alt={currentDriver.name}
                  className="driver-photo"
                  onError={(e) => {
                    // Fallback to initials if image fails to load
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const parent = target.parentElement;
                    if (parent && !parent.querySelector('.driver-initials')) {
                      const initialsDiv = document.createElement('div');
                      initialsDiv.className = 'driver-initials';
                      initialsDiv.textContent = getDriverInitials(currentDriver.name);
                      initialsDiv.style.backgroundColor = currentDriver.teamColor;
                      parent.appendChild(initialsDiv);
                    }
                  }}
                />
              </div>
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
      </div>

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
                    className="driver-tag"
                    style={{ borderLeftColor: driver.teamColor }}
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

