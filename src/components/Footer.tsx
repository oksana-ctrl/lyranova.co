import React from 'react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onRequestDiagnostic: () => void;
  onOpenFramework: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onRequestDiagnostic,
  onOpenFramework,
}) => {
  return (
    <footer className="border-t border-slate-200 bg-[#FAFAFD] text-slate-600 py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-200">
          {/* Brand Info with Original Logo */}
          <div className="md:col-span-5 space-y-4">
            <button
              onClick={() => onNavigate('hero')}
              className="block cursor-pointer text-left"
              aria-label="Lyra Nova Innovation Home"
            >
              <img 
                src="/lyra-nova-original.png" 
                alt="Lyra Nova Innovation" 
                className="h-12 w-auto object-contain"
              />
            </button>
            <p className="text-xs text-slate-600 max-w-sm leading-relaxed">
              Strategic operator, Fractional COO, and Target Operating Model architect for mid-market and scale-up companies ($10M–$150M ARR). Strategy is only valuable when it moves.
            </p>
            <div className="text-[11px] font-mono text-slate-400 font-semibold">
              BOARD-LEVEL DISCRETION · CANADA · GLOBAL OUTREACH
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="md:col-span-2 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-900 font-semibold">
              Capabilities
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('services')}
                  className="hover:text-violet-700 transition-colors cursor-pointer text-slate-600"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('positioning')}
                  className="hover:text-violet-700 transition-colors cursor-pointer text-slate-600"
                >
                  The Operator Model
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('blueprints')}
                  className="hover:text-violet-700 transition-colors cursor-pointer text-slate-600"
                >
                  System Blueprints
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('experience')}
                  className="hover:text-violet-700 transition-colors cursor-pointer text-slate-600"
                >
                  Partner Experience
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-900 font-semibold">
              Engagement
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('commercial')}
                  className="hover:text-violet-700 transition-colors cursor-pointer text-slate-600"
                >
                  Clarity Sprint (C$7.5k+)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('commercial')}
                  className="hover:text-violet-700 transition-colors cursor-pointer text-slate-600"
                >
                  Operating System Build
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('calculator')}
                  className="hover:text-violet-700 transition-colors cursor-pointer text-slate-600"
                >
                  Friction Calculator
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenFramework}
                  className="hover:text-violet-700 transition-colors cursor-pointer text-slate-600"
                >
                  Target Operating Framework
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-900 font-semibold">
              Executive Briefing
            </div>
            <p className="text-xs text-slate-600 leading-normal">
              Direct inquiries for board members, CEOs, and private equity operating partners.
            </p>
            <div className="pt-1">
              <button
                onClick={onRequestDiagnostic}
                className="w-full text-center px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-slate-900 hover:bg-violet-800 rounded-md transition-colors cursor-pointer shadow-xs"
              >
                Request Operational Diagnostic
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Lyra Nova Innovation. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span>Security & Governance</span>
            <span>Bilateral Non-Disclosure</span>
            <span>Data Sovereignty</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
