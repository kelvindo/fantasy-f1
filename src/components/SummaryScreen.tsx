import { useState } from 'react';
import { DraftState, Driver } from '../types';
import { DriverPhoto } from './DriverPhoto';
import { DriverPhotoGallery } from './DriverPhotoGallery';
import './SummaryScreen.css';

interface SummaryScreenProps {
  state: DraftState;
  onRestartSamePlayers: () => void;
  onNewSession: () => void;
}

export const SummaryScreen = ({
  state,
  onRestartSamePlayers,
  onNewSession,
}: SummaryScreenProps) => {
  const [showDriverModal, setShowDriverModal] = useState(false);
  const [modalDriver, setModalDriver] = useState<Driver | null>(null);
  const [showRulesModal, setShowRulesModal] = useState(false);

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

  // Get unassigned drivers
  const unassignedDrivers = state.drivers.filter(d => 
    state.unassignedDriverIds.includes(d.id)
  );

  return (
    <div className="summary-screen">
      <div className="summary-header">
        <div className="summary-header-content">
          <div>
            <h1 className="summary-title">Draft Complete!</h1>
            <p className="summary-subtitle">Here are your teams for today's race</p>
          </div>
          <button 
            onClick={() => setShowRulesModal(true)}
            className="rules-btn"
            title="View Rules & Awards"
          >
            📋 Rules & Awards
          </button>
        </div>
      </div>

      <div className="summary-content">
        {/* Player Teams */}
        <div className="teams-grid">
          {state.players.map(player => {
            const playerDrivers = getPlayerAssignments(player.id);

            return (
              <div key={player.id} className="team-card">
                <div className="team-card-header">
                  <div className="team-avatar">
                    {player.name.substring(0, 2).toUpperCase()}
                  </div>
                  <h3 className="team-player-name">{player.name}</h3>
                  <span className="driver-count">{playerDrivers.length} driver{playerDrivers.length !== 1 ? 's' : ''}</span>
                </div>
                <div className="team-drivers-list">
                  {playerDrivers.map(driver => (
                    <div 
                      key={driver.id} 
                      className="summary-driver-item clickable"
                      style={{ borderLeftColor: driver.teamColor }}
                      onClick={() => handleInfoClick(driver)}
                    >
                      <DriverPhoto driver={driver} size="small" />
                      <div className="summary-driver-info">
                        <div className="summary-driver-name">{driver.name}</div>
                        <div className="summary-driver-team" style={{ color: driver.teamColor }}>
                          {driver.team}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Unassigned Drivers */}
        {unassignedDrivers.length > 0 && (
          <div className="unassigned-section">
            <h3 className="unassigned-title">Unassigned Drivers ({unassignedDrivers.length})</h3>
            <div className="unassigned-list">
              {unassignedDrivers.map(driver => (
                <div 
                  key={driver.id} 
                  className="unassigned-driver clickable"
                  style={{ borderLeftColor: driver.teamColor }}
                  onClick={() => handleInfoClick(driver)}
                >
                  <span className="unassigned-driver-name">{driver.name}</span>
                  <span className="unassigned-driver-team" style={{ color: driver.teamColor }}>
                    {driver.team}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="summary-actions">
        <button onClick={onRestartSamePlayers} className="action-btn secondary">
          Run Again (Same Players)
        </button>
        <button onClick={onNewSession} className="action-btn primary">
          New Session
        </button>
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
    </div>
  );
};

