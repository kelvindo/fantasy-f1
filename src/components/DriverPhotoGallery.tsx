import { useState } from 'react';
import { Driver } from '../types';
import './DriverPhotoGallery.css';

interface DriverPhotoGalleryProps {
  driver: Driver;
}

export const DriverPhotoGallery = ({ driver }: DriverPhotoGalleryProps) => {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [imageErrors, setImageErrors] = useState<Set<string>>(new Set());

  const photos = (driver.additionalPhotos ? [
    { url: driver.additionalPhotos.photo1, label: 'Photo 1', type: 'photo1' },
    { url: driver.additionalPhotos.photo2, label: 'Photo 2', type: 'photo2' },
    { url: driver.additionalPhotos.photo3, label: 'Photo 3', type: 'photo3' },
  ] : []).filter((p): p is { url: string; label: string; type: string } => !!p.url);

  if (photos.length === 0) return null;

  const handleImageError = (url: string) => {
    setImageErrors(prev => new Set(prev).add(url));
  };

  const handlePhotoClick = (url: string) => {
    if (!imageErrors.has(url)) {
      setSelectedPhoto(url);
    }
  };

  const closeLightbox = () => {
    setSelectedPhoto(null);
  };

  return (
    <>
      <div className="photo-gallery">
        <h4 className="gallery-title">More Photos</h4>
        <div className="gallery-grid">
          {photos.map((photo, index) => (
            <div
              key={index}
              className={`gallery-item ${imageErrors.has(photo.url) ? 'error' : ''}`}
              onClick={() => handlePhotoClick(photo.url)}
            >
              {!imageErrors.has(photo.url) ? (
                <>
                  <img
                    src={photo.url}
                    alt={`${driver.name} - ${photo.label}`}
                    className="gallery-image"
                    onError={() => handleImageError(photo.url)}
                    loading="lazy"
                  />
                  <div className="gallery-overlay">
                    <span className="gallery-label">{photo.label}</span>
                  </div>
                </>
              ) : (
                <div className="gallery-placeholder">
                  <span className="gallery-placeholder-text">{photo.label}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {selectedPhoto && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={closeLightbox}>×</button>
            <img src={selectedPhoto} alt={driver.name} className="lightbox-image" />
          </div>
        </div>
      )}
    </>
  );
};

