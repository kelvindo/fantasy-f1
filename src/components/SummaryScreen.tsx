import { useState } from 'react';
import { DraftState, Driver } from '../types';
import { DriverPhoto } from './DriverPhoto';
import { DriverModal } from './DriverModal';
import { RulesModal } from './RulesModal';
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
  const [showCopyFeedback, setShowCopyFeedback] = useState(false);

  const handleInfoClick = (driver: Driver) => {
    setModalDriver(driver);
    setShowDriverModal(true);
  };

  const closeModal = () => {
    setShowDriverModal(false);
    setModalDriver(null);
  };

  const handleShare = () => {
    const playerNames = state.players.map(p => encodeURIComponent(p.name)).join(',');
    // Construct URL manually to avoid issues with hash router if used, though we use history API
    const url = `${window.location.origin}${window.location.pathname}?seed=${encodeURIComponent(state.seed)}&players=${playerNames}`;
    navigator.clipboard.writeText(url).then(() => {
      setShowCopyFeedback(true);
      setTimeout(() => setShowCopyFeedback(false), 2000);
    });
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
        <button onClick={handleShare} className="action-btn secondary" title="Copy link to clipboard">
          {showCopyFeedback ? '✅ Link Copied!' : '🔗 Share Results'}
        </button>
        <button onClick={onRestartSamePlayers} className="action-btn secondary">
          Run Again (Same Players)
        </button>
        <button onClick={onNewSession} className="action-btn primary">
          New Session
        </button>
      </div>

      {/* Rules & Awards Modal */}
      {showRulesModal && (
        <RulesModal onClose={() => setShowRulesModal(false)} />
      )}

      {/* Driver Info Modal */}
      {showDriverModal && modalDriver && (
        <DriverModal driver={modalDriver} onClose={closeModal} />
      )}
    </div>
  );
};

