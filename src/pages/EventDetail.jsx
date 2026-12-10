import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { HiArrowLeft } from 'react-icons/hi'

import events from '../data/events.js'
import EventHero from '../components/EventDetail/EventHero.jsx'
import EventOverview from '../components/EventDetail/EventOverview.jsx'
import EventStats from '../components/EventDetail/EventStats.jsx'
import EventHighlights from '../components/EventDetail/EventHighlights.jsx'
import EventAchievements from '../components/EventDetail/EventAchievements.jsx'
import EventNavigation from '../components/EventDetail/EventNavigation.jsx'
import CtaFooterSection from '../components/CtaFooterSection.jsx'
import '../styles/EventDetail.css'

/**
 * EventDetail Page
 * Dynamic route: /events/:eventId
 */
export default function EventDetail() {
  const { eventId } = useParams()

  // Find event by ID, slug, lowercase, or index
  let index = events.findIndex(
    (e) =>
      e.id === eventId ||
      String(e.id).toLowerCase() === String(eventId).toLowerCase() ||
      e.slug === eventId
  )

  // Fallback for numeric index like /events/1
  if (index === -1 && !isNaN(Number(eventId))) {
    const num = Number(eventId)
    if (num >= 1 && num <= events.length) {
      index = num - 1
    }
  }

  // Fallback to first event if not found
  const event = index !== -1 ? events[index] : events[0]
  const currentIndex = index !== -1 ? index : 0

  const prevEvent = currentIndex > 0 ? events[currentIndex - 1] : events[events.length - 1]
  const nextEvent = currentIndex < events.length - 1 ? events[currentIndex + 1] : events[0]

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'auto'
    window.scrollTo(0, 0)
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0
    requestAnimationFrame(() => {
      document.documentElement.style.scrollBehavior = ''
    })

    if (event) {
      document.title = `${event.name} — CBNCC Events`
    }
  }, [eventId, event])

  if (!event) {
    return (
      <div className="event-detail-page flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-4">
          Event Not Found
        </h1>
        <Link to="/events" className="event-hero-back">
          <HiArrowLeft className="w-4 h-4" />
          <span>Back to Events</span>
        </Link>
      </div>
    )
  }

  return (
    <div
      key={event.id}
      className="event-detail-page w-full bg-[#0d1117] text-white min-h-screen"
    >
      {/* Hero section with Back button at top, moving carousel at top, and category/title below */}
      <EventHero event={event} />

      <main className="event-detail-main">
        {/* Overview - About the Event */}
        <EventOverview event={event} />

        {/* Two-column layout: Highlights on LEFT, By the Numbers on RIGHT */}
        {Boolean(event.highlights?.length || event.stats?.length) && (
          <section className="event-detail-section event-highlights-stats-section">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
              <div className="event-highlights-left-col">
                <EventHighlights highlights={event.highlights} />
              </div>
              <div className="event-stats-right-col">
                <EventStats stats={event.stats} />
              </div>
            </div>
          </section>
        )}

        {/* Achievements / Key Outcomes if present */}
        <EventAchievements
          achievements={event.achievements}
          keyOutcomes={event.keyOutcomes}
        />

        {/* Bottom Navigation: ONLY Previous and Next */}
        <EventNavigation prevEvent={prevEvent} nextEvent={nextEvent} />
      </main>

      <CtaFooterSection />
    </div>
  )
}
