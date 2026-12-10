/**
 * EventStats
 * 
 * "By the Numbers" statistics for the event.
 * Heading strictly uses Sora font.
 */
export default function EventStats({ stats }) {
  if (!stats || stats.length === 0) return null

  return (
    <div className="event-stats-block w-full">
      <h2 className="event-section-heading">By the Numbers</h2>
      <div className="event-stats-grid" data-count={stats.length}>
        {stats.map((stat) => (
          <div key={stat.label} className="event-stat-card">
            <span className="event-stat-value font-display-xl">{stat.value}</span>
            <span className="event-stat-label">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
