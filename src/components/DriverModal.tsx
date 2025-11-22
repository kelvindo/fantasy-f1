import { Driver } from '../types';
import { DriverPhoto } from './DriverPhoto';
import { DriverPhotoGallery } from './DriverPhotoGallery';
import './DriverModal.css';

interface DriverModalProps {
  driver: Driver;
  onClose: () => void;
}

// Helper function to calculate age from date of birth
const calculateAge = (dateOfBirth: string | undefined): number | null => {
  if (!dateOfBirth) return null;
  const birthDate = new Date(dateOfBirth);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
};

// Helper function to calculate years in F1 from debut year
const calculateYearsInF1 = (debutYear: number | undefined): number | null => {
  if (!debutYear) return null;
  const currentYear = new Date().getFullYear();
  return currentYear - debutYear + 1; // +1 because they're in their current year
};

export const DriverModal = ({ driver, onClose }: DriverModalProps) => {
  const age = calculateAge(driver.dateOfBirth);
  const yearsInF1 = calculateYearsInF1(driver.debutYear);
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>
          ×
        </button>
        <div className="modal-header">
          <DriverPhoto driver={driver} size="large" />
          <div className="modal-header-info">
            <h2 className="modal-driver-name">{driver.name}</h2>
            <div className="modal-driver-team" style={{ color: driver.teamColor }}>
              {driver.team}
            </div>
          </div>
        </div>

        <div className="modal-body">
          <div className="driver-stats">
            {age !== null && (
              <div className="stat-item">
                <span className="stat-label">Age</span>
                <span className="stat-value">{age}</span>
              </div>
            )}
            {yearsInF1 !== null && (
              <div className="stat-item">
                <span className="stat-label">Years in F1</span>
                <span className="stat-value">{yearsInF1}</span>
              </div>
            )}
            <div className="stat-item">
              <span className="stat-label">Nationality</span>
              <span className="stat-value">{driver.nationality}</span>
            </div>
          </div>

          <DriverPhotoGallery driver={driver} />

          {driver.partner && (
            <div className="driver-partner">
              <div className="partner-header">
                <span className="partner-label">Partner</span>
                {driver.partner.status === 'speculated' && (
                  <span className="partner-status-badge speculated">Speculated</span>
                )}
                {driver.partner.status === 'confirmed' && (
                  <span className="partner-status-badge confirmed">Confirmed</span>
                )}
                {driver.partner.status === 'believed_single' && (
                  <span className="partner-status-badge speculated">Believed Single</span>
                )}
                {driver.partner.status === 'ended' && (
                  <span className="partner-status-badge speculated">Ended</span>
                )}
                {driver.partner.status === 'unconfirmed' && (
                  <span className="partner-status-badge speculated">Unconfirmed</span>
                )}
              </div>
              {driver.partner.name && (
                <div className="partner-name">{driver.partner.name}</div>
              )}
              {driver.partner.rumoredPartners && driver.partner.rumoredPartners.length > 0 && (
                <div className="partner-rumored">
                  <span className="partner-detail-label">Rumored Partners:</span>
                  <div className="rumored-partners-list">
                    {driver.partner.rumoredPartners.map((name, index) => (
                      <span key={index} className="rumored-partner-name">{name}</span>
                    ))}
                  </div>
                </div>
              )}
              <div className="partner-details">
                {driver.partner.nationality && (
                  <div className="partner-detail-item">
                    <span className="partner-detail-label">Nationality:</span>
                    <span className="partner-detail-value">{driver.partner.nationality}</span>
                  </div>
                )}
                {driver.partner.occupation && (
                  <div className="partner-detail-item">
                    <span className="partner-detail-label">Occupation:</span>
                    <span className="partner-detail-value">{driver.partner.occupation}</span>
                  </div>
                )}
                {driver.partner.age && (
                  <div className="partner-detail-item">
                    <span className="partner-detail-label">Age:</span>
                    <span className="partner-detail-value">{driver.partner.age}</span>
                  </div>
                )}
                {driver.partner.relationshipLength && (
                  <div className="partner-detail-item">
                    <span className="partner-detail-label">Relationship:</span>
                    <span className="partner-detail-value">{driver.partner.relationshipLength}</span>
                  </div>
                )}
              </div>
              {driver.partner.notes && (
                <div className="partner-notes">
                  <span className="partner-notes-text">{driver.partner.notes}</span>
                </div>
              )}
            </div>
          )}

          {driver.redditPerception && (
            <div className="driver-reddit-perception">
              <h4 className="details-section-title">Reddit Perception</h4>
              <div className="reddit-perception-text">
                {driver.redditPerception}
              </div>
            </div>
          )}

          {driver.interests && driver.interests.length > 0 && (
            <div className="driver-interests">
              <h4 className="details-section-title">Interests</h4>
              <div className="interests-list">
                {driver.interests.map((interest, index) => (
                  <span key={index} className="interest-badge" style={{ borderColor: driver.teamColor }}>
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="driver-accolades">
            <h4 className="details-section-title">Key Achievements</h4>
            <div className="accolades-list">
              {driver.accolades.map((accolade, index) => (
                <span key={index} className="accolade-badge" style={{ borderColor: driver.teamColor }}>
                  {accolade}
                </span>
              ))}
            </div>
          </div>

          <div className="driver-fun-facts">
            <h4 className="details-section-title">Fun Facts</h4>
            <ul className="fun-facts-list">
              {driver.funFacts.map((fact, index) => (
                <li key={index} className="fun-fact-item">
                  {fact}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

