import { useState } from 'react';
import { Driver } from '../types';
import { getDriverInitials } from '../data/drivers';
import './DriverPhoto.css';

interface DriverPhotoProps {
  driver: Driver;
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

export const DriverPhoto = ({ driver, size = 'medium', className = '' }: DriverPhotoProps) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const sizeClass = `driver-photo-${size}`;
  const initials = getDriverInitials(driver.name);

  return (
    <div className={`driver-photo-wrapper ${sizeClass} ${className}`}>
      {!imageError && driver.photoUrl ? (
        <>
          {!imageLoaded && (
            <div 
              className="driver-photo-placeholder"
              style={{ backgroundColor: driver.teamColor }}
            >
              {initials}
            </div>
          )}
          <img
            src={driver.photoUrl}
            alt={driver.name}
            className={`driver-photo-img ${imageLoaded ? 'loaded' : ''}`}
            onError={handleImageError}
            onLoad={handleImageLoad}
          />
        </>
      ) : (
        <div
          className="driver-photo-initials"
          style={{ backgroundColor: driver.teamColor }}
        >
          {initials}
        </div>
      )}
    </div>
  );
};

