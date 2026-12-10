import { Link } from 'react-router-dom'
import { HiArrowLeft, HiArrowRight } from 'react-icons/hi'

/**
 * EventNavigation
 * 
 * Bottom navigation between events: ONLY "Previous" and "Next" buttons,
 * without full event names, fully mobile-responsive.
 */
export default function EventNavigation({ prevEvent, nextEvent }) {
  return (
    <section className="event-detail-section event-nav-section">
      <div className="event-nav-responsive-bar flex items-center justify-between gap-3 sm:gap-6 w-full">
        {prevEvent ? (
          <Link
            to={`/events/${prevEvent.id}`}
            className="event-nav-btn event-nav-btn-prev"
            aria-label="Previous Event"
          >
            <HiArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 shrink-0" />
            <span>Previous</span>
          </Link>
        ) : (
          <div className="flex-1" />
        )}

        {nextEvent ? (
          <Link
            to={`/events/${nextEvent.id}`}
            className="event-nav-btn event-nav-btn-next"
            aria-label="Next Event"
          >
            <span>Next</span>
            <HiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 shrink-0" />
          </Link>
        ) : (
          <div className="flex-1" />
        )}
      </div>
    </section>
  )
}
