/**
 * EventOverview
 * 
 * "About the Event" copy block with heading strictly in Sora font.
 */
export default function EventOverview({ event }) {
  if (!event || !event.description) return null

  return (
    <section className="event-detail-section event-overview-section">
      <h2 className="event-section-heading">About the Event</h2>
      <p className="event-overview-text">{event.description}</p>
    </section>
  )
}
