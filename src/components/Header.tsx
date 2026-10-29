import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';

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

        {/* Zone 2: 5 single-line clean text navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
          <button 
            onClick={() => onNavigate('services')} 
            className="hover:text-violet-700 transition-colors duration-150 whitespace-nowrap shrink-0 text-left cursor-pointer"
          >
            Capabilities
          </button>
          <button 
            onClick={() => onNavigate('positioning')} 
            className="hover:text-violet-700 transition-colors duration-150 whitespace-nowrap shrink-0 text-left cursor-pointer"
          >
            Operator Model
          </button>
          <button 
            onClick={() => onNavigate('graphs')} 
            className="hover:text-violet-700 transition-colors duration-150 whitespace-nowrap shrink-0 text-left cursor-pointer"
          >
            Executive Graphs
          </button>
          <button 
            onClick={() => onNavigate('blueprints')} 
            className="hover:text-violet-700 transition-colors duration-150 whitespace-nowrap shrink-0 text-left cursor-pointer"
          >
            Blueprints
          </button>
          <button 
            onClick={() => onNavigate('commercial')} 
            className="hover:text-violet-700 transition-colors duration-150 whitespace-nowrap shrink-0 text-left cursor-pointer"
          >
            Ways to Work
          </button>
        </nav>

        {/* Zone 3: 1 Highly Visible & Appealing Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onRequestDiagnostic}
            className="group relative inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold tracking-wide uppercase text-white bg-gradient-to-r from-violet-700 via-purple-700 to-violet-800 hover:from-violet-800 hover:to-purple-900 rounded-lg shadow-md shadow-violet-500/20 hover:shadow-lg hover:shadow-violet-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 border border-violet-400/30"
          >
            <span>Request Diagnostic</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-violet-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </header>
  );
};
