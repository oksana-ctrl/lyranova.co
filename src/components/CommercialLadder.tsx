import React from 'react';
import { ArrowUpRight, Check, ShieldCheck, Sparkles, Clock, CheckCircle2 } from 'lucide-react';

interface CommercialLadderProps {
  onRequestDiagnostic: (tierName?: string) => void;
  onOpenFramework: () => void;
}

export const CommercialLadder: React.FC<CommercialLadderProps> = ({
  onRequestDiagnostic,
  onOpenFramework,
}) => {
  return (
    <section id="commercial" className="py-16 lg:py-20 border-b border-slate-200/90 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-widest text-violet-700 font-bold mb-2">
              Commercial Progression Architecture · Fixed Scope
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-slate-900 tracking-tight text-balance">
              Predictable investment. Zero open-ended agency billing.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md">
            Our tiered progression lowers engagement friction, proving tangible operational ROI before committing to a full enterprise Operating System Build.
          </p>
        </div>

        {/* 3-Tier Restrained Editorial Engagement Architecture */}
        <div className="grid lg:grid-cols-3 gap-8 items-stretch mb-12">
          {/* Tier 1: Operational Clarity Sprint */}
          <div className="rounded-2xl border border-slate-200 bg-[#FAFAFD] p-7 flex flex-col justify-between hover:border-violet-300 transition-all shadow-2xs group">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-5">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold">
                  TIER 01 · LOW-FRICTION ONRAMP
                </span>
                <span className="text-xs font-mono text-violet-700 font-bold">2-3 WEEKS</span>
              </div>

              <h3 className="text-2xl font-bold font-heading text-slate-900 mb-1">
                Operational Clarity Sprint
              </h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-3xl font-bold font-heading text-slate-900 tabular-nums">
                  C$7,500+
                </span>
                <span className="text-xs font-mono text-slate-500 font-medium">Fixed Milestone</span>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed mb-5">
                Rapid executive triage. Audit middle-office operations, map hidden bottlenecks, and deliver an actionable Target Operating Model (TOM) specification.
              </p>

              <div className="space-y-2.5 pt-4 border-t border-slate-200">
                <div className="text-[11px] font-mono text-slate-500 uppercase tracking-wider mb-2 font-bold">
                  Key Sprint Deliverables
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-700">
                  <Check className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                  <span>Comprehensive middle-office bottleneck audit</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-700">
                  <Check className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                  <span>Target Operating Model (TOM) blueprint & roadmap</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-700">
                  <Check className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                  <span>Immediate 30-day low-hanging friction wins</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-700">
                  <Check className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                  <span>Executive & Board alignment debrief (60 min)</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-200">
              <button
                onClick={() => onRequestDiagnostic('Clarity Sprint (C$7,500+)')}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-800 bg-white hover:bg-violet-50 hover:text-violet-900 border border-slate-300 hover:border-violet-400 rounded-xl transition-all cursor-pointer shadow-xs group-hover:shadow-sm"
              >
                <span>Request Clarity Sprint</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-violet-700" />
              </button>
            </div>
          </div>

          {/* Tier 2: Operating System Build (Lilac Marquee Tier - Highly Visible CTA) */}
          <div className="rounded-2xl border-2 border-violet-500 bg-gradient-to-b from-violet-50/80 via-white to-white p-7 flex flex-col justify-between relative shadow-lg shadow-purple-900/10 group">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-violet-700 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-sm">
              MOST SELECTED TRANSFORMATION
            </div>

            <div>
              <div className="flex items-center justify-between pb-3 border-b border-violet-200 mb-5 pt-1">
                <span className="text-xs font-mono uppercase tracking-wider text-violet-800 font-bold">
                  TIER 02 · FULL OS BUILD
                </span>
                <span className="text-xs font-mono text-slate-900 font-bold">8-12 WEEKS</span>
              </div>

              <h3 className="text-2xl font-bold font-heading text-slate-900 mb-1">
                Operating System Build
              </h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-3xl font-bold font-heading text-slate-900 tabular-nums">
                  C$25k-$45k
                </span>
                <span className="text-xs font-mono text-violet-700 font-semibold">Phased Milestones</span>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed mb-5">
                End-to-end execution. We build and institutionalize your enterprise Operating System, deploying PMO cadence, RACI accountability, and governed middle-office automation.
              </p>

              <div className="space-y-2.5 pt-4 border-t border-violet-200/80">
                <div className="text-[11px] font-mono text-violet-800 uppercase tracking-wider mb-2 font-bold">
                  Full Transformation Scope
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-800">
                  <Check className="w-4 h-4 text-violet-700 shrink-0 mt-0.5" />
                  <span>Everything in Clarity Sprint, fully implemented</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-800">
                  <Check className="w-4 h-4 text-violet-700 shrink-0 mt-0.5" />
                  <span>Governed middle-office logic & automated pipelines</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-800">
                  <Check className="w-4 h-4 text-violet-700 shrink-0 mt-0.5" />
                  <span>Weekly PMO operating cadence facilitation</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-800">
                  <Check className="w-4 h-4 text-violet-700 shrink-0 mt-0.5" />
                  <span>Complete team training & sovereign handover</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-violet-200">
              <button
                onClick={() => onRequestDiagnostic('Operating System Build (C$25k-$45k)')}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-violet-700 via-purple-700 to-indigo-700 hover:from-violet-800 hover:to-indigo-800 rounded-xl transition-all shadow-md shadow-violet-500/30 hover:shadow-lg hover:shadow-violet-500/45 hover:scale-[1.01] active:scale-[0.98] cursor-pointer border border-violet-400/30"
              >
                <span>Request OS Build Diagnostic</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-violet-200" />
              </button>
            </div>
          </div>

          {/* Tier 3: Fractional COO & Board Governance Retainer */}
          <div className="rounded-2xl border border-slate-200 bg-[#FAFAFD] p-7 flex flex-col justify-between hover:border-violet-300 transition-all shadow-2xs group">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-5">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold">
                  TIER 03 · STRATEGIC OPERATOR
                </span>
                <span className="text-xs font-mono text-purple-700 font-bold">ONGOING</span>
              </div>

              <h3 className="text-2xl font-bold font-heading text-slate-900 mb-1">
                Fractional COO Retainer
              </h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-3xl font-bold font-heading text-slate-900 tabular-nums">
                  Retainer
                </span>
                <span className="text-xs font-mono text-slate-500 font-medium">Board Discretion</span>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed mb-5">
                Sustained executive leverage. Ongoing operational partnership for CEOs and boards navigating acquisitions, rapid headcount growth, or continuous operating model refinement.
              </p>

              <div className="space-y-2.5 pt-4 border-t border-slate-200">
                <div className="text-[11px] font-mono text-slate-500 uppercase tracking-wider mb-2 font-bold">
                  Retainer Mandate
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-700">
                  <Check className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                  <span>Monthly board & executive steering reviews</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-700">
                  <Check className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                  <span>Quarterly stress testing & capacity governance</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-700">
                  <Check className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                  <span>Senior hiring assessment for key VP Ops roles</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-700">
                  <Check className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                  <span>On-demand executive escalation & strategic triage</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-200">
              <button
                onClick={() => onRequestDiagnostic('Fractional COO Retainer')}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-800 bg-white hover:bg-purple-50 hover:text-purple-900 border border-slate-300 hover:border-purple-400 rounded-xl transition-all cursor-pointer shadow-xs group-hover:shadow-sm"
              >
                <span>Request Executive Briefing</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-purple-700" />
              </button>
            </div>
          </div>
        </div>

        {/* Commercial Assurance Bar */}
        <div className="p-5 rounded-xl bg-[#FAFAFD] border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-5 text-xs text-slate-600">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-violet-600 shrink-0" />
            <span>
              All engagements operate under bilateral non-disclosure agreements, fixed milestones, and strict data sovereignty.
            </span>
          </div>
          <button
            onClick={onOpenFramework}
            className="text-violet-700 hover:text-violet-900 font-semibold underline underline-offset-4 whitespace-nowrap cursor-pointer"
          >
            Review Sample Scope of Work & Deliverables Guide
          </button>
        </div>
      </div>
    </section>
  );
};
