import Reveal from './Reveal.jsx'

const FIELDS = (event) => [
  { label: 'Date', value: event.date },
  { label: 'Venue', value: event.venue },
  { label: 'Organized By', value: event.organizer },
  { label: 'Category', value: event.category },
]

/**
 * Clean, responsive "Event Information" grid. Plain label/value pairs —
 * no icons, no colored backgrounds — matching the site's existing
 * detail-label / detail-value typographic pattern.
 */
export default function EventMeta({ event }) {
  const fields = FIELDS(event)

  return (
    <Reveal as="section" className="event-detail-section event-meta-section">
      <span className="event-detail-eyebrow">Event Information</span>
      <div className="event-meta-grid">
        {fields.map((field) => (
          <div key={field.label} className="event-meta-card glass-card">
            <span className="event-detail-label">{field.label}</span>
            <span className="event-meta-value">{field.value}</span>
          </div>
        ))}
      </div>
    </Reveal>
  )
}
