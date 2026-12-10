import React, { useEffect, useRef } from 'react';
import { teams } from '../../data/teamData';

const TeamDirectory = ({ onMemberClick }) => {
  const sectionRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('td-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    sectionRefs.current.forEach(el => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const getPhotoSrc = (member) => member.photo || member.image || "";

  const openMember = (member) => {
    if (onMemberClick) {
      onMemberClick({
        ...member,
        image: getPhotoSrc(member),
        photo: getPhotoSrc(member),
        course: member.course || member.degree,
        year: member.year || member.batch
      });
    }
  };

  return (
    <>
      {/* Scoped styles for the new card-grid team directory */}
      <style>{`
        .td-section {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .td-section.td-visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* Section badge */
        .td-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 16px;
          border-radius: 100px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          font-family: 'Space Grotesk', sans-serif;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.6);
        }
        .td-badge-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #ffffff;
          opacity: 0.5;
        }

        /* Section heading */
        .td-heading {
          font-family: 'Sora', sans-serif !important;
          font-size: clamp(1.75rem, 4vw, 2.75rem);
          font-weight: 800;
          color: rgba(255,255,255,0.95);
          text-transform: uppercase;
          letter-spacing: -0.02em;
          line-height: 1.1;
          text-align: center;
        }

        /* Grid — single row with equal columns, auto-sized to member count */
        .td-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
          gap: 20px;
          justify-items: center;
        }
        @media (min-width: 640px) {
          .td-grid {
            gap: 28px;
          }
        }
        @media (min-width: 768px) {
          .td-grid {
            gap: 32px;
          }
          .td-grid[data-count="2"] { grid-template-columns: repeat(2, minmax(0, 250px)); justify-content: center; }
          .td-grid[data-count="3"] { grid-template-columns: repeat(3, minmax(0, 250px)); justify-content: center; }
          .td-grid[data-count="4"] { grid-template-columns: repeat(4, minmax(0, 250px)); justify-content: center; }
          .td-grid[data-count="5"] { grid-template-columns: repeat(5, minmax(0, 250px)); justify-content: center; }
          .td-grid[data-count="6"] { grid-template-columns: repeat(6, minmax(0, 220px)); justify-content: center; }
        }

        /* Individual card */
        .td-card {
          position: relative;
          cursor: pointer;
          outline: none;
          width: 100%;
          max-width: 250px;
        }
        .td-card:focus-visible {
          outline: 2px solid rgba(255,255,255,0.4);
          outline-offset: 4px;
          border-radius: 4px;
        }

        /* Photo frame — decorative border */
        .td-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 3/4;
          overflow: hidden;
          background: #161b22;
          border-radius: 4px;
        }

        /* Outer decorative border ring with clipped corner */
        .td-frame::before {
          content: '';
          position: absolute;
          inset: 0;
          border: 2px solid rgba(255,255,255,0.12);
          z-index: 2;
          pointer-events: none;
          transition: border-color 0.4s ease;
        }
        .td-card:hover .td-frame::before {
          border-color: rgba(255,255,255,0.35);
        }

        /* Corner accent — small decorative square at top-left */
        .td-frame::after {
          content: '';
          position: absolute;
          top: -1px;
          left: -1px;
          width: 20px;
          height: 20px;
          border-bottom: 2px solid rgba(255,255,255,0.25);
          border-right: 2px solid rgba(255,255,255,0.25);
          z-index: 3;
          pointer-events: none;
          transition: border-color 0.4s ease;
        }
        .td-card:hover .td-frame::after {
          border-color: rgba(255,255,255,0.5);
        }

        /* Photo image */
        .td-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          filter: grayscale(15%);
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), filter 0.6s ease;
        }
        .td-card:hover .td-photo {
          transform: scale(1.06);
          filter: grayscale(0%);
        }

        /* Photo gradient overlay */
        .td-photo-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(13,17,23,0.6) 0%, transparent 40%);
          z-index: 1;
          pointer-events: none;
          transition: opacity 0.4s ease;
        }
        .td-card:hover .td-photo-gradient {
          opacity: 0.4;
        }

        /* Hover detail overlay on photo */
        .td-overlay {
          position: absolute;
          inset: 0;
          z-index: 10;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(13,17,23,0.45);
          backdrop-filter: blur(2px);
          opacity: 0;
          transition: opacity 0.3s ease;
          pointer-events: none;
        }
        .td-card:hover .td-overlay {
          opacity: 1;
        }

        .td-overlay-cta {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 16px;
          border-radius: 100px;
          background: rgba(255,255,255,0.12);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255,255,255,0.25);
          color: #ffffff;
          font-family: 'Space Grotesk', sans-serif;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          transform: translateY(8px);
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .td-card:hover .td-overlay-cta {
          transform: translateY(0);
        }

        /* Name & role & socials below the card */
        .td-info {
          padding: 12px 2px 0;
        }
        .td-name {
          font-family: 'Sora', sans-serif !important;
          font-size: 15px;
          font-weight: 700;
          color: rgba(255,255,255,0.95);
          letter-spacing: 0.01em;
          line-height: 1.3;
          transition: color 0.3s ease;
        }
        .td-card:hover .td-name {
          color: #ffffff;
        }
        .td-role {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 12px;
          font-weight: 600;
          color: rgba(255,255,255,0.5);
          margin-top: 2px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .td-meta {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 11px;
          font-weight: 500;
          color: rgba(255,255,255,0.4);
          margin-top: 3px;
          letter-spacing: 0.03em;
        }

        /* Mini social buttons directly on card */
        .td-socials {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 8px;
        }
        .td-social-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 28px;
          height: 28px;
          border-radius: 6px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          color: rgba(255,255,255,0.6);
          transition: all 0.2s ease;
          cursor: pointer;
        }
        .td-social-btn:hover {
          background: rgba(255,255,255,0.18);
          border-color: rgba(255,255,255,0.3);
          color: #ffffff;
          transform: translateY(-1px);
        }
        .td-social-btn.td-social-in:hover {
          background: rgba(10, 102, 194, 0.25);
          border-color: rgba(10, 102, 194, 0.6);
          color: #70b5f9;
        }

        /* Divider line between sections */
        .td-divider {
          height: 1px;
          background: linear-gradient(to right, transparent, rgba(255,255,255,0.1), transparent);
          margin: 0 auto;
          width: 80%;
        }

        /* Stagger children reveal */
        .td-visible .td-card {
          animation: tdCardReveal 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
        }
        .td-visible .td-card:nth-child(1) { animation-delay: 0.05s; }
        .td-visible .td-card:nth-child(2) { animation-delay: 0.1s; }
        .td-visible .td-card:nth-child(3) { animation-delay: 0.15s; }
        .td-visible .td-card:nth-child(4) { animation-delay: 0.2s; }
        .td-visible .td-card:nth-child(5) { animation-delay: 0.25s; }
        .td-visible .td-card:nth-child(6) { animation-delay: 0.3s; }
        .td-visible .td-card:nth-child(7) { animation-delay: 0.35s; }
        .td-visible .td-card:nth-child(8) { animation-delay: 0.4s; }

        @keyframes tdCardReveal {
          from {
            opacity: 0;
            transform: translateY(24px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>

      <div className="max-w-[1400px] mx-auto px-5 md:px-8 py-16 space-y-28" id="teams-container">
        {teams.map((team, index) => (
          <section
            key={index}
            ref={(el) => (sectionRefs.current[index] = el)}
            className="td-section"
          >
            {/* Section Divider (not on first) */}
            {index > 0 && <div className="td-divider mb-16" />}

            {/* Section Header */}
            <div className="flex flex-col items-center gap-4 mb-14">
              <div className="td-badge">
                <span className="td-badge-dot" />
                {team.name}
              </div>
              <h2 className="td-heading">
                {team.name}
              </h2>
              <div className="h-px bg-white/10 w-24 mt-1" />
            </div>

            {/* Card Grid */}
            <div className="td-grid" data-count={team.members.length}>
              {team.members.map((m, mIdx) => {
                const course = m.course || m.degree || "CBNCC";
                const year = m.year || m.batch || "";
                const linkedinLink = m.linkedin || "https://linkedin.com/in/";

                return (
                  <div
                    key={mIdx}
                    className="td-card"
                    onClick={() => openMember(m)}
                    tabIndex={0}
                    role="button"
                    aria-label={`View ${m.name}'s profile`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openMember(m);
                      }
                    }}
                  >
                    {/* Photo Frame */}
                    <div className="td-frame">
                      {getPhotoSrc(m) ? (
                        <img
                          src={getPhotoSrc(m)}
                          className="td-photo"
                          alt={m.name}
                          loading="lazy"
                          decoding="async"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            if (e.currentTarget.nextElementSibling) {
                              e.currentTarget.nextElementSibling.style.display = 'flex';
                            }
                          }}
                        />
                      ) : null}

                      {/* Clean placeholder when no photo exists or image fails to load */}
                      <div 
                        className={`w-full h-full flex flex-col items-center justify-center bg-[#131822] relative ${getPhotoSrc(m) ? 'hidden' : 'flex'}`}
                      >
                        <div className="w-16 h-16 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-white/40">
                          <span className="font-display-xl font-bold text-xl text-white/50 tracking-wider select-none">
                            {m.name ? m.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : 'CB'}
                          </span>
                        </div>
                        <span className="mt-2.5 text-[10px] font-mono uppercase tracking-widest text-white/25 select-none">
                          CBNCC
                        </span>
                      </div>

                      <div className="td-photo-gradient" />

                      {/* Hover Overlay */}
                      <div className="td-overlay">
                        <span className="td-overlay-cta">
                          View Profile
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                          </svg>
                        </span>
                      </div>
                    </div>

                    {/* Name & Role & Socials Below */}
                    <div className="td-info">
                      <h4 className="td-name">{m.name}</h4>
                      <p className="td-role">{m.role}</p>
                      
                      {/* Social icons row - LinkedIn only */}
                      <div className="td-socials">
                        <a
                          href={linkedinLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="td-social-btn td-social-in"
                          title={`${m.name}'s LinkedIn`}
                          aria-label="LinkedIn"
                        >
                          <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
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
        ))}
      </div>
    </>
  );
};

export default TeamDirectory;
