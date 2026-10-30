import React from 'react';
import { X, Check, ArrowRight, Compass, Zap, Shield, Bot, DollarSign, Sparkles, FileText } from 'lucide-react';

interface PositioningBridgeProps {
  onRequestDiagnostic: () => void;
}

export const PositioningBridge: React.FC<PositioningBridgeProps> = ({ onRequestDiagnostic }) => {
  const handleInspectArtifact = (artifactKey: string) => {
    const el = document.getElementById('artifact-specimen-explorer');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.dispatchEvent(new CustomEvent('select-artifact-specimen', { detail: artifactKey }));
    }
  };

  const comparisonRows = [
    {
      dimension: 'Target Operating Model (TOM)',
      icon: Compass,
      traditional: 'Theoretical 120-slide decks',
      integrator: 'None (tool-only)',
      lyraNova: 'Architected & Production-Ready',
      artifactName: 'Executive TOM Dossier',
      artifactKey: 'governance',
    },
    {
      dimension: 'Execution Velocity & Delivery',
      icon: Zap,
      traditional: '4-6 month studies',
      integrator: 'Un-scoped scripts',
      lyraNova: '2-3 Wk Sprint · 8 Wk OS Build',
      artifactName: '14-Day Sprint Charter',
      artifactKey: 'pmo',
    },
    {
      dimension: 'Board Governance & PMO Cadence',
      icon: Shield,
      traditional: 'Abstract RACI on paper',
      integrator: 'Zero oversight',
      lyraNova: 'Weekly PMO · Live Telemetry',
      artifactName: 'PMO Operating Rhythm',
      artifactKey: 'pmo',
    },
    {
      dimension: 'Governed Middle-Office & AI',
      icon: Bot,
      traditional: 'Out of scope',
      integrator: 'Fragile shadow IT',
      lyraNova: 'AI Parsers with Audit Gates',
      artifactName: 'Governed Ops-OS Spec',
      artifactKey: 'ai',
    },
    {
      dimension: 'Commercial Accountability',
      icon: DollarSign,
      traditional: 'Open billable hours ($150k+)',
      integrator: 'Uncapped T&M hourly',
      lyraNova: 'Fixed-Price (C$7.5k to C$45k)',
      artifactName: 'Fixed-Milestone SOW',
      artifactKey: 'governance',
    },
  ];

  return (
    <section id="positioning" className="py-16 lg:py-24 border-b border-slate-200/90 bg-[#FAFAFD] relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Header: Lean, Authoritative, Less Wordy */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-violet-700 font-bold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>The Market Dilemma · Operating Gap</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-slate-900 tracking-tight leading-[1.12]">
              Why scale-ups reject consulting theatre and tactical tooling sprawl.
            </h2>
          </div>
          <div className="lg:max-w-sm">
            <p className="text-sm text-slate-600 leading-relaxed font-normal border-l-2 border-violet-500 pl-3">
              $10M-$150M firms need <strong>executive operating judgment</strong> coupled with <strong>production systems</strong>, not theoretical slide decks or fragile shadow IT.
            </p>
          </div>
        </div>

        {/* Elevated Executive Comparison Matrix - Exact 12-Column Grid (Zero Empty Space) */}
        <div className="rounded-2xl border border-slate-200/90 bg-white shadow-sm overflow-hidden mb-8">
          <div className="overflow-x-auto">
            <div className="min-w-[860px]">
              {/* Table Column Headers: 3 + 2 + 2 + 3 + 2 = 12 columns perfectly filled */}
              <div className="grid grid-cols-12 text-xs font-mono uppercase bg-slate-50/80 px-6 py-4 border-b border-slate-200 items-center">
                <div className="col-span-3 font-bold text-slate-700 tracking-wider">
                  Operating Dimension
                </div>
                <div className="col-span-2 text-center text-slate-500 font-semibold">
                  Traditional Consulting
                </div>
                <div className="col-span-2 text-center text-slate-500 font-semibold">
                  Tactical Integrators
                </div>
                <div className="col-span-3 text-center px-1">
                  <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-700 text-white font-bold text-[11px] shadow-sm tracking-wider w-full">
                    <span>LYRA NOVA OPERATOR MODEL</span>
                  </div>
                </div>
                <div className="col-span-2 text-center font-bold text-violet-900 tracking-wider">
                  Delivery Artifact
                </div>
              </div>

              {/* Rows: 3 + 2 + 2 + 3 + 2 = 12 columns */}
              <div className="divide-y divide-slate-100 text-xs">
                {comparisonRows.map((row, idx) => {
                  const Icon = row.icon;
                  return (
                    <div
                      key={idx}
                      className="grid grid-cols-12 px-6 py-4 items-center hover:bg-slate-50/60 transition-colors"
                    >
                      {/* Dimension with Icon (col-span-3) */}
                      <div className="col-span-3 flex items-center gap-3 pr-2">
                        <div className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <span className="font-semibold text-slate-900 text-xs sm:text-sm">
                          {row.dimension}
                        </span>
                      </div>

                      {/* Traditional Consulting (col-span-2) */}
                      <div className="col-span-2 text-center px-2">
                        <div className="inline-flex items-center gap-1.5 text-slate-500 text-xs">
                          <X className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                          <span>{row.traditional}</span>
                        </div>
                      </div>

                      {/* Tactical Integrators (col-span-2) */}
                      <div className="col-span-2 text-center px-2">
                        <div className="inline-flex items-center gap-1.5 text-slate-500 text-xs">
                          <X className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                          <span>{row.integrator}</span>
                        </div>
                      </div>

                      {/* Lyra Nova Operator Model (col-span-3) */}
                      <div className="col-span-3 text-center px-2">
                        <div className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-violet-50 text-violet-900 font-semibold text-xs border border-violet-200/80 shadow-2xs w-full">
                          <Check className="w-4 h-4 text-violet-700 shrink-0 stroke-[2.5]" />
                          <span>{row.lyraNova}</span>
                        </div>
                      </div>

                      {/* Delivery Artifact Link (col-span-2) - Directly Connected */}
                      <div className="col-span-2 text-center px-1">
                        <button
                          onClick={() => handleInspectArtifact(row.artifactKey)}
                          className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-white hover:bg-violet-100 text-violet-800 hover:text-violet-950 border border-violet-200 hover:border-violet-300 text-[11px] font-mono font-semibold transition-all cursor-pointer shadow-2xs group w-full"
                          title="View artifact specimen in interactive viewer"
                        >
                          <FileText className="w-3 h-3 text-violet-600 group-hover:scale-110 transition-transform" />
                          <span className="truncate">{row.artifactName}</span>
                          <span className="text-violet-500 font-bold">↗</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Visual 3-Pillar Spectrum Bar (Replaces wordy paragraphs with high-contrast graphic summary) */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="p-4 rounded-xl border border-slate-200 bg-white flex items-center justify-between text-xs shadow-2xs">
            <div>
              <span className="font-mono text-[10px] uppercase font-bold text-slate-400 block mb-0.5">
                Model 01 · Advisory Only
              </span>
              <span className="font-bold font-heading text-slate-800 text-sm">
                Slides Without Execution
              </span>
            </div>
            <span className="font-mono text-[11px] font-semibold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-md border border-rose-200 shrink-0">
              Zero Tooling
            </span>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 bg-white flex items-center justify-between text-xs shadow-2xs">
            <div>
              <span className="font-mono text-[10px] uppercase font-bold text-slate-400 block mb-0.5">
                Model 02 · Tooling Only
              </span>
              <span className="font-bold font-heading text-slate-800 text-sm">
                Tools Without Operating Model
              </span>
            </div>
            <span className="font-mono text-[11px] font-semibold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-md border border-rose-200 shrink-0">
              Shadow IT Debt
            </span>
          </div>

          <div className="p-4 rounded-xl border-2 border-violet-400 bg-gradient-to-r from-violet-50 to-purple-50 flex items-center justify-between text-xs shadow-xs">
            <div>
              <span className="font-mono text-[10px] uppercase font-bold text-violet-700 block mb-0.5">
                Model 03 · Lyra Nova
              </span>
              <span className="font-bold font-heading text-violet-950 text-sm">
                TOM + Governed Operating System
              </span>
            </div>
            <span className="font-mono text-[11px] font-bold text-violet-900 bg-white px-2.5 py-1 rounded-md border border-violet-300 shrink-0 shadow-2xs">
              4.2× Velocity
            </span>
          </div>
        </div>

        {/* Clean, Non-Wordy Executive CTA Bar */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-violet-100 flex items-center justify-center text-violet-700 shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold font-heading text-slate-900">
                Identify your operational friction points in 15 minutes.
              </div>
              <div className="text-[11px] text-slate-500">
                Direct partner diagnostic with deterministic gap analysis and fixed-scope sprint roadmap.
              </div>
            </div>
          </div>

          <button
            onClick={onRequestDiagnostic}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-violet-700 to-indigo-700 hover:from-violet-800 hover:to-indigo-800 rounded-xl shadow-md shadow-violet-500/20 hover:scale-[1.02] transition-all whitespace-nowrap cursor-pointer shrink-0"
          >
            <span>Assess Your Operating Gap</span>
            <ArrowRight className="w-3.5 h-3.5 text-violet-200" />
          </button>
        </div>
      </div>
    </section>
  );
};
