import React, { useState, useEffect } from 'react';
import { ArrowUpRight, FileSpreadsheet, ShieldCheck, Layers, Play, RotateCcw, CheckCircle2, AlertTriangle, Cpu, Workflow } from 'lucide-react';

interface HeroProps {
  onRequestDiagnostic: () => void;
  onOpenFramework: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onRequestDiagnostic,
  onOpenFramework,
}) => {
  const [activeTab, setActiveTab] = useState<'visual' | 'simulator'>('visual');
  const [simulationMode, setSimulationMode] = useState<'governed' | 'fragmented'>('governed');
  const [simStep, setSimStep] = useState<number>(1);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [processedCount, setProcessedCount] = useState<number>(342);

  // Animated pipeline runner
  useEffect(() => {
    let timer: any;
    if (isRunning) {
      timer = setInterval(() => {
        setSimStep((prev) => {
          if (prev >= 4) {
            setIsRunning(false);
            return 4;
          }
          return prev + 1;
        });
        setProcessedCount((prev) => prev + (simulationMode === 'governed' ? 45 : 3));
      }, 900);
    }
    return () => clearInterval(timer);
  }, [isRunning, simulationMode]);

  const handleStartSim = (mode: 'governed' | 'fragmented') => {
    setSimulationMode(mode);
    setSimStep(1);
    setIsRunning(true);
  };

  const simStages = [
    {
      step: 1,
      title: '01. Ingestion',
      governed: 'Auto-parsed in 0.4s via schema parser',
      fragmented: 'Lost in email attachments & unlinked PDFs',
      govStatus: 'VERIFIED',
      fragStatus: 'DELAYED 4 DAYS',
    },
    {
      step: 2,
      title: '02. Audit Gate',
      governed: 'Human-in-the-loop review for exceptions only',
      fragmented: 'Zero validation; errors pass unnoticed',
      govStatus: '99.4% ACCURACY',
      fragStatus: 'HIGH REWORK',
    },
    {
      step: 3,
      title: '03. Delivery PMO',
      governed: 'Single-threaded RACI; weekly 45m cadence',
      fragmented: 'Founder routed every decision manually',
      govStatus: '8-DAY TURNAROUND',
      fragStatus: '35-DAY BOTTLENECK',
    },
    {
      step: 4,
      title: '04. Board Telemetry',
      governed: 'Real-time trailing EBITDA & WIP ledger',
      fragmented: 'Contradictory spreadsheets closed on Day 24',
      govStatus: 'DAY 4 CLOSE',
      fragStatus: 'DAY 24 CLOSE',
    },
  ];

  return (
    <section id="hero" className="relative pt-10 pb-16 lg:pt-16 lg:pb-20 border-b border-slate-200/90 overflow-hidden bg-[#FAFAFD] bg-light-architect-grid">
      {/* Soft Lilac & Lavender ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[450px] bg-gradient-to-b from-purple-200/35 via-violet-100/25 to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Executive Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Contextual Kicker */}
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-violet-700 font-bold mb-4">
              <span>Executive Advisory</span>
              <span className="text-slate-300">/</span>
              <span>Target Operating Models</span>
              <span className="text-slate-300">/</span>
              <span>$10M–$150M ARR</span>
            </div>

            {/* Primary Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-slate-900 leading-[1.08] mb-5 font-heading text-balance">
              Strategy is only valuable when it moves.
            </h1>

            {/* Punchy Lead Copy */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal mb-8 max-w-xl">
              We build systems, not slides. Lyra Nova serves founders, COOs, and boards as an embedded strategic operator—connecting target operating models, PMO cadences, and responsible AI to turn ambition into disciplined execution.
            </p>

            {/* High-Impact CTA Block - Resilient Layout (Zero Clipping) */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <button
                onClick={onRequestDiagnostic}
                className="group relative inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs font-bold tracking-wider uppercase text-white bg-gradient-to-r from-violet-700 via-purple-700 to-indigo-700 hover:from-violet-800 hover:to-indigo-800 rounded-xl shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer whitespace-nowrap border border-violet-400/30"
              >
                <span>Request Operational Diagnostic</span>
                <span className="text-[10px] font-mono font-normal bg-white/20 text-white px-2 py-0.5 rounded-full">2–3 Wks</span>
                <ArrowUpRight className="w-4 h-4 text-violet-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              <button
                onClick={onOpenFramework}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-bold tracking-wider uppercase text-slate-800 bg-white hover:bg-violet-50 hover:text-violet-900 border border-slate-300 rounded-xl transition-all duration-150 shadow-xs hover:border-violet-300 cursor-pointer whitespace-nowrap shrink-0"
              >
                <FileSpreadsheet className="w-4 h-4 text-violet-600" />
                <span>Review Framework</span>
              </button>
            </div>

            {/* Trust Markers */}
            <div className="pt-5 border-t border-slate-200/80 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-violet-600 shrink-0" />
                <span className="font-semibold text-slate-800">Board-level discretion & NDAs</span>
              </div>
              <span className="text-slate-300 hidden sm:inline">·</span>
              <div>2–3 week initial Clarity Sprint</div>
              <span className="text-slate-300 hidden sm:inline">·</span>
              <div>Direct Founder & COO partnership</div>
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
                    Interactive Simulator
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
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-violet-600 hover:bg-violet-500 text-[11px] font-mono font-semibold text-white transition-colors cursor-pointer"
                      >
                        <Play className="w-3 h-3" />
                        <span>Launch Simulator</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                /* Tab 2: Crystal-Clear Animated Operational Simulator */
                <div className="p-5">
                  {/* How it works explanation with interactive guide toggle */}
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 mb-3 text-xs">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 font-semibold text-slate-800">
                        <Cpu className="w-3.5 h-3.5 text-violet-600" />
                        <span>How the Simulator Works</span>
                      </div>
                      <span className="font-mono text-[10px] text-violet-700 bg-violet-100 font-bold px-2 py-0.5 rounded-full">
                        INTERACTIVE PIPELINE
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                      Models real-time operational transaction flow in a $10M–$150M company. Switch between <strong>Lyra Nova Ops-OS</strong> (governed automated routing) and <strong>Legacy Chaos</strong> (untracked spreadsheets), then click <strong>Run Pipeline</strong> to watch the 4 stages execute live.
                    </p>
                  </div>

                  {/* Mode Selector and Run Controls */}
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleStartSim('governed')}
                        className={`px-3 py-1.5 text-xs font-bold rounded-lg cursor-pointer transition-all ${
                          simulationMode === 'governed'
                            ? 'bg-violet-700 text-white shadow-xs'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        Lyra Nova Ops-OS
                      </button>
                      <button
                        onClick={() => handleStartSim('fragmented')}
                        className={`px-3 py-1.5 text-xs font-bold rounded-lg cursor-pointer transition-all ${
                          simulationMode === 'fragmented'
                            ? 'bg-rose-700 text-white shadow-xs'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        Legacy Chaos
                      </button>
                    </div>

                    <button
                      onClick={() => handleStartSim(simulationMode)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-mono font-semibold cursor-pointer shadow-2xs"
                    >
                      {isRunning ? <RotateCcw className="w-3 h-3 animate-spin" /> : <Play className="w-3 h-3 text-emerald-400" />}
                      <span>{isRunning ? 'Simulating...' : 'Run Pipeline'}</span>
                    </button>
                  </div>

                  {/* 4 Pipeline Stages with Live Progress */}
                  <div className="space-y-2 mb-4">
                    {simStages.map((stage) => {
                      const isPassed = simStep >= stage.step;
                      const isCurrent = simStep === stage.step;
                      return (
                        <div
                          key={stage.step}
                          className={`p-3 rounded-xl border text-xs transition-all ${
                            isCurrent
                              ? simulationMode === 'governed'
                                ? 'bg-violet-50/90 border-violet-400 shadow-xs'
                                : 'bg-rose-50/90 border-rose-300 shadow-xs'
                              : isPassed
                              ? 'bg-white border-slate-200'
                              : 'bg-slate-50/60 border-slate-100 opacity-60'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-2">
                              <span className={`w-2 h-2 rounded-full ${isPassed ? (simulationMode === 'governed' ? 'bg-violet-600' : 'bg-rose-600') : 'bg-slate-300'}`} />
                              <span className="font-bold font-heading text-slate-900">{stage.title}</span>
                            </div>
                            <span className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded ${
                              simulationMode === 'governed' ? 'bg-violet-100 text-violet-800' : 'bg-rose-100 text-rose-800'
                            }`}>
                              {simulationMode === 'governed' ? stage.govStatus : stage.fragStatus}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-600">
                            {simulationMode === 'governed' ? stage.governed : stage.fragmented}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Live Telemetry Summary */}
                  <div className="p-3 rounded-lg bg-slate-900 text-white flex items-center justify-between text-xs font-mono">
                    <div>
                      <span className="text-slate-400 text-[10px] uppercase block">Processed In Simulation</span>
                      <span className="font-bold text-white text-sm tabular-nums">{processedCount} transactions</span>
                    </div>
                    <div className="text-right">
                      <span className="text-slate-400 text-[10px] uppercase block">Execution Velocity</span>
                      <span className={`font-bold text-sm ${simulationMode === 'governed' ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {simulationMode === 'governed' ? '4.2× Faster (8 Days)' : 'Delayed (35 Days)'}
                      </span>
                    </div>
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
