import { useState } from 'react';
import { DraftState, Driver } from '../types';
import { usePickAnimation } from '../hooks/usePickAnimation';
import { DriverPhoto } from './DriverPhoto';
import { DriverPhotoGallery } from './DriverPhotoGallery';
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
        <div className="modal-overlay" onClick={() => setShowRulesModal(false)}>
          <div className="modal-content rules-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setShowRulesModal(false)}>
              ×
            </button>
            <div className="rules-modal-header">
              <h2 className="rules-modal-title">Rules & Awards</h2>
              <p className="rules-modal-subtitle">How the game works and how to win</p>
            </div>
            <div className="rules-modal-body">
              <div className="rules-section">
                <h3 className="rules-section-title">How It Works</h3>
                <p className="rules-text">
                  Each player is randomly assigned drivers from the 2025 F1 grid. After watching the next race, 
                  drivers can win awards based on their performance. Each driver who wins an award earns an equal 
                  share of the winning pot. The pot is split equally among all award-winning drivers.
                </p>
              </div>

              <div className="awards-section">
                <h3 className="rules-section-title">Available Awards</h3>
                
                <div className="award-item">
                  <div className="award-header">
                    <span className="award-icon">🥉</span>
                    <h4 className="award-name">P3 Finisher</h4>
                  </div>
                  <p className="award-description">
                    Awarded to the driver who finishes in <strong>3rd place</strong> in the final race classification 
                    after all penalties are assessed.
                  </p>
                  <p className="award-source">
                    Source: <a href="https://www.formula1.com/en/results/2025/races" target="_blank" rel="noopener noreferrer">Formula1.com Race Results</a> → Final Classification
                  </p>
                </div>

                <div className="award-item">
                  <div className="award-header">
                    <span className="award-icon">📉</span>
                    <h4 className="award-name">Lowest Place Classified Finisher</h4>
                  </div>
                  <p className="award-description">
                    Awarded to the driver who finishes in the <strong>lowest position</strong> among all classified finishers 
                    (excluding DSQ - Disqualified and DNF - Did Not Finish).
                  </p>
                  <p className="award-source">
                    Source: <a href="https://www.formula1.com/en/results/2025/races" target="_blank" rel="noopener noreferrer">Formula1.com Race Results</a> → Final Classification (lowest position excluding DSQ/DNF)
                  </p>
                </div>

                <div className="award-item">
                  <div className="award-header">
                    <span className="award-icon">💥</span>
                    <h4 className="award-name">First DNF</h4>
                  </div>
                  <p className="award-description">
                    Awarded to the driver who is the <strong>first to retire</strong> from the race (lowest placed DNF 
                    in the final classification).
                  </p>
                  <p className="award-source">
                    Source: <a href="https://www.formula1.com/en/results/2025/races" target="_blank" rel="noopener noreferrer">Formula1.com Race Results</a> → Final Classification (lowest placed DNF)
                  </p>
                </div>

                <div className="award-item">
                  <div className="award-header">
                    <span className="award-icon">⚡</span>
                    <h4 className="award-name">Fastest Lap</h4>
                  </div>
                  <p className="award-description">
                    Awarded to the driver who sets the <strong>fastest lap time</strong> during the race.
                  </p>
                  <p className="award-source">
                    Source: <a href="https://www.formula1.com/en/results/2025/awards/fastest-laps" target="_blank" rel="noopener noreferrer">Formula1.com DHL Fastest Lap Awards</a>
                  </p>
                </div>

                <div className="award-item">
                  <div className="award-header">
                    <span className="award-icon">⭐</span>
                    <h4 className="award-name">Driver of the Day</h4>
                  </div>
                  <p className="award-description">
                    Awarded to the driver who wins the <strong>fan vote</strong> for Driver of the Day.
                  </p>
                  <p className="award-source">
                    Source: <a href="https://www.formula1.com/en/results/2025/awards/driver-of-the-day" target="_blank" rel="noopener noreferrer">Formula1.com Driver of the Day Awards</a>
                  </p>
                </div>
              </div>

              <div className="rules-note">
                <p className="note-text">
                  <strong>Note:</strong> All awards are determined by official Formula1.com results pages. 
                  Check these pages after the race to determine award winners. In case of disputes, 
                  the official Formula1.com classification is the final authority.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Driver Info Modal */}
      {showDriverModal && modalDriver && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={closeModal}>
              ×
            </button>
            <div className="modal-header">
              <DriverPhoto driver={modalDriver} size="large" />
              <div className="modal-header-info">
                <h2 className="modal-driver-name">{modalDriver.name}</h2>
                <div className="modal-driver-team" style={{ color: modalDriver.teamColor }}>
                  {modalDriver.team}
                </div>
              </div>
            </div>

            <div className="modal-body">
              <div className="driver-stats">
                <div className="stat-item">
                  <span className="stat-label">Age</span>
                  <span className="stat-value">{modalDriver.age}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Years in F1</span>
                  <span className="stat-value">{modalDriver.yearsInF1}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Nationality</span>
                  <span className="stat-value">{modalDriver.nationality}</span>
                </div>
              </div>

              <DriverPhotoGallery driver={modalDriver} />

              <div className="driver-accolades">
                <h4 className="details-section-title">Key Achievements</h4>
                <div className="accolades-list">
                  {modalDriver.accolades.map((accolade, index) => (
                    <span key={index} className="accolade-badge" style={{ borderColor: modalDriver.teamColor }}>
                      {accolade}
                    </span>
                  ))}
                </div>
              </div>

              <div className="driver-fun-facts">
                <h4 className="details-section-title">Fun Facts</h4>
                <ul className="fun-facts-list">
                  {modalDriver.funFacts.map((fact, index) => (
                    <li key={index} className="fun-fact-item">
                      {fact}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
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

