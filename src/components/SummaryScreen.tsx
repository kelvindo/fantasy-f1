import { DraftState, Driver } from '../types';
import { getDriverInitials } from '../data/drivers';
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
        <h1 className="summary-title">Draft Complete!</h1>
        <p className="summary-subtitle">Here are your teams for today's race</p>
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
                      className="summary-driver-item"
                      style={{ borderLeftColor: driver.teamColor }}
                    >
                      <div className="summary-driver-photo-container">
                        <img 
                          src={driver.photoUrl} 
                          alt={driver.name}
                          className="summary-driver-photo"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = 'none';
                            const parent = target.parentElement;
                            if (parent && !parent.querySelector('.summary-driver-initials')) {
                              const initialsDiv = document.createElement('div');
                              initialsDiv.className = 'summary-driver-initials';
                              initialsDiv.textContent = getDriverInitials(driver.name);
                              initialsDiv.style.backgroundColor = driver.teamColor;
                              parent.appendChild(initialsDiv);
                            }
                          }}
                        />
                      </div>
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
                  className="unassigned-driver"
                  style={{ borderLeftColor: driver.teamColor }}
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
    </div>
  );
};

