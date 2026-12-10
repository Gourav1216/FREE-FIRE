/**
 * EventHighlights
 * 
 * Key highlights of the event.
 * Heading strictly uses Sora font.
 */
export default function EventHighlights({ highlights }) {
  if (!highlights || highlights.length === 0) return null

  return (
    <div className="event-highlights-block w-full">
      <h2 className="event-section-heading">Highlights</h2>
      <div className="event-highlights-grid">
        {highlights.map((item) => (
          <div key={item.title} className="event-highlight-card">
            <h3 className="event-highlight-title">{item.title}</h3>
            <p className="event-highlight-description">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
