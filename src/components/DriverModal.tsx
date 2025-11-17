import { Driver } from '../types';
import { DriverPhoto } from './DriverPhoto';
import { DriverPhotoGallery } from './DriverPhotoGallery';
import './DriverModal.css';

interface DriverModalProps {
  driver: Driver;
  onClose: () => void;
}

export const DriverModal = ({ driver, onClose }: DriverModalProps) => {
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
            <div className="stat-item">
              <span className="stat-label">Age</span>
              <span className="stat-value">{driver.age}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Years in F1</span>
              <span className="stat-value">{driver.yearsInF1}</span>
            </div>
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
              </div>
              <div className="partner-name">{driver.partner.name}</div>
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

