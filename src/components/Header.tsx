import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  onRequestDiagnostic: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onRequestDiagnostic, onNavigate }) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/90 bg-white/95 backdrop-blur-md transition-colors duration-150 shadow-xs">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-6 lg:px-10 h-20">
        {/* Zone 1: Original Brand Logo */}
        <button 
          onClick={() => onNavigate('hero')}
          className="flex items-center gap-3 text-left group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-md py-1"
          aria-label="Lyra Nova Innovation Home"
        >
          <img 
            src="/lyra-nova-original.png" 
            alt="Lyra Nova Innovation" 
            className="h-11 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
          />
        </button>

        {/* Zone 2: 4-5 single-line clean text navigation links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <button 
            onClick={() => onNavigate('services')} 
            className="hover:text-violet-700 transition-colors duration-150 whitespace-nowrap shrink-0 text-left cursor-pointer"
          >
            Services
          </button>
          <button 
            onClick={() => onNavigate('positioning')} 
            className="hover:text-violet-700 transition-colors duration-150 whitespace-nowrap shrink-0 text-left cursor-pointer"
          >
            Operator Model
          </button>
          <button 
            onClick={() => onNavigate('blueprints')} 
            className="hover:text-violet-700 transition-colors duration-150 whitespace-nowrap shrink-0 text-left cursor-pointer"
          >
            Blueprints
          </button>
          <button 
            onClick={() => onNavigate('experience')} 
            className="hover:text-violet-700 transition-colors duration-150 whitespace-nowrap shrink-0 text-left cursor-pointer"
          >
            Experience
          </button>
          <button 
            onClick={() => onNavigate('calculator')} 
            className="hover:text-violet-700 transition-colors duration-150 whitespace-nowrap shrink-0 text-left cursor-pointer"
          >
            Calculator
          </button>
          <button 
            onClick={() => onNavigate('commercial')} 
            className="hover:text-violet-700 transition-colors duration-150 whitespace-nowrap shrink-0 text-left cursor-pointer"
          >
            Ways to Work
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-4 shrink-0">
          <button
            onClick={onRequestDiagnostic}
            className="group inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-wide uppercase text-white bg-violet-700 hover:bg-violet-800 rounded-md transition-all duration-150 shadow-sm hover:shadow cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Request Diagnostic</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-violet-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </header>
  );
};
