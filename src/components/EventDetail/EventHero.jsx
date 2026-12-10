import { useState } from 'react'
import { Link } from 'react-router-dom'
import { HiArrowLeft } from 'react-icons/hi'
import EventHeroCarousel from './EventHeroCarousel.jsx'
import ImageLightbox from './ImageLightbox.jsx'

/**
 * EventHero
 * 
 * Top hero section:
 * 1. "Back to Events" at the top
 * 2. Moving cards carousel on loop at the top (prominent, larger landscape cards)
 * 3. Below the cards: category eyebrow (Workshop/Hackathon), title, date, venue, organizer, and tags.
 */
export default function EventHero({ event }) {
  const [activeImageIndex, setActiveImageIndex] = useState(null)

  if (!event) return null

  const galleryImages = event.gallery ?? [event.image || '/events/Hack8on.webp']

  return (
    <section className="event-hero">
      {/* 1. Back link at top */}
      <div className="event-hero-top-nav">
        <Link to="/events" className="event-hero-back">
          <HiArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Events</span>
        </Link>
      </div>

      {/* 2. Photo carousel when gallery images are available */}
      {galleryImages.length > 0 && (
        <div className="event-hero-carousel-container">
          <EventHeroCarousel
            images={galleryImages}
            eventName={event.name}
            category={event.category}
            onSelectImage={(idx) => setActiveImageIndex(idx)}
          />
        </div>
      )}

      {/* 3. Below the cards: Workshop and all (category, title, meta details, tags) */}
      <div className="event-hero-content mt-8 sm:mt-12">
        <span className="event-hero-eyebrow">
          {event.category}
        </span>

        <h1 className="event-hero-title font-display-xl uppercase">
          {event.name}
        </h1>

        <div className="event-hero-meta-row">
          <div className="event-hero-meta-item">
            <span className="event-hero-meta-label">Date</span>
            <span className="event-hero-meta-value">{event.date}</span>
          </div>
          <div className="event-hero-meta-divider" />
          <div className="event-hero-meta-item">
            <span className="event-hero-meta-label">Venue</span>
            <span className="event-hero-meta-value">{event.venue}</span>
          </div>
          <div className="event-hero-meta-divider" />
          <div className="event-hero-meta-item">
            <span className="event-hero-meta-label">Organized By</span>
            <span className="event-hero-meta-value">{event.organizer}</span>
          </div>
        </div>

        {event.tags && event.tags.length > 0 && (
          <div className="event-hero-tags">
            {event.tags.map((tag) => (
              <span key={tag} className="event-tag glass-card">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox on click */}
      {activeImageIndex !== null && (
        <ImageLightbox
          images={galleryImages}
          eventName={event.name}
          startIndex={activeImageIndex}
          onClose={() => setActiveImageIndex(null)}
        />
      )}
    </section>
  )
}
