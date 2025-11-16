import { useState } from 'react';
import { Player } from '../types';
import './SetupScreen.css';

interface SetupScreenProps {
  players: Player[];
  onSetPlayers: (players: Player[]) => void;
  onStartDraft: () => void;
}

export const SetupScreen = ({ players, onSetPlayers, onStartDraft }: SetupScreenProps) => {
  const [playerNames, setPlayerNames] = useState<string[]>(players.length > 0 ? players.map(p => p.name) : ['']);
  const [error, setError] = useState<string>('');

  const handleNameChange = (index: number, value: string) => {
    const newNames = [...playerNames];
    newNames[index] = value;
    setPlayerNames(newNames);
    setError('');
  };

  const addPlayer = () => {
    setPlayerNames([...playerNames, '']);
  };

  const removePlayer = (index: number) => {
    if (playerNames.length > 1) {
      const newNames = playerNames.filter((_, i) => i !== index);
      setPlayerNames(newNames);
    }
  };

  const handleStartDraft = () => {
    // Filter out empty names and auto-generate names if needed
    const validNames = playerNames
      .map((name, index) => name.trim() || `Player ${index + 1}`)
      .filter((name, index, self) => self.indexOf(name) === index); // Remove duplicates

    if (validNames.length === 0) {
      setError('Please add at least one player.');
      return;
    }

    if (validNames.length > 20) {
      setError('Too many players. Maximum is 20.');
      return;
    }

    const driversPerPlayer = Math.floor(20 / validNames.length);
    if (driversPerPlayer === 0) {
      setError('Too many players. Each player must get at least 1 driver.');
      return;
    }

    // Create player objects
    const playerObjects: Player[] = validNames.map((name, index) => ({
      id: `player-${index}-${Date.now()}`,
      name,
    }));

    onSetPlayers(playerObjects);
    onStartDraft();
  };

  const driversPerPlayer = players.length > 0 ? Math.floor(20 / players.length) : Math.floor(20 / Math.max(playerNames.filter(n => n.trim()).length, 1));
  const unassignedCount = 20 - (driversPerPlayer * Math.max(playerNames.filter(n => n.trim()).length, 1));
  const canStart = playerNames.some(name => name.trim() !== '');

  return (
    <div className="setup-screen">
      <div className="setup-card">
        <h1 className="setup-title">F1 Driver Lottery</h1>
        <p className="setup-description">
          Enter player names below. Each player will be randomly assigned drivers for today's race.
        </p>

        <div className="player-inputs">
          {playerNames.map((name, index) => (
            <div key={index} className="player-input-row">
              <input
                type="text"
                value={name}
                onChange={(e) => handleNameChange(index, e.target.value)}
                placeholder={`Player ${index + 1}`}
                className="player-input"
              />
              {playerNames.length > 1 && (
                <button
                  onClick={() => removePlayer(index)}
                  className="remove-player-btn"
                  aria-label="Remove player"
                >
                  ×
                </button>
              )}
            </div>
          ))}
        </div>

        <button onClick={addPlayer} className="add-player-btn">
          + Add Player
        </button>

        <div className="setup-info">
          <p className="info-text">
            20 drivers, {playerNames.filter(n => n.trim()).length || 1} player{playerNames.filter(n => n.trim()).length !== 1 ? 's' : ''} → {driversPerPlayer} driver{driversPerPlayer !== 1 ? 's' : ''} each
            {unassignedCount > 0 && `, ${unassignedCount} unassigned`}
          </p>
        </div>

        {error && <div className="error-message">{error}</div>}

        <button
          onClick={handleStartDraft}
          className="start-draft-btn"
          disabled={!canStart}
        >
          Start Draft
        </button>
      </div>
    </div>
  );
};

