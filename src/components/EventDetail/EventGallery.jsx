import { useState } from 'react'
import Reveal from './Reveal.jsx'
import ImageLightbox from './ImageLightbox.jsx'

/**
 * Curated photo gallery — one featured image plus the rest arranged
 * asymmetrically via CSS grid (no JS masonry library needed). Equal
 * gaps, shared border radius, object-fit: cover. Every image lazy
 * loads except when it's the very first (LCP-ish) frame.
 */
export default function EventGallery({ images, eventName }) {
  const [lightboxIndex, setLightboxIndex] = useState(null)

  if (!images || images.length === 0) return null

  return (
    <Reveal as="section" className="event-detail-section event-gallery-section">
      <span className="event-detail-eyebrow">Gallery</span>
      <div className="event-gallery-grid">
        {images.map((src, index) => (
          <button
            key={`${src}-${index}`}
            type="button"
            className="event-gallery-item"
            onClick={() => setLightboxIndex(index)}
            aria-label={`Open image ${index + 1} of ${images.length} from ${eventName}`}
          >
            <img
              src={src}
              alt={`${eventName} photograph ${index + 1}`}
              loading={index === 0 ? 'eager' : 'lazy'}
              className="event-gallery-img"
            />
          </button>
        ))}
      </div>

      {lightboxIndex !== null && (
        <ImageLightbox
          images={images}
          eventName={eventName}
          startIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </Reveal>
  )
}
