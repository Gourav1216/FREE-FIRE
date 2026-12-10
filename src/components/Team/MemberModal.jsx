import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MemberModal = ({ member, onClose }) => {
  // Close on Escape key press and lock background scroll
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (member) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [member, onClose]);

  if (!member) return null;

  const photoSrc = member.photo || member.image || "";
  const course = member.course || member.degree || "B.Tech CSE";
  const year = member.year || member.batch || "2024-28";
  const linkedinUrl = member.linkedin || "https://linkedin.com/in/";

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-8">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/85 backdrop-blur-xl cursor-pointer"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 24 }}
          transition={{ type: 'spring', damping: 28, stiffness: 350 }}
          className="relative w-full max-w-4xl bg-[#11151c]/95 text-white border border-white/15 rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh] z-10 backdrop-blur-2xl"
        >
          {/* Subtle Ambient Glow inside Card */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-30 w-10 h-10 bg-black/60 hover:bg-white/20 border border-white/10 hover:border-white/30 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer group"
            title="Close"
            aria-label="Close modal"
          >
            <svg 
              className="w-5 h-5 text-white/70 group-hover:text-white transition-colors" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor" 
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Left Column: Image or Clean Initial Avatar */}
          <div className="w-full md:w-5/12 aspect-[4/5] sm:aspect-square md:aspect-auto md:h-auto min-h-[300px] md:min-h-[380px] relative overflow-hidden bg-[#131822] flex-shrink-0 flex items-center justify-center">
            {photoSrc ? (
              <img
                src={photoSrc}
                alt={member.name}
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  if (e.currentTarget.nextElementSibling) {
                    e.currentTarget.nextElementSibling.style.display = 'flex';
                  }
                }}
              />
            ) : null}

            {/* Fallback initials box if no photo */}
            <div className={`w-full h-full min-h-[300px] flex flex-col items-center justify-center bg-[#131822] ${photoSrc ? 'hidden' : 'flex'}`}>
              <div className="w-20 h-20 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-white/40">
                <span className="font-display-xl font-bold text-2xl text-white/50 tracking-wider select-none">
                  {member.name ? member.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : 'CB'}
                </span>
              </div>
              <span className="mt-3 text-xs font-mono uppercase tracking-widest text-white/30 select-none">
                CBNCC
              </span>
            </div>

            {/* Smooth Edge Gradients */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#11151c] via-transparent to-transparent md:hidden pointer-events-none" />
            <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#11151c] pointer-events-none" />

            {/* Corner Decorative Accent */}
            <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono uppercase tracking-widest text-white/70">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>CBNCC MEMBER</span>
            </div>
          </div>

          {/* Right Column: Member Details */}
          <div className="w-full md:w-7/12 p-6 sm:p-8 md:p-10 flex flex-col justify-between relative overflow-y-auto max-h-[calc(90vh-18rem)] md:max-h-[580px]">
            <div>
              {/* Role Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono font-bold tracking-wider text-white/90 uppercase mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                {member.role}
              </div>

              {/* Member Name */}
              <h2 className="font-display-xl text-2xl sm:text-3xl md:text-4xl text-white font-extrabold uppercase tracking-tight leading-tight mb-4">
                {member.name}
              </h2>

              {/* Course and Year Badges */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-6">
                {/* Course Chip */}
                <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/10">
                  <svg className="w-4 h-4 text-blue-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  </svg>
                  <div className="flex flex-col">
                    <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest leading-none mb-0.5">Course</span>
                    <span className="text-xs sm:text-sm font-sans font-semibold text-white/90 leading-none">{course}</span>
                  </div>
                </div>

                {/* Year / Session Chip */}
                <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/10">
                  <svg className="w-4 h-4 text-purple-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <div className="flex flex-col">
                    <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest leading-none mb-0.5">Session</span>
                    <span className="text-xs sm:text-sm font-sans font-semibold text-white/90 leading-none">{year}</span>
                  </div>
                </div>
              </div>



              {/* Quote */}
              {member.quote && (
                <div className="border-l-2 border-blue-400/60 bg-white/[0.02] pl-4 pr-3 py-2.5 rounded-r-lg mb-6">
                  <p className="italic text-white/90 text-xs sm:text-sm font-medium leading-snug">
                    "{member.quote}"
                  </p>
                </div>
              )}
            </div>

            {/* Bottom Row: LinkedIn Redirect Button */}
            <div className="pt-6 border-t border-white/10">
              <span className="block text-[11px] font-mono uppercase tracking-widest text-white/40 mb-3">
                Connect on LinkedIn
              </span>
              <div className="flex flex-wrap items-center gap-3">
                {/* LinkedIn Button */}
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#0A66C2]/15 hover:bg-[#0A66C2]/30 border border-[#0A66C2]/40 hover:border-[#0A66C2]/80 text-[#70b5f9] hover:text-white text-xs sm:text-sm font-medium tracking-wide transition-all duration-200 shadow-sm hover:shadow-lg hover:-translate-y-0.5"
                  title={`Visit ${member.name}'s LinkedIn profile`}
                >
                  <svg className="w-4 h-4 fill-current text-[#0A66C2]" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.2a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z"/>
                  </svg>
                  <span>LinkedIn</span>
                  <svg className="w-3.5 h-3.5 text-[#70b5f9]/60 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default MemberModal;
