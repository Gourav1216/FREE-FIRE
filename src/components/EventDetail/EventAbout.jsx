export default function EventAbout({ event }) {
  if (!event || !event.description) return null

  return (
    <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8">
      <div className="event-about-card">
        <span className="font-mono text-xs tracking-widest text-white/50 uppercase block mb-3">
          About The Experience
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-4 text-white">
          Context &amp; Purpose
        </h2>
        <p className="event-about-text">
          {event.description}
        </p>
      </div>
    </section>
  )
}
