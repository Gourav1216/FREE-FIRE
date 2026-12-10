import Reveal from './Reveal.jsx'

/**
 * Shows Winners/Achievements when the event has them. Falls back to
 * Key Outcomes for events without a competitive result, so the page
 * never has an empty section where this would sit.
 * 
 * Uses the same `event-section-heading` class as "About the Event"
 * and "Highlights" for consistent Sora font headings.
 */
export default function EventAchievements({ achievements, keyOutcomes }) {
  if (achievements && achievements.length > 0) {
    return (
      <Reveal
        as="section"
        className="event-detail-section event-achievements-section"
        stagger={0.08}
      >
        <h2 className="event-section-heading">Achievements</h2>
        <div className="event-achievements-grid">
          {achievements.map((item) => (
            <div key={item.label} className="event-achievement-card">
              <span className="event-achievement-label">{item.label}</span>
              <span className="event-achievement-value">{item.value}</span>
            </div>
          ))}
        </div>
      </Reveal>
    )
  }

  if (keyOutcomes && keyOutcomes.length > 0) {
    return (
      <Reveal
        as="section"
        className="event-detail-section event-achievements-section"
        stagger={0.08}
      >
        <h2 className="event-section-heading">Key Outcomes</h2>
        <ul className="event-outcomes-list">
          {keyOutcomes.map((outcome) => (
            <li key={outcome} className="event-outcome-item">
              {outcome}
            </li>
          ))}
        </ul>
      </Reveal>
    )
  }

  return null
}
