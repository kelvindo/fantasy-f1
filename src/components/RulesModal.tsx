import './DriverModal.css'; // Import base modal styles (modal-overlay, modal-content, modal-close-btn)
import './RulesModal.css';

interface RulesModalProps {
  onClose: () => void;
}

export const RulesModal = ({ onClose }: RulesModalProps) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content rules-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>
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
              Each player is randomly assigned drivers from the 2025 F1 grid. Each player will receive an equal 
              number of drivers. For an odd number of players, some drivers will be unassigned.
            </p>
            <p className="rules-text">
              After watching the next race, drivers can win awards based on their performance. Players win prize 
              money based on the number of winning drivers they have. Each award-winning driver earns an equal 
              share of the winning pot, and players receive prizes for each of their assigned drivers who win 
              an award. If an unassigned driver wins an award, the prize pool will be split among the remaining 
              other winners.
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
                in the final classification). The driver must have <strong>started the race</strong> - pre-race DNFs 
                do not count.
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
  );
};

