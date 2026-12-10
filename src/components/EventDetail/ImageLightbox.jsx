import { useEffect, useRef, useState, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { gsap } from 'gsap'
import { HiX, HiChevronLeft, HiChevronRight } from 'react-icons/hi'

/**
 * Fullscreen, distraction-free lightbox. Rendered through a portal so
 * it always escapes any transformed ancestor and sits relative to the
 * viewport. Supports prev/next, close, keyboard (Esc/←/→), and touch
 * swipe. Animations are opacity/scale only and skip entirely under
 * prefers-reduced-motion.
 */
export default function ImageLightbox({ images, eventName, startIndex, onClose }) {
  const [index, setIndex] = useState(startIndex)
  const overlayRef = useRef(null)
  const imgRef = useRef(null)
  const touchStartX = useRef(null)
  const prefersReduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const goTo = useCallback(
    (next) => {
      const total = images.length
      setIndex(((next % total) + total) % total)
    },
    [images.length]
  )

  const goPrev = useCallback(() => goTo(index - 1), [goTo, index])
  const goNext = useCallback(() => goTo(index + 1), [goTo, index])

  const handleClose = useCallback(() => {
    if (overlayRef.current && !prefersReduced) {
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.25,
        ease: 'power2.in',
        onComplete: onClose,
      })
    } else {
      onClose()
    }
  }, [onClose, prefersReduced])

  // Lock page scroll + fade the overlay in on mount.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    if (overlayRef.current && !prefersReduced) {
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.35, ease: 'power2.out' }
      )
    }

    return () => {
      document.body.style.overflow = previousOverflow
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Subtle transition whenever the active image changes.
  useEffect(() => {
    if (imgRef.current && !prefersReduced) {
      gsap.fromTo(
        imgRef.current,
        { opacity: 0, scale: 0.98 },
        { opacity: 1, scale: 1, duration: 0.35, ease: 'power2.out' }
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index])

  // Keyboard navigation.
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') handleClose()
      else if (e.key === 'ArrowLeft') goPrev()
      else if (e.key === 'ArrowRight') goNext()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleClose, goPrev, goNext])

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return
    const delta = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(delta) > 50) {
      if (delta > 0) goPrev()
      else goNext()
    }
    touchStartX.current = null
  }

  return createPortal(
    <div
      ref={overlayRef}
      className="image-lightbox-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`${eventName} gallery — image ${index + 1} of ${images.length}`}
      onClick={(e) => {
        if (e.target === overlayRef.current) handleClose()
      }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <button
        type="button"
        className="image-lightbox-close"
        onClick={handleClose}
        aria-label="Close image viewer"
      >
        <HiX className="w-5 h-5" />
      </button>

      {images.length > 1 && (
        <button
          type="button"
          className="image-lightbox-nav image-lightbox-prev"
          onClick={goPrev}
          aria-label="Previous image"
        >
          <HiChevronLeft className="w-6 h-6" />
        </button>
      )}

      <div className="image-lightbox-stage">
        <img
          ref={imgRef}
          key={index}
          src={images[index]}
          alt={`${eventName} photograph ${index + 1}`}
          className="image-lightbox-img"
        />
      </div>

      {images.length > 1 && (
        <button
          type="button"
          className="image-lightbox-nav image-lightbox-next"
          onClick={goNext}
          aria-label="Next image"
        >
          <HiChevronRight className="w-6 h-6" />
        </button>
      )}

      {images.length > 1 && (
        <div className="image-lightbox-counter">
          {index + 1} / {images.length}
        </div>
      )}
    </div>,
    document.body
  )
}
