import React, { useState } from 'react';
import { ArrowUpRight, FileSpreadsheet, ShieldCheck, CheckCircle2, AlertTriangle, Layers, Play } from 'lucide-react';

interface HeroProps {
  onRequestDiagnostic: () => void;
  onOpenFramework: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onRequestDiagnostic,
  onOpenFramework,
}) => {
  const [simulationMode, setSimulationMode] = useState<'governed' | 'fragmented'>('governed');
  const [activeTab, setActiveTab] = useState<'visual' | 'simulator'>('visual');

  return (
    <section id="hero" className="relative pt-10 pb-16 lg:pt-16 lg:pb-20 border-b border-slate-200/90 overflow-hidden bg-[#FAFAFD] bg-light-architect-grid">
      {/* Soft Lilac & Lavender ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[450px] bg-gradient-to-b from-purple-200/35 via-violet-100/25 to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Executive Proposition (Tight, Punchy, Not Wordy) */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Contextual Kicker */}
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-violet-700 font-semibold mb-4">
              <span>Executive Advisory</span>
              <span className="text-slate-300">/</span>
              <span>Target Operating Models</span>
              <span className="text-slate-300">/</span>
              <span>$10M–$150M ARR</span>
            </div>

            {/* Primary Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-slate-900 leading-[1.08] mb-5 font-heading text-balance">
              Strategy is only valuable when it moves.
            </h1>

            {/* Punchy Lead Copy */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal mb-8 max-w-xl">
              We build systems, not slides. Lyra Nova serves founders, COOs, and boards as an embedded strategic operator—connecting target operating models, PMO cadences, and responsible AI to turn ambition into disciplined execution.
            </p>

            {/* Primary & Secondary Action Block */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-8">
              <button
                onClick={onRequestDiagnostic}
                className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-white bg-violet-700 hover:bg-violet-800 rounded-md transition-all duration-150 shadow-sm hover:shadow cursor-pointer whitespace-nowrap"
              >
                <span>Request an Operational Diagnostic</span>
                <ArrowUpRight className="w-4 h-4 text-violet-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              <button
                onClick={onOpenFramework}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-semibold tracking-wider uppercase text-slate-700 bg-white hover:bg-violet-50 hover:text-violet-900 border border-slate-200 rounded-md transition-colors duration-150 shadow-2xs cursor-pointer whitespace-nowrap"
              >
                <FileSpreadsheet className="w-4 h-4 text-violet-600" />
                <span>Review Framework</span>
              </button>
            </div>

            {/* Trust Markers */}
            <div className="pt-5 border-t border-slate-200/80 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-violet-600 shrink-0" />
                <span className="font-medium text-slate-700">Board-level discretion & NDAs</span>
              </div>
              <span className="text-slate-300 hidden sm:inline">·</span>
              <div>2–3 week initial Clarity Sprint</div>
              <span className="text-slate-300 hidden sm:inline">·</span>
              <div>Founder & COO partnership</div>
            </div>
          </div>

          {/* Right Column: Visual Architecture + Interactive Simulator */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl border border-slate-200/90 bg-white shadow-xl shadow-purple-900/5 overflow-hidden">
              {/* Header with View Tabs */}
              <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-[#FAFAFD]">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-violet-600 animate-pulse" />
                  <span className="font-mono text-xs font-semibold text-slate-800 uppercase tracking-wide">
                    Strategy to Execution
                  </span>
                </div>

                <div className="flex items-center p-0.5 bg-slate-100 rounded-md border border-slate-200">
                  <button
                    onClick={() => setActiveTab('visual')}
                    className={`px-3 py-1 text-xs font-medium rounded transition-all cursor-pointer ${
                      activeTab === 'visual'
                        ? 'bg-white text-violet-900 shadow-2xs font-semibold'
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    Visual Model
                  </button>
                  <button
                    onClick={() => setActiveTab('simulator')}
                    className={`px-3 py-1 text-xs font-medium rounded transition-all cursor-pointer ${
                      activeTab === 'simulator'
                        ? 'bg-white text-violet-900 shadow-2xs font-semibold'
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    Live Simulator
                  </button>
                </div>
              </div>

              {/* Tab 1: High-Resolution Architectural Visual */}
              {activeTab === 'visual' ? (
                <div className="relative group">
                  <div className="h-[340px] sm:h-[380px] w-full overflow-hidden bg-slate-950 relative">
                    <img
                      src="/strategy-to-execution.png"
                      alt="Strategy to Execution Architecture"
                      className="w-full h-full object-cover object-center transform transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                    
                    {/* Floating Tactical Overlay Badges */}
                    <div className="absolute top-4 left-4 p-2.5 rounded-lg bg-white/95 backdrop-blur-md border border-white/40 shadow-lg max-w-[240px]">
                      <div className="text-[10px] font-mono text-violet-700 uppercase font-bold">
                        Target Operating Model
                      </div>
                      <div className="text-xs font-semibold text-slate-900 mt-0.5">
                        Structured governance meets automated middle-office.
                      </div>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between p-3 rounded-lg bg-slate-900/90 backdrop-blur-md border border-slate-700 text-white text-xs">
                      <div className="flex items-center gap-2">
                        <Layers className="w-4 h-4 text-violet-400" />
                        <span className="font-medium">Execution Velocity: <strong className="text-violet-300">4.2× Acceleration</strong></span>
                      </div>
                      <button
                        onClick={() => setActiveTab('simulator')}
                        className="flex items-center gap-1 text-[11px] font-mono text-violet-300 hover:text-white underline underline-offset-2 cursor-pointer"
                      >
                        <Play className="w-3 h-3" />
                        <span>Run simulation</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                /* Tab 2: Interactive Live Operating Simulator */
                <div className="p-5">
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                    <span className="text-xs font-mono uppercase text-slate-500">Mode:</span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setSimulationMode('governed')}
                        className={`px-2.5 py-1 text-[11px] font-semibold rounded cursor-pointer ${
                          simulationMode === 'governed'
                            ? 'bg-violet-100 text-violet-900 border border-violet-300'
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        Lyra Nova Ops-OS
                      </button>
                      <button
                        onClick={() => setSimulationMode('fragmented')}
                        className={`px-2.5 py-1 text-[11px] font-semibold rounded cursor-pointer ${
                          simulationMode === 'fragmented'
                            ? 'bg-rose-100 text-rose-900 border border-rose-300'
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        Legacy Chaos
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className={`p-3 rounded-lg border text-xs flex items-center justify-between ${
                      simulationMode === 'governed' ? 'bg-violet-50/80 border-violet-200' : 'bg-rose-50 border-rose-200'
                    }`}>
                      <div>
                        <div className="font-bold text-slate-900">01. Intake Pipeline</div>
                        <div className="text-[11px] text-slate-600 mt-0.5">
                          {simulationMode === 'governed' ? 'Automated schema extraction & parser' : 'Lost in email threads & PDFs'}
                        </div>
                      </div>
                      <span className="font-mono text-[11px] font-bold text-violet-800">
                        {simulationMode === 'governed' ? '< 3 sec' : '4–6 Days'}
                      </span>
                    </div>

                    <div className={`p-3 rounded-lg border text-xs flex items-center justify-between ${
                      simulationMode === 'governed' ? 'bg-violet-50/80 border-violet-200' : 'bg-rose-50 border-rose-200'
                    }`}>
                      <div>
                        <div className="font-bold text-slate-900">02. Verification Gate</div>
                        <div className="text-[11px] text-slate-600 mt-0.5">
                          {simulationMode === 'governed' ? 'Human-in-the-loop exception review' : 'No validation; billing errors propagate'}
                        </div>
                      </div>
                      <span className="font-mono text-[11px] font-bold text-violet-800">
                        {simulationMode === 'governed' ? '99.4% Acc.' : 'High Error'}
                      </span>
                    </div>

                    <div className={`p-3 rounded-lg border text-xs flex items-center justify-between ${
                      simulationMode === 'governed' ? 'bg-violet-50/80 border-violet-200' : 'bg-rose-50 border-rose-200'
                    }`}>
                      <div>
                        <div className="font-bold text-slate-900">03. Board Telemetry</div>
                        <div className="text-[11px] text-slate-600 mt-0.5">
                          {simulationMode === 'governed' ? 'Real-time single source of truth' : 'Delayed reports assembled on Day 24'}
                        </div>
                      </div>
                      <span className="font-mono text-[11px] font-bold text-emerald-700">
                        {simulationMode === 'governed' ? 'Day 4 Close' : 'Day 24'}
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-500">TURNAROUND BENCHMARK:</span>
                    <span className="text-violet-800 font-bold">
                      {simulationMode === 'governed' ? '8 DAYS (↓77% REDUCTION)' : '35 DAYS (STALLED)'}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width Quantitative Rigor Row */}
        <div className="mt-14 pt-8 border-t border-slate-200/90">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
              <div className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 tabular-nums mb-1">
                68%
              </div>
              <div className="text-xs text-slate-600 leading-snug">
                Scale-ups stall at $15M–$50M ARR due to middle-office coordination friction.
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
              <div className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 tabular-nums mb-1">
                2–3 Wks
              </div>
              <div className="text-xs text-slate-600 leading-snug">
                Operational Clarity Sprint duration to diagnose root bottlenecks.
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
              <div className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 tabular-nums mb-1">
                4.2×
              </div>
              <div className="text-xs text-slate-600 leading-snug">
                Faster execution velocity when operating model precedes tooling.
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
              <div className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 tabular-nums mb-1">
                C$25k–45k
              </div>
              <div className="text-xs text-slate-600 leading-snug">
                Fixed-scope Target Operating System build with full handover.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
