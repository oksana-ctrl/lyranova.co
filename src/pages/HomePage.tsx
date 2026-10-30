import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowUpRight, ArrowRight, ShieldCheck, CheckCircle2, Compass, Layers, Bot, Clock, 
  Play, RotateCcw, Cpu, Sparkles, TrendingUp, AlertTriangle, Check 
} from 'lucide-react';
import { SeoMeta } from '../components/SeoMeta';

interface HomePageProps {
  onRequestDiagnostic: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onRequestDiagnostic }) => {
  // Hero Visual vs. Simulator State
  const [heroTab, setHeroTab] = useState<'visual' | 'simulator'>('visual');
  const [simMode, setSimMode] = useState<'governed' | 'fragmented'>('governed');
  const [simStep, setSimStep] = useState<number>(1);
  const [isSimRunning, setIsSimRunning] = useState<boolean>(false);
  const [processedCount, setProcessedCount] = useState<number>(342);

  // Animated pipeline runner
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (isSimRunning) {
      timer = setInterval(() => {
        setSimStep((prev) => {
          if (prev >= 4) {
            setIsSimRunning(false);
            return 4;
          }
          return prev + 1;
        });
        setProcessedCount((prev) => prev + (simMode === 'governed' ? 48 : 5));
      }, 950);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isSimRunning, simMode]);

  const handleStartSim = (mode: 'governed' | 'fragmented') => {
    setSimMode(mode);
    setSimStep(1);
    setIsSimRunning(true);
  };

  const simStages = [
    {
      step: 1,
      title: '01. Ingestion & Intake',
      governed: 'Automated schema validation; structured routing in <0.5s',
      fragmented: 'Unlinked PDFs & buried email attachments',
      govBadge: 'VERIFIED',
      fragBadge: 'DELAYED 4 DAYS',
    },
    {
      step: 2,
      title: '02. Quality & Audit Gate',
      governed: 'Human-in-the-loop review for exceptions only',
      fragmented: 'Zero validation; errors propagate unchecked',
      govBadge: '99.4% QUALITY',
      fragBadge: 'HIGH REWORK',
    },
    {
      step: 3,
      title: '03. Delivery PMO Cadence',
      governed: 'Single-threaded RACI; weekly 45m blocker removal',
      fragmented: 'Ad-hoc firefighting; executive bottlenecks',
      govBadge: '8-DAY CYCLE',
      fragBadge: '35-DAY BOTTLENECK',
    },
    {
      step: 4,
      title: '04. Leadership Telemetry',
      governed: 'Synchronized weekly WIP & accurate EBITDA visibility',
      fragmented: 'Contradictory spreadsheets; delayed monthly close',
      govBadge: 'DAY 4 CLOSE',
      fragBadge: 'DAY 24 CLOSE',
    },
  ];

  return (
    <>
      <SeoMeta
        title="Executive Advisory & Operating Systems"
        description="Lyra Nova helps leadership teams turn complexity into direction, and direction into accountable execution. We strengthen operating models, transformation delivery, and responsible AI adoption."
        canonicalPath="/"
      />

      {/* SECTION 1: HERO */}
      <section className="relative pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-slate-200/90 overflow-hidden bg-[#FAFAFD] bg-light-architect-grid">
        {/* Ambient violet aura */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[420px] bg-gradient-to-b from-purple-200/35 via-violet-100/20 to-transparent blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-violet-700 font-bold mb-4">
                <span>Executive Advisory</span>
                <span className="text-slate-300">/</span>
                <span>Operating Models</span>
                <span className="text-slate-300">/</span>
                <span>$10M-$150M ARR</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-slate-900 leading-[1.08] mb-5 font-heading text-balance">
                Strategy is only valuable when it moves.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal mb-8 max-w-xl">
                Lyra Nova helps leadership teams turn complexity into direction, and direction into accountable execution. We strengthen operating models, transformation delivery, and responsible AI adoption so strategy becomes measurable progress.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 mb-8">
                <button
                  onClick={onRequestDiagnostic}
                  className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs font-bold tracking-wider uppercase text-white bg-gradient-to-r from-violet-700 via-purple-700 to-indigo-700 hover:from-violet-800 hover:to-indigo-800 rounded-xl shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/35 hover:scale-[1.01] active:scale-[0.98] transition-all duration-200 cursor-pointer whitespace-nowrap border border-violet-400/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
                >
                  <span>Request an Operational Diagnostic</span>
                  <ArrowUpRight className="w-4 h-4 text-violet-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>

                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-bold tracking-wider uppercase text-slate-800 bg-white hover:bg-violet-50 hover:text-violet-900 border border-slate-300 rounded-xl transition-all duration-150 shadow-2xs hover:border-violet-300 cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                </Link>
              </div>

              {/* Timing & Discretion Indicator */}
              <div className="pt-5 border-t border-slate-200/80 flex flex-wrap items-center gap-y-2 gap-x-5 text-xs text-slate-500">
                <div className="flex items-center gap-1.5 font-medium text-slate-700">
                  <Clock className="w-4 h-4 text-violet-600 shrink-0" />
                  <span>Operational Diagnostic: 2-3 weeks</span>
                </div>
                <span className="text-slate-300 hidden sm:inline">·</span>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-violet-600 shrink-0" />
                  <span>Board-level discretion & NDAs</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Area: Architectural Visual & Interactive Simulator */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl border border-slate-200 bg-white shadow-xl shadow-purple-900/5 overflow-hidden transition-all">
                {/* Visual / Simulator Switcher Header */}
                <div className="flex items-center justify-between px-4 py-3 bg-[#FAFAFD] border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-violet-600 animate-pulse" />
                    <span className="font-mono text-xs font-semibold text-slate-800 uppercase tracking-wide">
                      Strategy to Execution Architecture
                    </span>
                  </div>

                  <div className="flex items-center p-0.5 bg-slate-100 rounded-lg border border-slate-200">
                    <button
                      type="button"
                      onClick={() => setHeroTab('visual')}
                      className={`px-3 py-1 text-xs font-medium rounded-md transition-all cursor-pointer ${
                        heroTab === 'visual'
                          ? 'bg-white text-violet-900 shadow-2xs font-bold'
                          : 'text-slate-500 hover:text-slate-900'
                      }`}
                    >
                      Visual Model
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeroTab('simulator')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-md transition-all cursor-pointer ${
                        heroTab === 'simulator'
                          ? 'bg-white text-violet-900 shadow-2xs font-bold'
                          : 'text-slate-500 hover:text-slate-900'
                      }`}
                    >
                      <Sparkles className="w-3 h-3 text-violet-600" />
                      <span>Live Simulator</span>
                    </button>
                  </div>
                </div>

                {/* TAB 1: VISUAL ARCHITECTURAL MODEL */}
                {heroTab === 'visual' && (
                  <div className="relative group">
                    <div className="h-[360px] sm:h-[400px] w-full overflow-hidden bg-slate-950 relative">
                      <img
                        src="/strategy-to-execution.png"
                        alt="Strategy to Execution Target Operating Model Architecture"
                        className="w-full h-full object-cover object-center transform transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                      
                      {/* Floating Informational Callout */}
                      <div className="absolute top-4 left-4 p-3 rounded-xl bg-white/95 backdrop-blur-md border border-white/60 shadow-lg max-w-[260px]">
                        <div className="text-[10px] font-mono text-violet-700 uppercase font-bold tracking-wider">
                          Target Operating Model
                        </div>
                        <div className="text-xs font-semibold text-slate-900 mt-0.5 leading-snug">
                          Structured governance meets connected and controlled operations.
                        </div>
                      </div>

                      {/* Interactive Bottom Bar */}
                      <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-slate-900/90 backdrop-blur-md border border-slate-700 text-white flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <Layers className="w-4 h-4 text-violet-400" />
                          <span className="font-medium text-slate-200">Execution Velocity Pipeline</span>
                        </div>
                        <button
                          onClick={() => setHeroTab('simulator')}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white font-mono text-[11px] font-bold transition-all cursor-pointer shadow-sm"
                        >
                          <Play className="w-3 h-3 fill-white" />
                          <span>Run Live Simulator</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 2: INTERACTIVE OPERATING SIMULATOR */}
                {heroTab === 'simulator' && (
                  <div className="p-5 bg-white">
                    {/* Explanatory Banner */}
                    <div className="p-3 rounded-xl bg-violet-50/70 border border-violet-100 mb-4 text-xs">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-1.5 font-bold text-violet-950">
                          <Cpu className="w-3.5 h-3.5 text-violet-700" />
                          <span>Operating Pipeline Simulator</span>
                        </div>
                        <span className="font-mono text-[10px] uppercase font-bold text-violet-700 bg-violet-100 px-2 py-0.5 rounded-full">
                          Interactive
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 leading-relaxed">
                        Compare throughput between <strong>Lyra Nova Ops-OS</strong> and <strong>Fragmented Operations</strong>. Click <strong>Run Pipeline</strong> to watch the 4 stages execute.
                      </p>
                    </div>

                    {/* Mode Selector and Controls */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleStartSim('governed')}
                          className={`px-3 py-1.5 text-xs font-bold rounded-lg cursor-pointer transition-all ${
                            simMode === 'governed'
                              ? 'bg-violet-700 text-white shadow-xs'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          Lyra Nova Ops-OS
                        </button>
                        <button
                          type="button"
                          onClick={() => handleStartSim('fragmented')}
                          className={`px-3 py-1.5 text-xs font-bold rounded-lg cursor-pointer transition-all ${
                            simMode === 'fragmented'
                              ? 'bg-rose-700 text-white shadow-xs'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          Fragmented State
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleStartSim(simMode)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-mono font-bold cursor-pointer transition-all shadow-xs"
                      >
                        {isSimRunning ? (
                          <RotateCcw className="w-3.5 h-3.5 animate-spin text-violet-300" />
                        ) : (
                          <Play className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" />
                        )}
                        <span>{isSimRunning ? 'Executing...' : simStep >= 4 ? 'Re-run Pipeline' : 'Run Pipeline'}</span>
                      </button>
                    </div>

                    {/* Animated Step Progress Bar */}
                    <div className="mb-3 space-y-1">
                      <div className="flex justify-between text-[10px] font-mono text-slate-500">
                        <span>Pipeline Execution Progress</span>
                        <span className="font-bold text-violet-700">Stage {simStep} of 4 ({simStep * 25}%)</span>
                      </div>
                      <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-500 ${
                            simMode === 'governed' 
                              ? 'bg-gradient-to-r from-violet-600 to-indigo-600' 
                              : 'bg-rose-500'
                          }`}
                          style={{ width: `${simStep * 25}%` }}
                        />
                      </div>
                    </div>

                    {/* 4 Pipeline Stages (Interactive Clickable) */}
                    <div className="space-y-2 mb-4">
                      {simStages.map((stage) => {
                        const isCurrent = simStep === stage.step;
                        const isPassed = simStep >= stage.step;
                        return (
                          <div
                            key={stage.step}
                            onClick={() => {
                              setSimStep(stage.step);
                              setIsSimRunning(false);
                            }}
                            className={`p-2.5 rounded-xl border text-xs transition-all cursor-pointer hover:border-violet-300 ${
                              isCurrent
                                ? simMode === 'governed'
                                  ? 'bg-violet-50/90 border-violet-400 shadow-2xs ring-1 ring-violet-200'
                                  : 'bg-rose-50/90 border-rose-300 shadow-2xs ring-1 ring-rose-200'
                                : isPassed
                                ? 'bg-white border-slate-200'
                                : 'bg-slate-50/50 border-slate-100 opacity-60'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <div className="flex items-center gap-2">
                                <span
                                  className={`w-2 h-2 rounded-full transition-colors ${
                                    isPassed
                                      ? simMode === 'governed'
                                        ? 'bg-violet-600'
                                        : 'bg-rose-600'
                                      : 'bg-slate-300'
                                  }`}
                                />
                                <span className="font-bold font-heading text-slate-900 text-xs">
                                  {stage.title}
                                </span>
                              </div>
                              <span
                                className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded ${
                                  simMode === 'governed'
                                    ? 'bg-violet-100 text-violet-800'
                                    : 'bg-rose-100 text-rose-800'
                                }`}
                              >
                                {simMode === 'governed' ? stage.govBadge : stage.fragBadge}
                              </span>
                            </div>
                            <div className="text-[11px] text-slate-600 pl-4">
                              {simMode === 'governed' ? stage.governed : stage.fragmented}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Simulator Telemetry Footer */}
                    <div className="p-3 rounded-xl bg-slate-900 text-white flex items-center justify-between text-xs font-mono">
                      <div>
                        <span className="text-slate-400 text-[10px] uppercase block">Processed Throughput</span>
                        <span className="font-bold text-white text-sm tabular-nums">
                          {processedCount} units ({simMode === 'governed' ? '+48/sec' : '+5/sec'})
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-slate-400 text-[10px] uppercase block">Turnaround Benchmark</span>
                        <span
                          className={`font-bold text-sm ${
                            simMode === 'governed' ? 'text-emerald-400' : 'text-rose-400'
                          }`}
                        >
                          {simMode === 'governed' ? '8-Day Delivery' : '35-Day Drag'}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE PROBLEM WE SOLVE */}
      <section className="py-16 lg:py-24 border-b border-slate-200/90 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="text-xs font-mono uppercase tracking-widest text-violet-700 font-bold mb-3">
              Operating Reality
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-slate-900 tracking-tight leading-tight mb-5">
              When growth creates complexity, execution begins to slow.
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              As organizations scale, operational friction quietly builds. Unclear ownership, disconnected reporting, competing priorities, and manual cross-functional coordination slow delivery down. Strategic goals become diluted across fragmented initiatives, while ad-hoc AI tools create confusion rather than velocity. Without a structured operating model and disciplined delivery rhythms, leadership teams spend their energy resolving internal bottlenecks rather than advancing their core strategy.
            </p>
          </div>

          {/* Visual Comparison Graphic: Fragmented Friction vs. Governed Operating System */}
          <div className="grid md:grid-cols-2 gap-6 pt-4">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-rose-100 flex items-center justify-center text-rose-700">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <h3 className="font-bold font-heading text-slate-900 text-sm">
                  The Fragmented Trap
                </h3>
              </div>
              <ul className="space-y-2.5 text-xs text-slate-600">
                <li className="flex items-start gap-2">
                  <span className="text-rose-500 font-bold font-mono">✕</span>
                  <span>Ambiguous ownership leads to unowned tasks and finger-pointing</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-500 font-bold font-mono">✕</span>
                  <span>Disparate spreadsheets conceal delayed customer delivery</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-500 font-bold font-mono">✕</span>
                  <span>Executive firefighting crowds out strategic growth initiatives</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-violet-50/70 border border-violet-200">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center text-white">
                  <Check className="w-4 h-4" />
                </div>
                <h3 className="font-bold font-heading text-violet-950 text-sm">
                  The Governed Operating Model
                </h3>
              </div>
              <ul className="space-y-2.5 text-xs text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-violet-700 font-bold font-mono">✓</span>
                  <span>Single-threaded RACI matrices clarify explicit decision rights</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-violet-700 font-bold font-mono">✓</span>
                  <span>Weekly 45-minute PMO delivery cadences resolve blockers systematically</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-violet-700 font-bold font-mono">✓</span>
                  <span>Responsible AI and connected workflows eliminate manual document drag</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: THREE CORE SERVICES WITH VISUAL PHOTOGRAPHY */}
      <section className="py-16 lg:py-24 border-b border-slate-200/90 bg-[#FAFAFD]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-12">
            <div className="text-xs font-mono uppercase tracking-widest text-violet-700 font-bold mb-2">
              Core Capabilities
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-slate-900 tracking-tight">
              Three core pillars of operational leadership.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Service Card 1 */}
            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between shadow-2xs hover:border-violet-300 hover:shadow-lg transition-all duration-300 group">
              <div>
                {/* Visual Image Header */}
                <div className="h-44 w-full relative overflow-hidden bg-slate-900">
                  <img
                    src="/leadership-transformation.png"
                    alt="Operating Model & Governance"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                  <div className="absolute bottom-3 left-4">
                    <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-violet-300 bg-slate-900/80 px-2 py-0.5 rounded border border-violet-500/30">
                      01. Operating Model
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold font-heading text-slate-900 mb-2">
                    Operating Model & Governance
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-5">
                    Clarify decision rights, accountability, governance, KPIs, and leadership visibility.
                  </p>

                  <div className="space-y-2.5 pt-4 border-t border-slate-100 text-xs text-slate-700">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                      <span>Clear decision rights and RACI governance</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                      <span>Synchronized executive reporting and metrics</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                      <span>Target Operating Model aligned with growth strategy</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <Link
                  to="/services#operating-model"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 hover:text-violet-900 transition-colors pt-2 group-hover:translate-x-1 duration-150"
                >
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Service Card 2 */}
            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between shadow-2xs hover:border-violet-300 hover:shadow-lg transition-all duration-300 group">
              <div>
                {/* Visual Image Header */}
                <div className="h-44 w-full relative overflow-hidden bg-slate-900">
                  <img
                    src="/complex-delivery.png"
                    alt="Transformation, PMO & Delivery"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                  <div className="absolute bottom-3 left-4">
                    <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-violet-300 bg-slate-900/80 px-2 py-0.5 rounded border border-violet-500/30">
                      02. PMO & Delivery
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold font-heading text-slate-900 mb-2">
                    Transformation, PMO & Delivery
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-5">
                    Create practical delivery rhythms, portfolio visibility, escalation paths, and disciplined execution.
                  </p>

                  <div className="space-y-2.5 pt-4 border-t border-slate-100 text-xs text-slate-700">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                      <span>Structured weekly delivery and PMO rhythms</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                      <span>Clear escalation thresholds and blocker removal</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                      <span>14-day rolling sprint execution guardrails</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <Link
                  to="/services#transformation-pmo"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 hover:text-violet-900 transition-colors pt-2 group-hover:translate-x-1 duration-150"
                >
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Service Card 3 */}
            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between shadow-2xs hover:border-violet-300 hover:shadow-lg transition-all duration-300 group">
              <div>
                {/* Visual Image Header */}
                <div className="h-44 w-full relative overflow-hidden bg-slate-900">
                  <img
                    src="/responsible-ai-operations.png"
                    alt="Responsible AI & Operational Enablement"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                  <div className="absolute bottom-3 left-4">
                    <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-violet-300 bg-slate-900/80 px-2 py-0.5 rounded border border-violet-500/30">
                      03. Responsible AI
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold font-heading text-slate-900 mb-2">
                    Responsible AI & Operational Enablement
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-5">
                    Identify valuable AI opportunities, redesign workflows, and introduce proportionate governance and human oversight.
                  </p>

                  <div className="space-y-2.5 pt-4 border-t border-slate-100 text-xs text-slate-700">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                      <span>High-value workflow automation & schema parsing</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                      <span>Human-in-the-loop review gates for quality assurance</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                      <span>Seamless integration across operational tools</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <Link
                  to="/services#responsible-ai"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 hover:text-violet-900 transition-colors pt-2 group-hover:translate-x-1 duration-150"
                >
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: HOW WE WORK (VISUAL 3-STAGE PIPELINE) */}
      <section className="py-16 lg:py-24 border-b border-slate-200/90 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-xs font-mono uppercase tracking-widest text-violet-700 font-bold mb-2">
              Delivery Methodology
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-slate-900 tracking-tight">
              A disciplined, three-stage approach.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Step 1 */}
            <div className="p-7 rounded-2xl border border-slate-200 bg-[#FAFAFD] relative hover:border-violet-300 transition-all hover:shadow-md group">
              <div className="flex items-center justify-between mb-4">
                <span className="w-8 h-8 rounded-full bg-violet-100 text-violet-700 font-mono text-xs font-bold flex items-center justify-center">
                  01
                </span>
                <span className="text-[11px] font-mono text-slate-400">2-3 WEEKS</span>
              </div>
              <h3 className="text-xl font-bold font-heading text-slate-900 mb-3 group-hover:text-violet-700 transition-colors">
                Diagnose
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Identify the operating friction, unclear ownership, delivery risks, and highest-value opportunities across leadership and delivery teams.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-7 rounded-2xl border border-slate-200 bg-[#FAFAFD] relative hover:border-violet-300 transition-all hover:shadow-md group">
              <div className="flex items-center justify-between mb-4">
                <span className="w-8 h-8 rounded-full bg-violet-100 text-violet-700 font-mono text-xs font-bold flex items-center justify-center">
                  02
                </span>
                <span className="text-[11px] font-mono text-slate-400">4-6 WEEKS</span>
              </div>
              <h3 className="text-xl font-bold font-heading text-slate-900 mb-3 group-hover:text-violet-700 transition-colors">
                Design
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Define the operating model, governance structure, connected workflows, performance measures, and implementation roadmap.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-7 rounded-2xl border-2 border-violet-400 bg-gradient-to-b from-violet-50/70 to-white relative shadow-sm hover:shadow-md transition-all group">
              <div className="flex items-center justify-between mb-4">
                <span className="w-8 h-8 rounded-full bg-violet-700 text-white font-mono text-xs font-bold flex items-center justify-center">
                  03
                </span>
                <span className="text-[11px] font-mono text-violet-700 font-bold">SUSTAINABLE</span>
              </div>
              <h3 className="text-xl font-bold font-heading text-slate-900 mb-3 group-hover:text-violet-700 transition-colors">
                Implement
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Work alongside leadership and teams to establish the new operating rhythm and make the change sustainable and client-owned.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: SELECTED PROOF WITH VISUAL METERS */}
      <section className="py-16 lg:py-24 border-b border-slate-200/90 bg-[#FAFAFD]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-violet-700 font-bold mb-2">
                Selected Proof
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-heading text-slate-900 tracking-tight">
                Representative engagement impact.
              </h2>
            </div>
            <Link
              to="/selected-work"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 hover:text-violet-900 transition-colors"
            >
              <span>View Selected Work</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7 lg:p-9 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100 mb-6">
              <span className="text-xs font-mono text-violet-700 font-bold uppercase">
                Specialty Engineering & Manufacturing · $38M ARR
              </span>
              <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2.5 py-1 rounded">
                Representative anonymized engagement
              </span>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-xs font-mono uppercase font-bold text-slate-500 mb-1.5">
                  Situation
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Engineering-to-manufacturing handoffs were fragmented across disconnected spreadsheets, leaving the founder as the sole arbiter of daily dispatch and slowing customer turnaround.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-xs font-mono uppercase font-bold text-slate-500 mb-1.5">
                  Intervention
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Executed a 3-week diagnostic followed by an 8-week operating model implementation. Installed central job dispatch rules and a weekly 45-minute PMO delivery cadence.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-violet-50/60 border border-violet-200">
                <div className="text-xs font-mono uppercase font-bold text-violet-800 mb-1.5">
                  Outcome
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Fulfillment turnaround compressed significantly, trapped unbilled work-in-progress cleared within 60 days, and the founder stepped back from daily dispatch firefighting.
                </p>
              </div>
            </div>

            {/* Visual Turnaround Compression Meter */}
            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-xs font-mono uppercase font-bold text-slate-700">
                  Fulfillment Cycle Time Compression
                </span>
                <span className="text-xs font-mono text-emerald-700 font-bold bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
                  Turnaround: 35 Days ➔ 8 Days (-77%)
                </span>
              </div>

              {/* Progress Comparison Bars */}
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-[11px] font-mono text-slate-500 mb-1">
                    <span>Baseline (Fragmented Handoffs)</span>
                    <span className="font-bold text-slate-700">35 Days</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-slate-400 h-full rounded-full w-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] font-mono text-violet-700 mb-1">
                    <span>Lyra Nova Operating Rhythm</span>
                    <span className="font-bold text-violet-900">8 Days</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-violet-600 to-indigo-600 h-full rounded-full w-[23%]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: WAYS TO WORK */}
      <section className="py-16 lg:py-24 border-b border-slate-200/90 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-xs font-mono uppercase tracking-widest text-violet-700 font-bold mb-2">
              Commercial Models
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-slate-900 tracking-tight mb-3">
              Clear, structured ways to work with us.
            </h2>
            <p className="text-sm text-slate-600">
              Predictable scoping with clear deliverables and transparent pricing.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Tier 1 */}
            <div className="rounded-2xl border border-slate-200 bg-[#FAFAFD] p-7 flex flex-col justify-between shadow-2xs hover:border-slate-300 transition-all">
              <div>
                <div className="text-xs font-mono font-bold text-violet-700 uppercase mb-2">
                  Sprint Entry Point
                </div>
                <h3 className="text-xl font-bold font-heading text-slate-900 mb-1">
                  Operational Diagnostic
                </h3>
                <div className="text-xs text-slate-500 font-mono mb-4">
                  2-3 weeks · Starting from C$7,500
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  A rapid executive engagement to map operational bottlenecks, evaluate decision rights, and deliver a prioritized Target Operating Model roadmap.
                </p>
              </div>
            </div>

            {/* Tier 2 */}
            <div className="rounded-2xl border-2 border-violet-400 bg-gradient-to-b from-violet-50/80 to-white p-7 flex flex-col justify-between shadow-sm relative">
              <div className="absolute -top-3 right-5 px-2.5 py-0.5 rounded-full bg-violet-700 text-white font-mono text-[10px] uppercase font-bold">
                Most Common
              </div>
              <div>
                <div className="text-xs font-mono font-bold text-violet-700 uppercase mb-2">
                  System Deployment
                </div>
                <h3 className="text-xl font-bold font-heading text-slate-900 mb-1">
                  Operating System Build
                </h3>
                <div className="text-xs text-slate-500 font-mono mb-4">
                  8-12 weeks · C$25,000 to C$45,000
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  A focused build to implement operating governance, configure connected workflows, install PMO cadences, and train internal teams for full handover.
                </p>
              </div>
            </div>

            {/* Tier 3 */}
            <div className="rounded-2xl border border-slate-200 bg-[#FAFAFD] p-7 flex flex-col justify-between shadow-2xs hover:border-slate-300 transition-all">
              <div>
                <div className="text-xs font-mono font-bold text-violet-700 uppercase mb-2">
                  Embedded Partnership
                </div>
                <h3 className="text-xl font-bold font-heading text-slate-900 mb-1">
                  Fractional COO / Leadership
                </h3>
                <div className="text-xs text-slate-500 font-mono mb-4">
                  Ongoing · Scope-based retainer
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Embedded senior operating leadership alongside founders and CEOs to guide strategic initiatives, manage delivery rhythms, and ensure lasting execution.
                </p>
              </div>
            </div>
          </div>

          {/* Primary Action Button */}
          <div className="text-center pt-2">
            <button
              onClick={onRequestDiagnostic}
              className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-bold tracking-wider uppercase text-white bg-gradient-to-r from-violet-700 via-purple-700 to-indigo-700 hover:from-violet-800 hover:to-indigo-800 rounded-xl shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/35 hover:scale-[1.01] active:scale-[0.98] transition-all duration-200 cursor-pointer border border-violet-400/30"
            >
              <span>Discuss Your Transformation Priority</span>
              <ArrowUpRight className="w-4 h-4 text-violet-200" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
