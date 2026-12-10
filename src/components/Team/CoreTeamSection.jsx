import React, { useRef, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { coreCouncil } from '../../data/coreCouncil';
import {
  HoverSlider,
  TextStaggerHover,
  HoverSliderImageWrap,
  HoverSliderImage,
} from './HoverSlider';

gsap.registerPlugin(ScrollTrigger);

export default function CoreTeamSection({ onMemberClick }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const sectionRef = useRef(null);
  const pinnedRef = useRef(null);
  const triggerRef = useRef(null);
  const lastIdx = useRef(0);

  const total = coreCouncil.length;

  const getMemberData = (member) => ({
    ...member,
    image: member.photo || member.image,
    photo: member.photo || member.image,
    course: member.course || member.degree,
    year: member.year || member.batch,
  });

  // Preload all core member images
  useEffect(() => {
    coreCouncil.forEach((member) => {
      const src = member.photo || member.image;
      if (src) {
        const img = new Image();
        img.src = src;
      }
    });
  }, []);

  // Desktop: Ultra-smooth GSAP ScrollTrigger to advance 01 -> 08 from top to bottom
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const section = sectionRef.current;
      const pinned = pinnedRef.current;
      if (!section || !pinned) return;

      const st = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: () => `+=${total * 220}`,
        pin: pinned,
        scrub: 0.15,
        anticipatePin: 1,
        fastScrollEnd: true,
        preventOverlaps: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const nextIdx = Math.min(total - 1, Math.max(0, Math.floor(self.progress * total)));
          if (nextIdx !== lastIdx.current) {
            lastIdx.current = nextIdx;
            setActiveSlide(nextIdx);
          }
        },
      });

      triggerRef.current = st;

      return () => {
        if (st) st.kill();
      };
    });

    return () => mm.revert();
  }, [total]);

  const scrollToSlide = (index) => {
    setActiveSlide(index);
    lastIdx.current = index;
    if (triggerRef.current) {
      const st = triggerRef.current;
      const scrollTarget = st.start + ((index + 0.5) / total) * (st.end - st.start);
      window.scrollTo({ top: scrollTarget, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    const prevIdx = activeSlide === 0 ? total - 1 : activeSlide - 1;
    scrollToSlide(prevIdx);
  };

  const handleNext = () => {
    const nextIdx = activeSlide === total - 1 ? 0 : activeSlide + 1;
    scrollToSlide(nextIdx);
  };

  const currentMember = coreCouncil[activeSlide] || coreCouncil[0];
  const currentPhoto = currentMember.photo || currentMember.image;
  const currentLinkedin = currentMember.linkedin || "https://linkedin.com/in/";

  return (
    <>
      {/* ── Scoped styles ── */}
      <style>{`
        .core-slider-row {
          display: flex;
          flex-direction: column;
          gap: 4px;
          width: 100%;
        }
        .core-slider-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 11px 16px;
          cursor: pointer;
          transition: opacity 0.3s cubic-bezier(0.16,1,0.3,1), transform 0.3s cubic-bezier(0.16,1,0.3,1), background 0.2s ease;
          user-select: none;
          border-radius: 8px;
        }
        .core-slider-item:hover {
          background: rgba(255,255,255,0.06);
          opacity: 0.95 !important;
        }
        .core-slider-item.active {
          opacity: 1;
          transform: translateX(8px);
          background: rgba(255,255,255,0.03);
        }
        .core-slider-item:not(.active) {
          opacity: 0.32;
        }
        .core-slider-number {
          font-family: 'JetBrains Mono', monospace;
          font-size: 16px;
          font-weight: 700;
          letter-spacing: 0.08em;
          width: 34px;
          flex-shrink: 0;
          transition: color 0.3s ease;
        }
        .core-slider-number.active { color: #ffffff; }
        .core-slider-number:not(.active) { color: rgba(255,255,255,0.3); }

        .core-slider-name {
          font-family: 'Sora', sans-serif;
          font-size: clamp(20px, 2.5vw, 34px);
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: -0.02em;
          line-height: 1.1;
          color: #ffffff;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .core-slider-role-tag {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.04em;
          padding: 4px 12px;
          border-radius: 6px;
          flex-shrink: 0;
          transition: all 0.3s ease;
          white-space: nowrap;
        }
        .core-slider-role-tag.active {
          color: #ffffff;
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.15);
        }
        .core-slider-role-tag:not(.active) {
          color: rgba(255,255,255,0.4);
          background: rgba(255,255,255,0.03);
          border: 1px solid transparent;
        }

        /* Image frame */
        .core-image-frame {
          position: relative;
          width: 100%;
          max-width: 360px;
          aspect-ratio: 3/4;
          overflow: hidden;
          background: #161b22;
          box-shadow: 0 25px 60px rgba(0,0,0,0.6);
          border-radius: 8px;
          cursor: pointer;
        }
        .core-image-frame::before {
          content: '';
          position: absolute;
          inset: 0;
          border: 2px solid rgba(255,255,255,0.12);
          border-radius: 8px;
          z-index: 2;
          pointer-events: none;
          transition: border-color 0.3s ease;
        }
        .core-image-frame:hover::before {
          border-color: rgba(255,255,255,0.3);
        }

        /* Bottom info bar on image */
        .core-image-info {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 20px;
          background: linear-gradient(to top, rgba(13,17,23,0.98), rgba(13,17,23,0.85) 60%, transparent);
          z-index: 20;
        }

        /* Mini social buttons on image frame */
        .core-social-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 30px;
          height: 30px;
          border-radius: 6px;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.15);
          color: rgba(255,255,255,0.7);
          transition: all 0.2s ease;
          cursor: pointer;
        }
        .core-social-btn:hover {
          background: rgba(255,255,255,0.22);
          border-color: rgba(255,255,255,0.35);
          color: #ffffff;
          transform: translateY(-1px);
        }
        .core-social-btn.core-social-in:hover {
          background: rgba(10, 102, 194, 0.3);
          border-color: rgba(10, 102, 194, 0.7);
          color: #70b5f9;
        }

        /* Scroll hint & control bar */
        .core-scroll-hint {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          color: rgba(255,255,255,0.45);
          padding-top: 14px;
          border-top: 1px solid rgba(255,255,255,0.08);
        }

        /* Progress dots */
        .core-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: rgba(255,255,255,0.2);
          border: none;
          padding: 0;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .core-dot:hover {
          background: rgba(255,255,255,0.5);
        }
        .core-dot.active {
          width: 22px;
          border-radius: 100px;
          background: #ffffff;
        }

        /* ── Mobile: staggered grid ── */
        .core-mobile-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 26px 14px;
          max-width: 440px;
          margin: 0 auto;
        }
        .core-mobile-card {
          position: relative;
          cursor: pointer;
        }
        .core-mobile-card:nth-child(odd) {
          margin-top: 28px;
        }
        .core-mobile-frame {
          position: relative;
          overflow: hidden;
          aspect-ratio: 3/4;
          background: #161b22;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 6px;
        }
        .core-mobile-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          filter: grayscale(15%);
          transition: transform 0.4s ease;
        }
        .core-mobile-card:hover .core-mobile-img {
          transform: scale(1.05);
        }
        .core-mobile-info {
          padding: 10px 2px 0;
        }
        .core-mobile-name {
          font-family: 'Sora', sans-serif;
          font-size: 13px;
          font-weight: 800;
          text-transform: uppercase;
          color: #ffffff;
          line-height: 1.25;
          letter-spacing: -0.01em;
        }
        .core-mobile-role {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: rgba(255,255,255,0.55);
          margin-top: 2px;
        }
        .core-mobile-socials {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 8px;
        }
        .core-mobile-icon-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 26px;
          height: 26px;
          border-radius: 4px;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.12);
          color: rgba(255,255,255,0.7);
          transition: all 0.2s ease;
        }
        .core-mobile-icon-btn:hover {
          background: rgba(255,255,255,0.2);
          color: #ffffff;
        }
      `}</style>

      {/* ══════════════════════════════════════════════════════════ */}
      {/* MOBILE (< 1024px): staggered photo grid                  */}
      {/* ══════════════════════════════════════════════════════════ */}
      <section className="block lg:hidden relative w-full px-5 pt-12 pb-20 overflow-hidden">
        <div className="flex items-center justify-center gap-3 mb-12">
          <div className="h-px bg-white/20 flex-1" />
          <h2 className="font-display-xl text-2xl sm:text-3xl text-white shrink-0 uppercase tracking-wider text-center font-extrabold">
            CORE TEAM
          </h2>
          <div className="h-px bg-white/20 flex-1" />
        </div>

        <div className="core-mobile-grid">
          {coreCouncil.map((member) => {
            const photo = member.photo || member.image;
            const linkedin = member.linkedin || "https://linkedin.com/in/";

            return (
              <div
                key={member.id}
                className="core-mobile-card"
                onClick={() => onMemberClick && onMemberClick(getMemberData(member))}
                tabIndex={0}
                role="button"
                aria-label={`View ${member.name}'s profile`}
              >
                {/* Photo Frame */}
                <div className="core-mobile-frame">
                  {photo ? (
                    <img
                      src={photo}
                      alt={member.name}
                      loading="lazy"
                      decoding="async"
                      className="core-mobile-img"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        if (e.currentTarget.nextElementSibling) {
                          e.currentTarget.nextElementSibling.style.display = 'flex';
                        }
                      }}
                    />
                  ) : null}
                  <div className={`w-full h-full flex flex-col items-center justify-center bg-[#131822] ${photo ? 'hidden' : 'flex'}`}>
                    <div className="w-12 h-12 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-white/40">
                      <span className="font-display-xl font-bold text-base text-white/50 tracking-wider">
                        {member.name ? member.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : 'CB'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Name, Role & Socials Below the Photo */}
                <div className="core-mobile-info">
                  <h3 className="core-mobile-name">{member.name}</h3>
                  <p className="core-mobile-role">{member.role}</p>

                  <div className="core-mobile-socials" onClick={(e) => e.stopPropagation()}>
                    <a
                      href={linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="core-mobile-icon-btn"
                      title={`${member.name}'s LinkedIn`}
                      aria-label="LinkedIn"
                    >
                      <svg className="w-3.5 h-3.5 fill-current text-[#70b5f9]" viewBox="0 0 24 24">
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.2a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════ */}
      {/* DESKTOP (≥ 1024px): Smooth 01 -> 08 Scroll Progression     */}
      {/* ══════════════════════════════════════════════════════════ */}
      <section ref={sectionRef} className="hidden lg:block relative w-full">
        <div
          ref={pinnedRef}
          className="w-full h-screen max-h-screen flex flex-col justify-center px-4 md:px-8 py-4 max-w-[1300px] mx-auto select-none"
        >
          {/* Section heading */}
          <div className="flex items-center justify-center gap-6 mb-4 lg:mb-6 shrink-0">
            <div className="h-px bg-white/20 w-full hidden md:block" />
            <h2 className="font-display-xl text-2xl md:text-4xl text-white shrink-0 uppercase tracking-wider text-center font-extrabold">
              CORE TEAM
            </h2>
            <div className="h-px bg-white/20 w-full hidden md:block" />
          </div>

          {/* HoverSlider — driven by top-to-bottom scroll */}
          <HoverSlider
            activeSlide={activeSlide}
            onSlideChange={setActiveSlide}
            className="grid grid-cols-12 gap-10 lg:gap-12 items-center w-full my-auto"
          >
            {/* Left: Name list with instant stagger text animation */}
            <div className="col-span-7 core-slider-row">
              {coreCouncil.map((member, index) => {
                const isActive = activeSlide === index;
                return (
                  <div
                    key={member.id}
                    className={`core-slider-item ${isActive ? 'active' : ''}`}
                    onClick={() => {
                      if (isActive && onMemberClick) {
                        onMemberClick(getMemberData(member));
                      } else {
                        scrollToSlide(index);
                      }
                    }}
                    title={isActive ? "Click to view full profile" : "Click to view member"}
                  >
                    <div className="flex items-center gap-6 min-w-0">
                      <span className={`core-slider-number ${isActive ? 'active' : ''}`}>
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="core-slider-name">
                        <TextStaggerHover text={member.name} index={index} />
                      </span>
                    </div>
                    <span className={`core-slider-role-tag ${isActive ? 'active' : ''}`}>
                      {member.role}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Right: Image showcase card with smooth reveal */}
            <div className="col-span-5 flex justify-center items-center">
              <div 
                className="core-image-frame group"
                onClick={() => onMemberClick && onMemberClick(getMemberData(currentMember))}
                title="Click to view full profile card"
              >
                <HoverSliderImageWrap className="w-full h-full">
                  {coreCouncil.map((member, index) => {
                    const photo = member.photo || member.image;
                    return (
                      <HoverSliderImage
                        key={member.id}
                        index={index}
                        imageUrl={photo}
                        src={photo}
                        alt={member.name}
                        loading="eager"
                        className="w-full h-full object-cover object-top"
                      />
                    );
                  })}
                </HoverSliderImageWrap>

                {/* Left / Right Arrow Buttons on Image Card */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrev();
                  }}
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-black/60 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 cursor-pointer shadow-lg"
                  title="Previous core member"
                  aria-label="Previous core member"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-black/60 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 cursor-pointer shadow-lg"
                  title="Next core member"
                  aria-label="Next core member"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>

                {/* Bottom info overlay */}
                <div className="core-image-info">
                  <div className="mb-1">
                    <span className="font-body text-xs sm:text-sm font-bold tracking-wide text-white/80 uppercase">
                      {currentMember.role}
                    </span>
                  </div>
                  
                  <h3 className="text-lg sm:text-xl font-black font-display-xl uppercase text-white tracking-tight leading-tight">
                    {currentMember.name}
                  </h3>

                  {/* Social and Profile Button row */}
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/15">
                    <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                      <a
                        href={currentLinkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="core-social-btn core-social-in"
                        title={`${currentMember.name}'s LinkedIn`}
                        aria-label="LinkedIn"
                      >
                        <svg className="w-3.5 h-3.5 fill-current text-[#70b5f9]" viewBox="0 0 24 24">
                          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.2a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z"/>
                        </svg>
                      </a>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onMemberClick) onMemberClick(getMemberData(currentMember));
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <span>Profile</span>
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </HoverSlider>

          {/* Bottom control bar */}
          <div className="core-scroll-hint shrink-0 mt-3">
            <div className="flex items-center gap-2">
              <span className="text-white/70 font-semibold tracking-wide uppercase text-xs">
                {currentMember.name}
              </span>
            </div>

            {/* Clickable progress dots */}
            <div className="flex items-center gap-2">
              {coreCouncil.map((member, i) => (
                <button
                  key={member.id}
                  onClick={() => scrollToSlide(i)}
                  className={`core-dot cursor-pointer transition-all duration-300 ${activeSlide === i ? 'active' : 'hover:bg-white/40'}`}
                  title={`View ${member.name}`}
                  aria-label={`View ${member.name}`}
                />
              ))}
            </div>

            {/* Prev / Next buttons */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={handlePrev}
                className="w-7 h-7 rounded-full border border-white/20 bg-white/5 hover:bg-white/20 text-white flex items-center justify-center transition-all cursor-pointer select-none active:scale-95"
                title="Previous member"
                aria-label="Previous member"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={handleNext}
                className="w-7 h-7 rounded-full border border-white/20 bg-white/5 hover:bg-white/20 text-white flex items-center justify-center transition-all cursor-pointer select-none active:scale-95"
                title="Next member"
                aria-label="Next member"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
