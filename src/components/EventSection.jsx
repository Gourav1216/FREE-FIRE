import { useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HiArrowRight } from 'react-icons/hi'
import EventImage from './EventImage.jsx'

gsap.registerPlugin(ScrollTrigger)

/**
 * EventSection renders the details of an event.
 * On desktop, it takes full screen height and displays the text details.
 * On mobile/tablet, it renders the event poster inline below the details.
 */
export default function EventSection({ event, index }) {
  const navigate = useNavigate()
  const sectionRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const content = contentRef.current
    if (!section || !content) return

    /* Content stagger animation */
    const contentChildren = content.querySelectorAll('[data-animate]')

    const mm = gsap.matchMedia()

    mm.add("(min-width: 1024px)", () => {
      gsap.set(contentChildren, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
      })
    })

    mm.add("(max-width: 1023px)", () => {
      gsap.set(contentChildren, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
      })
    })

    return () => {
      mm.revert()
    }
  }, [])

  const handleNavigate = (e) => {
    e.stopPropagation()
    navigate(`/events/${event.id}`)
  }

  return (
    <section
      ref={sectionRef}
      id={`event-${event.id}`}
      className={`event-sec desktop-section-${index}`}
    >
      {/* Subtle section divider */}
      <div className="event-sec-divider" />

      <div ref={contentRef} className="event-sec-content">
        {/* Event number */}
        <div data-animate className="event-sec-meta">
          <span className="event-sec-number">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div className="event-sec-line" />
        </div>

        {/* Event name */}
        <h2
          data-animate
          className="event-sec-title font-display-xl uppercase"
        >
          {event.name || 'CBNCC Event'}
        </h2>

        {/* Accent line */}
        <div
          data-animate
          className="event-sec-accent-bar"
          style={{ background: 'linear-gradient(to right, rgba(255, 255, 255, 0.7), transparent)' }}
        />

        {/* Description - concise short excerpt */}
        <p
          data-animate
          className="event-sec-description font-body line-clamp-3"
        >
          {event.shortDescription || (
            event.description ? event.description.split('. ')[0] + '.' : ''
          )}
        </p>

        {/* Date & Venue */}
        <div data-animate className="event-sec-details">
          <div>
            <span className="event-detail-label">
              Date
            </span>
            <span className="event-detail-value">
              {event.date || 'TBA'}
            </span>
          </div>
          <div>
            <span className="event-detail-label">
              Venue
            </span>
            <span className="event-detail-value">
              {event.venue || 'Netaji Subhas University'}
            </span>
          </div>
        </div>

        {/* Tags */}
        <div data-animate className="event-sec-tags">
          {(event.tags || []).map((tag) => (
            <span
              key={tag}
              className="event-tag glass-card"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTA Button */}
        <div
          data-animate
          className="event-sec-cta"
          style={{ position: 'relative', zIndex: 30, pointerEvents: 'auto' }}
        >
          <Link
            to={`/events/${event.id}`}
            onClick={handleNavigate}
            className="btn-premium"
            style={{ position: 'relative', zIndex: 30, pointerEvents: 'auto', cursor: 'pointer' }}
            aria-label={`View more about ${event.name}`}
          >
            <span>View More</span>
            <HiArrowRight className="btn-arrow w-4 h-4" />
          </Link>
        </div>

        {/* Mobile image reveal — clicking poster navigates to event detail */}
        <div
          className="event-sec-mobile-image"
          style={{ position: 'relative', zIndex: 20, cursor: 'pointer' }}
        >
          <Link
            to={`/events/${event.id}`}
            onClick={handleNavigate}
            style={{ display: 'block' }}
            aria-label={`View details for ${event.name}`}
          >
            <EventImage
              src={event.image}
              alt={`${event.name} event poster`}
              accentColor={event.color || '#38bdf8'}
            />
          </Link>
        </div>
      </div>
    </section>
  )
}
