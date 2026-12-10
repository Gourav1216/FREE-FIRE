import { useRef, useState, useEffect } from 'react'

/**
 * EventHeroCarousel
 * 
 * A horizontal carousel displaying ONLY PICS in landscape ratio.
 * No text or names like workshop/event title inside the cards.
 * Manual navigation with left/right arrow buttons. No auto-scrolling.
 * Displayed at the top of the event hero page.
 */
export default function EventHeroCarousel({ images = [], eventName = 'Event', onSelectImage }) {
  const scrollRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  // Normalize image list: strings or objects
  const rawList = images && images.length > 0 ? images : ['/events/Hack8on.webp']

  const normalizedItems = rawList.map((item, idx) => {
    if (typeof item === 'string') {
      return {
        src: item,
        originalIndex: idx,
      }
    }
    return {
      src: item.src || item.url,
      originalIndex: idx,
    }
  })

  const checkScrollability = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
      setCanScrollLeft(scrollLeft > 2)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 2)
    }
  }

  useEffect(() => {
    checkScrollability()
    const el = scrollRef.current
    if (el) {
      el.addEventListener('scroll', checkScrollability, { passive: true })
      window.addEventListener('resize', checkScrollability)
    }
    return () => {
      if (el) el.removeEventListener('scroll', checkScrollability)
      window.removeEventListener('resize', checkScrollability)
    }
  }, [])

  const scrollLeftFn = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -460, behavior: 'smooth' })
    }
  }

  const scrollRightFn = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 460, behavior: 'smooth' })
    }
  }

  return (
    <div className="event-carousel-wrapper w-full">
      <div className="event-carousel-container relative overflow-hidden w-full py-2">
        {/* Left and right soft edge gradients */}
        {normalizedItems.length > 1 && (
          <>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 bg-gradient-to-r from-[#0d1117] to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-20 bg-gradient-to-l from-[#0d1117] to-transparent z-10" />
          </>
        )}

        {/* Scrollable Track — no auto animation */}
        <div 
          ref={scrollRef}
          className={`event-carousel-track-manual${normalizedItems.length === 1 ? ' event-carousel-single' : ''}`}
        >
          {normalizedItems.map((item, idx) => (
            <div
              key={`${item.src}-${idx}`}
              onClick={() => onSelectImage && onSelectImage(item.originalIndex % rawList.length)}
              className="event-carousel-card group cursor-pointer transition duration-300 hover:-translate-y-1.5"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  onSelectImage && onSelectImage(item.originalIndex % rawList.length)
                }
              }}
              aria-label={`View photo ${idx + 1}`}
            >
              {/* Landscape image container - ONLY PIC */}
              <div className="event-carousel-img-wrap overflow-hidden rounded-xl bg-white/[0.03] border border-white/10">
                <img
                  src={item.src}
                  alt={`${eventName} photograph`}
                  className="event-carousel-img w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation buttons — only show when more than 1 image */}
      {normalizedItems.length > 1 && (
        <div className="event-carousel-nav">
          <button
            className="event-carousel-nav-btn"
            onClick={scrollLeftFn}
            disabled={!canScrollLeft}
            aria-label="Scroll left"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            className="event-carousel-nav-btn"
            onClick={scrollRightFn}
            disabled={!canScrollRight}
            aria-label="Scroll right"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      )}
    </div>
  )
}
