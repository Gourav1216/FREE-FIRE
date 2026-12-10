import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = () => {
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    requestAnimationFrame(() => {
      document.documentElement.style.scrollBehavior = '';
    });
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-[#0d1117]/80 backdrop-blur-md border-b border-white/10 transition-colors duration-300 text-white">
        <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-4 max-w-container-max mx-auto animate-fade-in">
          {/* Logo */}
          <Link to="/" onClick={handleNavClick} className="flex items-center gap-3 select-none cursor-pointer">
            <span className="font-display-xl text-body-lg font-extrabold tracking-tighter text-white">
              CBNCC
            </span> 
          </Link>

          {/* Desktop Menu - visible on md and up */}
          <nav className="hidden md:flex gap-8 font-body-md text-[14px] font-medium items-center">
            <Link onClick={handleNavClick} className="text-white/60 hover:text-white transition-colors duration-300 hover-underline-slide" to="/">
              HOME
            </Link>
            <NavLink onClick={handleNavClick} className={({ isActive }) => `transition-colors duration-300 hover-underline-slide ${isActive ? 'text-white font-semibold' : 'text-white/60 hover:text-white'}`} to="/team">
              OUR TEAM
            </NavLink>
            <NavLink onClick={handleNavClick} className={({ isActive }) => `transition-colors duration-300 hover-underline-slide ${isActive ? 'text-white font-semibold' : 'text-white/60 hover:text-white'}`} to="/events">
              EVENTS
            </NavLink>
          </nav>

          {/* Actions (Join Us + Hamburger Menu) */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Join Us Link Button */}
            <a
              href="mailto:cbncc.club@nsuniv.ac.in"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 sm:px-5 sm:py-2 rounded-full border border-white/25 bg-white/5 hover:bg-white hover:text-[#0d1117] font-body-md text-[12px] sm:text-[13px] font-bold tracking-wider transition-all duration-300 group cursor-pointer text-white shadow-sm"
              title="Email us at cbncc.club@nsuniv.ac.in"
            >
              <span>JOIN US</span>
              <span className="material-symbols-outlined text-xs sm:text-sm group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                north_east
              </span>
            </a>

            {/* Hamburger Toggle Button - visible below md breakpoint */}
            <button
              onClick={() => setIsMenuOpen(true)}
              className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center hover:bg-white/5 transition-all duration-300 cursor-pointer select-none text-white md:hidden"
              title="Open Menu"
            >
              <span className="material-symbols-outlined text-lg">
                menu
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Drawer Backdrop Overlay */}
      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-50 transition-opacity duration-300 ${
          isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMenuOpen(false)}
      />

      {/* Drawer Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-[80vw] sm:w-[320px] bg-[#0d1117] text-white z-50 border-l border-white/10 shadow-2xl p-6 flex flex-col transition-transform duration-300 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="flex justify-between items-center mb-10">
          <div className="flex items-center gap-3 select-none">
            <span className="font-display-xl text-body-lg font-extrabold tracking-tighter text-white">
              CBNCC
            </span>
          </div>
          <button
            onClick={() => setIsMenuOpen(false)}
            className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center hover:bg-white/5 transition-all duration-300 cursor-pointer select-none text-white"
            title="Close Menu"
          >
            <span className="material-symbols-outlined text-lg">
              close
            </span>
          </button>
        </div>

        {/* Drawer Navigation Links */}
        <nav className="flex flex-col gap-6 font-body-md text-[18px] font-medium">
          <Link
            className="text-white/60 hover:text-white transition-colors duration-300"
            to="/"
            onClick={() => {
              setIsMenuOpen(false);
              handleNavClick();
            }}
          >
            HOME
          </Link>
          <NavLink
            className={({ isActive }) => `transition-colors duration-300 ${isActive ? 'text-white font-semibold' : 'text-white/60 hover:text-white'}`}
            to="/team"
            onClick={() => {
              setIsMenuOpen(false);
              handleNavClick();
            }}
          >
            OUR TEAM
          </NavLink>
          <NavLink
            className={({ isActive }) => `transition-colors duration-300 ${isActive ? 'text-white font-semibold' : 'text-white/60 hover:text-white'}`}
            to="/events"
            onClick={() => {
              setIsMenuOpen(false);
              handleNavClick();
            }}
          >
            EVENTS
          </NavLink>
        </nav>

        {/* Drawer Actions — JOIN US CTA */}
        <div className="mt-auto pt-6 border-t border-white/10 flex flex-col gap-4">
          <a
            href="mailto:cbncc.club@nsuniv.ac.in"
            onClick={() => setIsMenuOpen(false)}
            className="w-full justify-center px-6 py-3 border border-white rounded-full font-body-md text-[14px] font-semibold text-white hover:bg-white hover:text-[#0d1117] transition-all duration-300 flex items-center gap-2 group cursor-pointer shadow-sm text-center"
            title="Email us at cbncc.club@nsuniv.ac.in"
          >
            <span>JOIN US</span>
            <span className="material-symbols-outlined text-sm group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" data-icon="north_east">
              north_east
            </span>
          </a>
        </div>
      </div>
    </>
  );
}
