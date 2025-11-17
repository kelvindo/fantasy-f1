import { useState, useEffect } from 'react';
import { Player } from '../types';
import { RulesModal } from './RulesModal';
import './SetupScreen.css';

interface SetupScreenProps {
  players: Player[];
  seed: string;
  instantMode: boolean;
  onSetPlayers: (players: Player[]) => void;
  onSetSeed: (seed: string) => void;
  onSetInstantMode: (instantMode: boolean) => void;
  onStartDraft: (seed?: string, players?: Player[]) => void;
}

export const SetupScreen = ({ players, seed, instantMode, onSetPlayers, onSetSeed, onSetInstantMode, onStartDraft }: SetupScreenProps) => {
  const [playerNames, setPlayerNames] = useState<string[]>(players.length > 0 ? players.map(p => p.name) : ['']);
  const [seedInput, setSeedInput] = useState<string>(seed);
  const [error, setError] = useState<string>('');
  const [showRulesModal, setShowRulesModal] = useState(false);

  // Reset seed input when seed changes (e.g., when starting new draft)
  useEffect(() => {
    setSeedInput(seed);
  }, [seed]);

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

  const handleSeedChange = (value: string) => {
    setSeedInput(value);
    onSetSeed(value);
  };

  const generateRandomSeed = () => {
    const randomSeed = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    setSeedInput(randomSeed);
    onSetSeed(randomSeed);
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

    // Use seed input (empty string will generate a random one)
    // Pass players to startDraft to ensure deterministic seed generation
    onStartDraft(seedInput.trim() || undefined, playerObjects);
  };

  const driversPerPlayer = players.length > 0 ? Math.floor(20 / players.length) : Math.floor(20 / Math.max(playerNames.filter(n => n.trim()).length, 1));
  const unassignedCount = 20 - (driversPerPlayer * Math.max(playerNames.filter(n => n.trim()).length, 1));
  const canStart = playerNames.some(name => name.trim() !== '');

  return (
    <div className="setup-screen">
      <div className="setup-card">
        <div className="setup-header">
          <h1 className="setup-title">F1 Driver Lottery</h1>
          <button 
            onClick={() => setShowRulesModal(true)}
            className="rules-btn"
            title="View Rules & Awards"
          >
            📋 Rules & Awards
          </button>
        </div>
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

        <div className="seed-section">
          <label htmlFor="seed-input" className="seed-label">
            Random Seed (optional)
          </label>
          <p className="seed-description">
            Use the same seed with the same players to get identical assignments. Leave empty for a random seed.
          </p>
          <div className="seed-input-row">
            <input
              id="seed-input"
              type="text"
              value={seedInput}
              onChange={(e) => handleSeedChange(e.target.value)}
              placeholder="e.g., MiamiGP2025"
              className="seed-input"
            />
            <button
              onClick={generateRandomSeed}
              className="generate-seed-btn"
              type="button"
            >
              🎲 Random
            </button>
          </div>
        </div>

        <div className="instant-mode-section">
          <label className="instant-mode-label">
            <input
              type="checkbox"
              checked={instantMode}
              onChange={(e) => onSetInstantMode(e.target.checked)}
              className="instant-mode-checkbox"
            />
            <span className="instant-mode-text">
              ⚡ Instant Mode - Show all assignments immediately (skip animations)
            </span>
          </label>
        </div>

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

      {/* Rules & Awards Modal */}
      {showRulesModal && (
        <RulesModal onClose={() => setShowRulesModal(false)} />
      )}
    </div>
  );
};

