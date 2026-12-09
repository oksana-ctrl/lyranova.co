import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onRequestDiagnostic: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onRequestDiagnostic }) => {
  return (
    <footer className="border-t border-slate-200 bg-[#FAFAFD] text-slate-600 py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-200">
          {/* Brand Info with Original Logo */}
          <div className="md:col-span-5 space-y-4">
            <Link 
              to="/"
              onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })}
              className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded"
              aria-label="Lyra Nova Innovation Home"
            >
              <img 
                src="/lyra-nova-original.png" 
                alt="Lyra Nova Innovation" 
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="text-xs text-slate-600 max-w-sm leading-relaxed">
              Lyra Nova helps leadership teams turn complexity into direction, and direction into accountable execution. We strengthen operating models, transformation delivery, and responsible AI adoption.
            </p>
            <div className="text-[11px] font-mono text-slate-500 font-medium">
              BOARD-LEVEL DISCRETION · CANADA · GLOBAL OUTREACH
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-2 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-900 font-bold">
              Navigation
            </div>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/" className="text-slate-600 hover:text-violet-700 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-600 hover:text-violet-700 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/selected-work" className="text-slate-600 hover:text-violet-700 transition-colors">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link to="/insights-and-tools" className="text-slate-600 hover:text-violet-700 transition-colors">
                  Insights & Tools
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-600 hover:text-violet-700 transition-colors">
                  About & Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Services Links */}
          <div className="md:col-span-2 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-900 font-bold">
              Services
            </div>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/services#operating-model" className="text-slate-600 hover:text-violet-700 transition-colors">
                  Operating Model & Governance
                </Link>
              </li>
              <li>
                <Link to="/services#transformation-pmo" className="text-slate-600 hover:text-violet-700 transition-colors">
                  Transformation & PMO
                </Link>
              </li>
              <li>
                <Link to="/services#responsible-ai" className="text-slate-600 hover:text-violet-700 transition-colors">
                  Responsible AI Enablement
                </Link>
              </li>
              <li>
                <Link to="/services#fractional-coo" className="text-slate-600 hover:text-violet-700 transition-colors">
                  Fractional COO Retainer
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Executive Inquiry */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-900 font-bold">
              Executive Inquiry
            </div>
            <p className="text-xs text-slate-600 leading-normal">
              Direct discussions with senior operating advisors for founders, COOs, and board leaders.
            </p>
            <div className="text-xs font-mono">
              <a 
                href="mailto:contact@lyranova.co" 
                className="text-violet-700 hover:text-violet-900 font-semibold transition-colors"
              >
                contact@lyranova.co
              </a>
            </div>
            <div className="pt-2">
              <button
                onClick={onRequestDiagnostic}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-slate-900 hover:bg-violet-800 rounded-lg transition-colors cursor-pointer shadow-xs"
              >
                <span>Request Diagnostic</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-300" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Metadata Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} Lyra Nova Innovation.</span>
            <span className="text-slate-300">·</span>
            <a 
              href="https://lyranova.co" 
              className="text-slate-600 hover:text-violet-700 font-medium transition-colors"
            >
              lyranova.co
            </a>
          </div>
          <div className="flex items-center gap-6">
            <span>Confidentiality & Discretion</span>
            <span>Data Sovereignty</span>
            <span>Bilateral Non-Disclosure</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
