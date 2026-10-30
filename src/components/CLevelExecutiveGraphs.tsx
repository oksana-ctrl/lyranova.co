import React, { useState } from 'react';
import { TrendingUp, BarChart3, Clock, Layers, Sparkles, ArrowUpRight } from 'lucide-react';

interface CLevelExecutiveGraphsProps {
  onRequestDiagnostic: (graphContext?: string) => void;
}

export const CLevelExecutiveGraphs: React.FC<CLevelExecutiveGraphsProps> = ({ onRequestDiagnostic }) => {
  const [activeGraph, setActiveGraph] = useState<'ebitda' | 'cycletime' | 'capacity'>('ebitda');

  // Month-by-month trajectory points for SVG graph
  const ebitdaTrajectory = [
    { month: 'M0', baseline: 14.2, lyraNova: 14.2, label: 'Baseline Audit' },
    { month: 'M2', baseline: 14.1, lyraNova: 14.9, label: 'Clarity Sprint Wins' },
    { month: 'M4', baseline: 14.0, lyraNova: 15.8, label: 'TOM Deployment' },
    { month: 'M6', baseline: 13.9, lyraNova: 16.6, label: 'Middle-Office Sync' },
    { month: 'M9', baseline: 13.8, lyraNova: 17.2, label: 'Full Team Cadence' },
    { month: 'M12', baseline: 13.7, lyraNova: 17.6, label: '+3.4 pts Run-rate' },
  ];

  const cycleTimeBenchmarks = [
    { name: 'Customer Delivery Turnaround', before: 35, after: 8, unit: 'days', reduction: '-77%' },
    { name: 'Month-End Financial Close', before: 24, after: 4, unit: 'days', reduction: '-83%' },
    { name: 'Inbound SOW / Order Ingestion', before: 12, after: 1.5, unit: 'days', reduction: '-88%' },
    { name: 'Cross-Silo Escalation Resolution', before: 48, after: 4, unit: 'hours', reduction: '-91%' },
  ];

  return (
    <section id="graphs" className="py-16 lg:py-20 border-b border-slate-200/90 bg-[#FAFAFD]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-widest text-violet-700 font-semibold mb-2">
              Board-Level Telemetry · Quantified Impact
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-slate-900 tracking-tight text-balance">
              Executive performance benchmarks.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md">
            Visualized operating model outcomes grounded in real mid-market transformation telemetry.
          </p>
        </div>

        {/* Visual Graph Selector Tabs */}
        <div className="flex items-center gap-2 mb-8 border-b border-slate-200 pb-3 overflow-x-auto">
          <button
            onClick={() => setActiveGraph('ebitda')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              activeGraph === 'ebitda'
                ? 'bg-violet-700 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>01. 12-Month EBITDA Trajectory</span>
          </button>

          <button
            onClick={() => setActiveGraph('cycletime')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              activeGraph === 'cycletime'
                ? 'bg-violet-700 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>02. Operational Cycle Time Compression</span>
          </button>

          <button
            onClick={() => setActiveGraph('capacity')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              activeGraph === 'capacity'
                ? 'bg-violet-700 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>03. Executive Capacity Reallocation</span>
          </button>
        </div>

        {/* Graph Display Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:p-10 shadow-sm">
          {/* Graph 1: EBITDA Margin Expansion Trajectory */}
          {activeGraph === 'ebitda' && (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 gap-4 mb-6">
                <div>
                  <div className="text-xs font-mono uppercase text-violet-700 font-bold">12-Month Trailing EBITDA % Model</div>
                  <h3 className="text-xl font-bold font-heading text-slate-900">
                    Gross Margin Expansion via Operational Harmonization
                  </h3>
                </div>
                <div className="flex items-center gap-4 text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-violet-600 inline-block" />
                    <span className="font-semibold text-slate-800">Lyra Nova Ops-OS</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-slate-300 inline-block" />
                    <span className="text-slate-500">Un-Governed Baseline</span>
                  </div>
                </div>
              </div>

              {/* Responsive SVG Chart */}
              <div className="h-64 sm:h-72 w-full relative mb-6">
                <svg viewBox="0 0 700 240" className="w-full h-full overflow-visible">
                  {/* Grid lines */}
                  <line x1="40" y1="30" x2="680" y2="30" stroke="#E2E8F0" strokeDasharray="3 3" />
                  <line x1="40" y1="80" x2="680" y2="80" stroke="#E2E8F0" strokeDasharray="3 3" />
                  <line x1="40" y1="130" x2="680" y2="130" stroke="#E2E8F0" strokeDasharray="3 3" />
                  <line x1="40" y1="180" x2="680" y2="180" stroke="#E2E8F0" strokeDasharray="3 3" />

                  {/* Y-Axis Labels */}
                  <text x="10" y="34" className="text-[10px] font-mono fill-slate-400">18.0%</text>
                  <text x="10" y="84" className="text-[10px] font-mono fill-slate-400">16.5%</text>
                  <text x="10" y="134" className="text-[10px] font-mono fill-slate-400">15.0%</text>
                  <text x="10" y="184" className="text-[10px] font-mono fill-slate-400">13.5%</text>

                  {/* Shaded Area for Lyra Nova Lift */}
                  <polygon
                    points="60,160 170,135 290,105 410,75 530,55 650,42 650,185 60,185"
                    fill="url(#violetGradient)"
                    opacity="0.25"
                  />
                  <defs>
                    <linearGradient id="violetGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#7C3AED" />
                      <stop offset="100%" stopColor="#FAFAFD" />
                    </linearGradient>
                  </defs>

                  {/* Baseline (declining / flat) line */}
                  <polyline
                    fill="none"
                    stroke="#94A3B8"
                    strokeWidth="2.5"
                    strokeDasharray="4 4"
                    points="60,160 170,163 290,167 410,170 530,174 650,178"
                  />

                  {/* Lyra Nova Lift Curve */}
                  <polyline
                    fill="none"
                    stroke="#7C3AED"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    points="60,160 170,135 290,105 410,75 530,55 650,42"
                  />

                  {/* Data Points on Lyra Nova curve */}
                  {ebitdaTrajectory.map((pt, idx) => {
                    const x = 60 + idx * 118;
                    // Formula mapping percentage to y: 18% -> 30, 13.5% -> 180
                    const y = 30 + (18.0 - pt.lyraNova) * 33.3;
                    return (
                      <g key={idx}>
                        <circle cx={x} cy={y} r="5" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="2" />
                        <text
                          x={x}
                          y={y - 10}
                          textAnchor="middle"
                          className="text-[11px] font-mono font-bold fill-violet-900"
                        >
                          {pt.lyraNova}%
                        </text>
                        {/* Month labels at bottom */}
                        <text x={x} y="215" textAnchor="middle" className="text-[11px] font-mono fill-slate-500 font-semibold">
                          {pt.month}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Bottom Insight Bar */}
              <div className="grid sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100 text-xs">
                <div className="p-3 bg-violet-50/70 rounded-lg border border-violet-200">
                  <span className="font-mono text-[10px] text-violet-700 font-bold uppercase">NET MARGIN EXPANSION</span>
                  <div className="text-xl font-bold font-heading text-violet-950 mt-0.5">+3.4 Percentage Points</div>
                  <div className="text-slate-600 text-[11px] mt-0.5">Through trapped WIP recovery and automated handoffs.</div>
                </div>

                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <span className="font-mono text-[10px] text-slate-500 font-bold uppercase">TIME-TO-BREAKEVEN</span>
                  <div className="text-xl font-bold font-heading text-slate-900 mt-0.5">&lt; 30 Days</div>
                  <div className="text-slate-600 text-[11px] mt-0.5">Initial Clarity Sprint pays for itself within first month.</div>
                </div>

                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <span className="font-mono text-[10px] text-slate-500 font-bold uppercase">ANNUALIZED IMPACT ($35M ARR)</span>
                  <div className="text-xl font-bold font-heading text-emerald-800 mt-0.5">+$1.19M EBITDA</div>
                  <div className="text-slate-600 text-[11px] mt-0.5">Direct margin drop-through to bottom line.</div>
                </div>
              </div>
            </div>
          )}

          {/* Graph 2: Operational Cycle Time Compression */}
          {activeGraph === 'cycletime' && (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 gap-4 mb-6">
                <div>
                  <div className="text-xs font-mono uppercase text-violet-700 font-bold">Speed-to-Execution Benchmarks</div>
                  <h3 className="text-xl font-bold font-heading text-slate-900">
                    Cycle Time Compression (Before vs. Lyra Nova OS)
                  </h3>
                </div>
                <div className="text-xs font-mono text-slate-500">
                  AVERAGE CYCLE ACCELERATION: <strong className="text-violet-800">4.2× FASTER</strong>
                </div>
              </div>

              {/* Horizontal Bar Chart Comparison */}
              <div className="space-y-6 mb-6">
                {cycleTimeBenchmarks.map((item, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-800">{item.name}</span>
                      <span className="font-mono text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                        {item.reduction}
                      </span>
                    </div>

                    {/* Comparative Visual Bars */}
                    <div className="grid grid-cols-12 gap-3 items-center">
                      <div className="col-span-12 space-y-1">
                        {/* Before Bar */}
                        <div className="flex items-center gap-3">
                          <span className="w-16 text-[10px] font-mono text-slate-400">Before:</span>
                          <div className="flex-1 bg-slate-100 h-3 rounded-full overflow-hidden">
                            <div className="bg-slate-300 h-full rounded-full" style={{ width: '100%' }} />
                          </div>
                          <span className="w-16 text-right font-mono text-xs text-slate-500">
                            {item.before} {item.unit}
                          </span>
                        </div>

                        {/* After Bar */}
                        <div className="flex items-center gap-3">
                          <span className="w-16 text-[10px] font-mono text-violet-700 font-semibold">Lyra Nova:</span>
                          <div className="flex-1 bg-slate-100 h-3 rounded-full overflow-hidden">
                            <div
                              className="bg-violet-600 h-full rounded-full transition-all duration-700"
                              style={{ width: `${(item.after / item.before) * 100}%` }}
                            />
                          </div>
                          <span className="w-16 text-right font-mono text-xs font-bold text-violet-900">
                            {item.after} {item.unit}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-mono">
                <span>BENCHMARK DATA: 18 COMPLETED MID-MARKET INTERVENTIONS</span>
                <span className="text-violet-800 font-semibold">VERIFIED P&L RESULTS</span>
              </div>
            </div>
          )}

          {/* Graph 3: Executive Capacity Reallocation */}
          {activeGraph === 'capacity' && (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 gap-4 mb-6">
                <div>
                  <div className="text-xs font-mono uppercase text-violet-700 font-bold">Leadership Time Allocation</div>
                  <h3 className="text-xl font-bold font-heading text-slate-900">
                    Where Executive Hours Actually Go
                  </h3>
                </div>
                <div className="text-xs font-mono text-slate-500">
                  RECLAIMED FOCUS: <strong className="text-violet-800">+18 HOURS / WEEK</strong>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8 items-center mb-6">
                {/* Before Card */}
                <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/70">
                  <div className="text-xs font-mono uppercase text-slate-500 font-bold mb-3">
                    TYPICAL SCALE-UP LEADERSHIP ($15M-$50M ARR)
                  </div>
                  <div className="space-y-3 text-xs">
                    <div>
                      <div className="flex justify-between font-medium mb-1 text-slate-700">
                        <span>Firefighting Operational Blunders</span>
                        <span className="font-mono font-bold text-rose-600">42% (17 hrs/wk)</span>
                      </div>
                      <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                        <div className="bg-rose-400 h-full" style={{ width: '42%' }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between font-medium mb-1 text-slate-700">
                        <span>Manual Status Reporting & Sync</span>
                        <span className="font-mono font-bold text-amber-600">35% (14 hrs/wk)</span>
                      </div>
                      <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                        <div className="bg-amber-400 h-full" style={{ width: '35%' }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between font-medium mb-1 text-slate-700">
                        <span>Strategic Commercial Growth</span>
                        <span className="font-mono font-bold text-slate-500">23% (9 hrs/wk)</span>
                      </div>
                      <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                        <div className="bg-slate-400 h-full" style={{ width: '23%' }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* After Card */}
                <div className="p-5 rounded-xl border-2 border-violet-400 bg-violet-50/50">
                  <div className="text-xs font-mono uppercase text-violet-800 font-bold mb-3">
                    POST LYRA NOVA OPERATING SYSTEM (TARGET STATE)
                  </div>
                  <div className="space-y-3 text-xs">
                    <div>
                      <div className="flex justify-between font-medium mb-1 text-slate-700">
                        <span>Governed Exception Handling</span>
                        <span className="font-mono font-bold text-violet-800">12% (5 hrs/wk)</span>
                      </div>
                      <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                        <div className="bg-violet-400 h-full" style={{ width: '12%' }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between font-medium mb-1 text-slate-700">
                        <span>Structured Weekly PMO Rhythms</span>
                        <span className="font-mono font-bold text-violet-800">18% (7 hrs/wk)</span>
                      </div>
                      <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                        <div className="bg-violet-500 h-full" style={{ width: '18%' }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between font-medium mb-1 text-slate-700">
                        <span>Strategic Commercial Growth & M&A</span>
                        <span className="font-mono font-bold text-emerald-800">70% (28 hrs/wk)</span>
                      </div>
                      <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                        <div className="bg-emerald-500 h-full" style={{ width: '70%' }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500">EXECUTIVE GAIN: +18 HOURS/WEEK RECLAIMED FOR CEO & COO</span>
                <button
                  onClick={() => onRequestDiagnostic('Capacity Reallocation Diagnostic')}
                  className="font-semibold text-violet-800 hover:text-violet-950 inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Model Your Leadership Capacity ↗</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
