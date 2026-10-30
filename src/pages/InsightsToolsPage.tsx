import React, { useState, useEffect } from 'react';
import { 
  Calculator, ArrowUpRight, TrendingUp, Clock, AlertCircle, Sparkles, 
  BarChart2, Play, RotateCcw, Cpu, Layers, ShieldCheck 
} from 'lucide-react';
import { SeoMeta } from '../components/SeoMeta';

interface InsightsToolsPageProps {
  onRequestDiagnostic: (topicContext?: string) => void;
}

export const InsightsToolsPage: React.FC<InsightsToolsPageProps> = ({ onRequestDiagnostic }) => {
  // Calculator State
  const [arrMillions, setArrMillions] = useState<number>(35);
  const [headcount, setHeadcount] = useState<number>(120);
  const [frictionType, setFrictionType] = useState<'coordination' | 'post_mna' | 'founder_bottleneck' | 'pmo_chaos'>('coordination');

  // Math models for illustrative exposure
  const leakageRate = frictionType === 'post_mna' ? 0.055 : frictionType === 'founder_bottleneck' ? 0.045 : frictionType === 'pmo_chaos' ? 0.048 : 0.038;
  const illustrativeExposure = Math.round(arrMillions * 1000000 * leakageRate);
  const monthlyLeadershipHours = Math.round(headcount * 0.35 * (frictionType === 'founder_bottleneck' ? 1.3 : 1.0));
  const estimatedWIP = Math.round((arrMillions * 1000000 / 12) * (frictionType === 'post_mna' ? 0.35 : 0.22));

  // Simulator State
  const [simMode, setSimMode] = useState<'governed' | 'fragmented'>('governed');
  const [simStep, setSimStep] = useState<number>(1);
  const [isSimRunning, setIsSimRunning] = useState<boolean>(false);
  const [processedCount, setProcessedCount] = useState<number>(418);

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
        setProcessedCount((prev) => prev + (simMode === 'governed' ? 42 : 4));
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
      title: '01. Ingestion & Intake Gate',
      governed: 'Automated schema validation; structured routing in <0.5s',
      fragmented: 'Unlinked PDFs & buried email attachments',
      govBadge: 'VERIFIED',
      fragBadge: 'DELAYED 4 DAYS',
    },
    {
      step: 2,
      title: '02. Quality & Audit Review',
      governed: 'Human-in-the-loop review for exceptions only',
      fragmented: 'Zero validation; errors propagate unchecked',
      govBadge: '99.4% QUALITY',
      fragBadge: 'HIGH REWORK',
    },
    {
      step: 3,
      title: '03. Delivery PMO Rhythm',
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

  // Visual Graph Model State
  const [activeGraph, setActiveGraph] = useState<'ebitda' | 'cycle' | 'capacity'>('ebitda');

  return (
    <>
      <SeoMeta
        title="Insights & Tools: Operational Exposure Calculator & Models"
        description="Explore Lyra Nova's interactive operational planning tools, illustrative exposure models, operating simulator, and executive insights on scaling mid-market companies."
        canonicalPath="/insights-and-tools"
      />

      {/* Header */}
      <section className="py-16 lg:py-20 border-b border-slate-200/90 bg-[#FAFAFD] bg-light-architect-grid">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-widest text-violet-700 font-bold mb-3">
              Executive Planning Tools & Perspectives
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-slate-900 tracking-tight mb-5">
              Tools, models, and perspectives on execution.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mb-8">
              Explore our interactive operational exposure calculator, real-time operating system simulator, and illustrative benchmark models designed for leadership teams managing operational complexity.
            </p>
          </div>
        </div>
      </section>

      {/* TOOL 1: OPERATIONAL FRICTION CALCULATOR */}
      <section className="py-16 lg:py-24 border-b border-slate-200/90 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-violet-700 uppercase mb-2">
              <Calculator className="w-4 h-4" />
              <span>Interactive Planning Tool 01</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-slate-900 tracking-tight">
              Operational Friction Calculator
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Model potential coordination drag, leadership firefighting hours, and unbilled work-in-progress based on your organization's revenue and team size.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#FAFAFD] p-6 lg:p-10 shadow-sm">
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              {/* Controls Column */}
              <div className="lg:col-span-6 space-y-7">
                {/* ARR Slider */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold text-slate-800 uppercase font-mono">
                      Annual Recurring Revenue (ARR)
                    </label>
                    <span className="text-sm font-bold text-violet-800 font-mono bg-violet-50 px-2.5 py-0.5 rounded border border-violet-200">
                      ${arrMillions}M ARR
                    </span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="150"
                    step="5"
                    value={arrMillions}
                    onChange={(e) => setArrMillions(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-violet-700"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1">
                    <span>$10M</span>
                    <span>$75M</span>
                    <span>$150M</span>
                  </div>
                </div>

                {/* Headcount Slider */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold text-slate-800 uppercase font-mono">
                      Full-Time Headcount
                    </label>
                    <span className="text-sm font-bold text-violet-800 font-mono bg-violet-50 px-2.5 py-0.5 rounded border border-violet-200">
                      {headcount} Team Members
                    </span>
                  </div>
                  <input
                    type="range"
                    min="30"
                    max="500"
                    step="10"
                    value={headcount}
                    onChange={(e) => setHeadcount(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-violet-700"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1">
                    <span>30</span>
                    <span>250</span>
                    <span>500</span>
                  </div>
                </div>

                {/* Primary Friction Focus */}
                <div>
                  <label className="text-xs font-bold text-slate-800 uppercase font-mono block mb-3">
                    Primary Operational Challenge
                  </label>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {[
                      { id: 'coordination', label: 'Cross-Functional Coordination' },
                      { id: 'post_mna', label: 'Post-Acquisition System Sprawl' },
                      { id: 'founder_bottleneck', label: 'Executive Bottleneck on Approvals' },
                      { id: 'pmo_chaos', label: 'Unclear Delivery Rhythms & RACI' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setFrictionType(opt.id as any)}
                        className={`p-3 rounded-xl border text-left text-xs font-medium transition-all cursor-pointer ${
                          frictionType === opt.id
                            ? 'bg-violet-700 text-white border-violet-700 shadow-2xs font-semibold'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-violet-300'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Output Results Column */}
              <div className="lg:col-span-6 space-y-4">
                <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-5">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <span className="text-xs font-mono uppercase font-bold text-slate-700">
                      Illustrative Operational Exposure
                    </span>
                    <span className="text-[10px] font-mono text-violet-700 bg-violet-50 px-2 py-0.5 rounded font-semibold">
                      PLANNING SCENARIO
                    </span>
                  </div>

                  {/* Primary Metric */}
                  <div>
                    <div className="text-3xl sm:text-4xl font-bold font-heading text-slate-900 tabular-nums">
                      C${(illustrativeExposure / 1000).toLocaleString('en-US', { maximumFractionDigits: 0 })}k / yr
                    </div>
                    <div className="text-xs text-slate-600 mt-1">
                      Estimated annual revenue exposure due to coordination drag and delayed handoffs.
                    </div>
                  </div>

                  {/* Secondary Metrics */}
                  <div className="grid grid-cols-2 gap-4 pt-3 border-t border-slate-100">
                    <div>
                      <div className="text-xl font-bold font-heading text-slate-900 tabular-nums">
                        ~{monthlyLeadershipHours} hrs / mo
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        Leadership hours spent on internal operational escalations.
                      </div>
                    </div>
                    <div>
                      <div className="text-xl font-bold font-heading text-slate-900 tabular-nums">
                        C${(estimatedWIP / 1000).toLocaleString('en-US', { maximumFractionDigits: 0 })}k
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        Estimated unbilled work-in-progress or delayed invoicing queue.
                      </div>
                    </div>
                  </div>

                  {/* Required Explicit Disclaimer */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2.5 text-[11px] text-slate-600 leading-relaxed">
                    <AlertCircle className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Disclaimer:</strong> This estimate is an illustrative planning scenario based on the information entered. It is not a financial forecast, guarantee, or audited assessment.
                    </span>
                  </div>

                  <button
                    onClick={() => onRequestDiagnostic(`Calculator inquiry: $${arrMillions}M ARR`)}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-violet-700 to-indigo-700 hover:from-violet-800 hover:to-indigo-800 rounded-xl transition-all cursor-pointer shadow-md"
                  >
                    <span>Discuss These Findings in a Diagnostic</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-violet-200" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TOOL 2: INTERACTIVE OPERATING SYSTEM SIMULATOR */}
      <section className="py-16 lg:py-24 border-b border-slate-200/90 bg-[#FAFAFD]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-violet-700 uppercase mb-2">
              <Cpu className="w-4 h-4" />
              <span>Interactive Pipeline Simulation 02</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-slate-900 tracking-tight">
              Operating System Pipeline Simulator
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Step through the 4 core stages of mid-market operations. Compare governed automated throughput against fragmented spreadsheets and ad-hoc email handoffs.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:p-10 shadow-sm">
            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-100 mb-6">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold font-heading text-slate-800">Operational Mode:</span>
                <div className="flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200">
                  <button
                    type="button"
                    onClick={() => handleStartSim('governed')}
                    className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all cursor-pointer ${
                      simMode === 'governed'
                        ? 'bg-violet-700 text-white shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Lyra Nova Ops-OS (Governed)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStartSim('fragmented')}
                    className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all cursor-pointer ${
                      simMode === 'fragmented'
                        ? 'bg-rose-700 text-white shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Fragmented Operations
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleStartSim(simMode)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-mono font-bold cursor-pointer transition-all shadow-md"
                >
                  {isSimRunning ? (
                    <RotateCcw className="w-4 h-4 animate-spin text-violet-300" />
                  ) : (
                    <Play className="w-4 h-4 text-emerald-400 fill-emerald-400" />
                  )}
                  <span>{isSimRunning ? 'Simulating Pipeline...' : simStep >= 4 ? 'Re-run Simulation' : 'Run Live Simulation'}</span>
                </button>
              </div>
            </div>

            {/* Animated Step Progress Bar */}
            <div className="mb-6 space-y-1.5">
              <div className="flex justify-between text-xs font-mono text-slate-500">
                <span>Pipeline Stage Execution</span>
                <span className="font-bold text-violet-700">Stage {simStep} of 4 ({simStep * 25}% Complete)</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${
                    simMode === 'governed' 
                      ? 'bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600' 
                      : 'bg-rose-500'
                  }`}
                  style={{ width: `${simStep * 25}%` }}
                />
              </div>
            </div>

            {/* 4 Pipeline Stages Grid (Interactive & Clickable) */}
            <div className="grid md:grid-cols-4 gap-4 mb-8">
              {simStages.map((stage) => {
                const isPassed = simStep >= stage.step;
                const isCurrent = simStep === stage.step;
                return (
                  <div
                    key={stage.step}
                    onClick={() => {
                      setSimStep(stage.step);
                      setIsSimRunning(false);
                    }}
                    className={`p-4 rounded-xl border text-xs transition-all flex flex-col justify-between cursor-pointer hover:border-violet-300 ${
                      isCurrent
                        ? simMode === 'governed'
                          ? 'bg-violet-50/90 border-violet-400 shadow-md ring-2 ring-violet-200'
                          : 'bg-rose-50/90 border-rose-300 shadow-md ring-2 ring-rose-200'
                        : isPassed
                        ? 'bg-white border-slate-200'
                        : 'bg-slate-50/60 border-slate-100 opacity-60'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className={`w-2.5 h-2.5 rounded-full ${
                          isPassed
                            ? simMode === 'governed' ? 'bg-violet-600' : 'bg-rose-600'
                            : 'bg-slate-300'
                        }`} />
                        <span className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded ${
                          simMode === 'governed' ? 'bg-violet-100 text-violet-800' : 'bg-rose-100 text-rose-800'
                        }`}>
                          {simMode === 'governed' ? stage.govBadge : stage.fragBadge}
                        </span>
                      </div>
                      <div className="font-bold font-heading text-slate-900 text-sm mb-2">
                        {stage.title}
                      </div>
                      <p className="text-[11px] text-slate-600 leading-relaxed">
                        {simMode === 'governed' ? stage.governed : stage.fragmented}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 text-[10px] font-mono text-slate-400">
                      STAGE {stage.step} OF 4 · CLICK TO INSPECT
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Live Telemetry Bar */}
            <div className="p-4 rounded-xl bg-slate-950 text-white flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
              <div className="flex items-center gap-6">
                <div>
                  <span className="text-slate-400 text-[10px] uppercase block">Processed Throughput</span>
                  <span className="font-bold text-base text-white tabular-nums">{processedCount} units</span>
                </div>
                <div className="border-l border-slate-800 pl-6">
                  <span className="text-slate-400 text-[10px] uppercase block">Execution Discipline</span>
                  <span className={`font-bold text-base ${simMode === 'governed' ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {simMode === 'governed' ? 'Synchronized Cadence' : 'Sporadic Firefighting'}
                  </span>
                </div>
              </div>

              <div className="text-right">
                <span className="text-slate-400 text-[10px] uppercase block">Expected Turnaround</span>
                <span className={`font-bold text-base ${simMode === 'governed' ? 'text-violet-300' : 'text-slate-300'}`}>
                  {simMode === 'governed' ? '8 Business Days' : '35+ Days Drag'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TOOL 3: EXECUTIVE PERFORMANCE TRAJECTORY MODELS (WITH RICH SVG CHARTS) */}
      <section className="py-16 lg:py-24 border-b border-slate-200/90 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-violet-700 uppercase mb-2">
              <BarChart2 className="w-4 h-4" />
              <span>Illustrative Planning Models 03</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-slate-900 tracking-tight">
              Operational Trajectory Models
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Illustrative frameworks showing the typical progression when an organization transitions from fragmented coordination to a disciplined operating model.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#FAFAFD] p-6 lg:p-10 shadow-sm">
            {/* Model Tabs */}
            <div className="flex flex-wrap gap-2 pb-5 border-b border-slate-200 mb-8">
              <button
                type="button"
                onClick={() => setActiveGraph('ebitda')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeGraph === 'ebitda'
                    ? 'bg-violet-700 text-white shadow-xs'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-violet-300'
                }`}
              >
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Model 01: Margin Recovery Trajectory</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveGraph('cycle')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeGraph === 'cycle'
                    ? 'bg-violet-700 text-white shadow-xs'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-violet-300'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Model 02: Cycle Time Compression</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveGraph('capacity')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeGraph === 'capacity'
                    ? 'bg-violet-700 text-white shadow-xs'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-violet-300'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Model 03: Executive Capacity Reallocation</span>
              </button>
            </div>

            {/* MODEL 1: SVG EBITDA MARGIN CURVE */}
            {activeGraph === 'ebitda' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
                  <div>
                    <div className="text-xs font-mono uppercase text-violet-700 font-bold">12-Month Trailing EBITDA % Model</div>
                    <h3 className="text-xl font-bold font-heading text-slate-900 mt-0.5">
                      Margin Expansion via Operational Harmonization
                    </h3>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-mono">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-violet-600 inline-block" />
                      <span className="font-semibold text-slate-800">Lyra Nova Operating Rhythm</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-slate-400 inline-block" />
                      <span className="text-slate-500">Unstructured Baseline</span>
                    </div>
                  </div>
                </div>

                {/* Responsive SVG Chart */}
                <div className="h-64 sm:h-72 w-full relative bg-white p-4 rounded-xl border border-slate-200">
                  <svg viewBox="0 0 700 240" className="w-full h-full overflow-visible">
                    <line x1="40" y1="30" x2="680" y2="30" stroke="#E2E8F0" strokeDasharray="3 3" />
                    <line x1="40" y1="80" x2="680" y2="80" stroke="#E2E8F0" strokeDasharray="3 3" />
                    <line x1="40" y1="130" x2="680" y2="130" stroke="#E2E8F0" strokeDasharray="3 3" />
                    <line x1="40" y1="180" x2="680" y2="180" stroke="#E2E8F0" strokeDasharray="3 3" />

                    <text x="10" y="34" className="text-[10px] font-mono fill-slate-400">18.0%</text>
                    <text x="10" y="84" className="text-[10px] font-mono fill-slate-400">16.5%</text>
                    <text x="10" y="134" className="text-[10px] font-mono fill-slate-400">15.0%</text>
                    <text x="10" y="184" className="text-[10px] font-mono fill-slate-400">13.5%</text>

                    <defs>
                      <linearGradient id="violetChartGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#FAFAFD" stopOpacity="0.05" />
                      </linearGradient>
                    </defs>

                    {/* Gradient Area */}
                    <polygon
                      points="60,160 170,135 290,105 410,75 530,55 650,42 650,185 60,185"
                      fill="url(#violetChartGradient)"
                    />

                    {/* Baseline line */}
                    <polyline
                      fill="none"
                      stroke="#94A3B8"
                      strokeWidth="2.5"
                      strokeDasharray="4 4"
                      points="60,160 170,165 290,170 410,172 530,175 650,178"
                    />

                    {/* Lyra Nova line */}
                    <polyline
                      fill="none"
                      stroke="#7C3AED"
                      strokeWidth="3.5"
                      points="60,160 170,135 290,105 410,75 530,55 650,42"
                    />

                    {/* Points */}
                    {[[60,160], [170,135], [290,105], [410,75], [530,55], [650,42]].map(([cx, cy], i) => (
                      <circle key={i} cx={cx} cy={cy} r="5" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="2" />
                    ))}

                    <text x="60" y="210" textAnchor="middle" className="text-[11px] font-mono fill-slate-600 font-bold">Month 0</text>
                    <text x="170" y="210" textAnchor="middle" className="text-[11px] font-mono fill-slate-600 font-bold">Month 2</text>
                    <text x="290" y="210" textAnchor="middle" className="text-[11px] font-mono fill-slate-600 font-bold">Month 4</text>
                    <text x="410" y="210" textAnchor="middle" className="text-[11px] font-mono fill-slate-600 font-bold">Month 6</text>
                    <text x="530" y="210" textAnchor="middle" className="text-[11px] font-mono fill-slate-600 font-bold">Month 9</text>
                    <text x="650" y="210" textAnchor="middle" className="text-[11px] font-mono fill-slate-600 font-bold">Month 12</text>
                  </svg>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Illustrative scenario:</strong> Demonstrates hypothetical margin recovery from reducing unbilled rework, duplicate software subscriptions, and delayed change-order billing. Not a financial guarantee.
                  </span>
                </div>
              </div>
            )}

            {/* MODEL 2: HORIZONTAL CYCLE TIME COMPRESSION BARS */}
            {activeGraph === 'cycle' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
                  <div>
                    <div className="text-xs font-mono uppercase text-violet-700 font-bold">Cycle Time Compression</div>
                    <h3 className="text-xl font-bold font-heading text-slate-900 mt-0.5">
                      Turnaround Velocity Across Core Functions
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono text-violet-700 bg-violet-50 px-2.5 py-1 rounded font-bold">
                    ILLUSTRATIVE BENCHMARK
                  </span>
                </div>

                <div className="space-y-5 bg-white p-6 rounded-xl border border-slate-200">
                  {[
                    { name: 'Customer Delivery Turnaround', before: '35 Days', after: '8 Days', beforePct: '100%', afterPct: '23%', reduction: '-77%' },
                    { name: 'Month-End Financial Close', before: '24 Days', after: '4 Days', beforePct: '80%', afterPct: '16%', reduction: '-83%' },
                    { name: 'Inbound SOW / Order Ingestion', before: '12 Days', after: '1.5 Days', beforePct: '60%', afterPct: '12%', reduction: '-88%' },
                    { name: 'Cross-Silo Escalation Resolution', before: '48 Hours', after: '4 Hours', beforePct: '50%', afterPct: '8%', reduction: '-91%' },
                  ].map((item, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs font-bold text-slate-800">
                        <span>{item.name}</span>
                        <span className="font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                          {item.after} (vs. {item.before}) · {item.reduction}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-3 items-center">
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                          <div className="bg-slate-400 h-full rounded-full" style={{ width: item.beforePct }} />
                        </div>
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                          <div className="bg-gradient-to-r from-violet-600 to-indigo-600 h-full rounded-full" style={{ width: item.afterPct }} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* MODEL 3: EXECUTIVE CAPACITY REALLOCATION */}
            {activeGraph === 'capacity' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
                  <div>
                    <div className="text-xs font-mono uppercase text-violet-700 font-bold">Leadership Bandwidth</div>
                    <h3 className="text-xl font-bold font-heading text-slate-900 mt-0.5">
                      Executive Time Reallocation
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono text-violet-700 bg-violet-50 px-2.5 py-1 rounded font-bold">
                    ILLUSTRATIVE BENCHMARK
                  </span>
                </div>

                <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-6">
                  {/* Before */}
                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-800 mb-2 font-heading">
                      <span>Unstructured State (Ad-hoc Firefighting)</span>
                      <span className="font-mono text-slate-500">70% Tactical / 30% Strategic</span>
                    </div>
                    <div className="h-6 w-full rounded-lg overflow-hidden flex font-mono text-[10px] font-bold text-white">
                      <div className="bg-rose-500 flex items-center justify-center" style={{ width: '70%' }}>
                        70% TACTICAL FIREFIGHTING
                      </div>
                      <div className="bg-slate-400 flex items-center justify-center" style={{ width: '30%' }}>
                        30% STRATEGY
                      </div>
                    </div>
                  </div>

                  {/* After */}
                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-800 mb-2 font-heading">
                      <span>Governed Operating Model (Lyra Nova Rhythm)</span>
                      <span className="font-mono text-violet-700 font-bold">15% Exceptions / 85% Strategic Growth</span>
                    </div>
                    <div className="h-6 w-full rounded-lg overflow-hidden flex font-mono text-[10px] font-bold text-white">
                      <div className="bg-slate-400 flex items-center justify-center" style={{ width: '15%' }}>
                        15%
                      </div>
                      <div className="bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 flex items-center justify-center" style={{ width: '85%' }}>
                        85% STRATEGIC VALUE CREATION & MARKET EXPANSION
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 4: EXECUTIVE INSIGHTS & BRIEFINGS */}
      <section className="py-16 lg:py-24 border-b border-slate-200/90 bg-[#FAFAFD]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl mb-12">
            <div className="text-xs font-mono uppercase tracking-widest text-violet-700 font-bold mb-2">
              Perspectives
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-slate-900 tracking-tight">
              Executive Briefings on Operational Scalability
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-7 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between hover:border-violet-300 hover:shadow-md transition-all">
              <div>
                <span className="text-[10px] font-mono uppercase font-bold text-violet-700 bg-violet-50 px-2 py-0.5 rounded">
                  Operating Models
                </span>
                <h3 className="text-lg font-bold font-heading text-slate-900 mt-3 mb-2">
                  Why Fast-Growing Mid-Market Firms Hit the 50-Employee Wall
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  How informal communication networks reach mathematical capacity limits, and why explicit decision rights are essential before scaling further.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 text-[11px] font-mono text-slate-400 mt-4">
                5 MIN READ · EXECUTIVE PERSPECTIVE
              </div>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between hover:border-violet-300 hover:shadow-md transition-all">
              <div>
                <span className="text-[10px] font-mono uppercase font-bold text-violet-700 bg-violet-50 px-2 py-0.5 rounded">
                  Responsible AI
                </span>
                <h3 className="text-lg font-bold font-heading text-slate-900 mt-3 mb-2">
                  The Governance Gap in Mid-Market AI Adoption
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Moving past ad-hoc chatbot experiments to structured middle-office workflow automation with human oversight and audit trails.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 text-[11px] font-mono text-slate-400 mt-4">
                6 MIN READ · EXECUTIVE PERSPECTIVE
              </div>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between hover:border-violet-300 hover:shadow-md transition-all">
              <div>
                <span className="text-[10px] font-mono uppercase font-bold text-violet-700 bg-violet-50 px-2 py-0.5 rounded">
                  Transformation PMO
                </span>
                <h3 className="text-lg font-bold font-heading text-slate-900 mt-3 mb-2">
                  The 45-Minute PMO Cadence That Replaces Status Meetings
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  A high-leverage weekly operational rhythm designed to eliminate multi-hour update meetings and focus leadership solely on cross-functional blockers.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 text-[11px] font-mono text-slate-400 mt-4">
                4 MIN READ · EXECUTIVE PERSPECTIVE
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
