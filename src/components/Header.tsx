import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';

interface HeaderProps {
  onRequestDiagnostic: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onRequestDiagnostic }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogoClick = () => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Services', to: '/services' },
    { label: 'Selected Work', to: '/selected-work' },
    { label: 'Insights & Tools', to: '/insights-and-tools' },
    { label: 'About', to: '/about' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/90 bg-white/95 backdrop-blur-md shadow-xs">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-6 px-6 lg:px-10 h-20">
        {/* Brand Logo with Semantic Home Link */}
        <Link 
          to="/"
          onClick={handleLogoClick}
          className="flex items-center gap-3 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-md py-1"
          aria-label="Lyra Nova Innovation Home"
        >
          <img 
            src="/lyra-nova-original.png" 
            alt="Lyra Nova Innovation" 
            className="h-11 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
          />
        </Link>

        {/* Desktop Semantic Navigation */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `transition-colors duration-150 py-1 font-medium whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded ${
                  isActive
                    ? 'text-violet-800 font-semibold border-b-2 border-violet-700'
                    : 'text-slate-600 hover:text-violet-700'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Primary Call to Action Button */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <button
            onClick={onRequestDiagnostic}
            className="group relative inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold tracking-wide uppercase text-white bg-gradient-to-r from-violet-700 via-purple-700 to-indigo-700 hover:from-violet-800 hover:to-indigo-800 rounded-xl shadow-md shadow-violet-500/20 hover:shadow-lg hover:shadow-violet-500/35 hover:scale-[1.01] active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 border border-violet-400/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
          >
            <span>Request an Operational Diagnostic</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-violet-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-6 py-5 shadow-lg animate-in fade-in duration-150">
          <nav className="flex flex-col gap-3 text-base">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `py-2 px-3 rounded-lg font-medium transition-colors ${
                    isActive
                      ? 'bg-violet-50 text-violet-900 font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 pt-4 border-t border-slate-100">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onRequestDiagnostic();
              }}
              className="w-full text-center px-5 py-3 text-xs font-bold tracking-wide uppercase text-white bg-gradient-to-r from-violet-700 to-indigo-700 rounded-xl shadow-md transition-all cursor-pointer"
            >
              Request an Operational Diagnostic
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
