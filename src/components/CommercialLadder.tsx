import React from 'react';
import { ArrowUpRight, Check, ShieldCheck } from 'lucide-react';

interface CommercialLadderProps {
  onRequestDiagnostic: (tierName?: string) => void;
  onOpenFramework: () => void;
}

export const CommercialLadder: React.FC<CommercialLadderProps> = ({
  onRequestDiagnostic,
  onOpenFramework,
}) => {
  return (
    <section id="commercial" className="py-20 lg:py-28 border-b border-slate-200/90 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-widest text-violet-700 font-semibold mb-3">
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
        <div className="grid lg:grid-cols-3 gap-8 items-stretch mb-16">
          {/* Tier 1: Operational Clarity Sprint */}
          <div className="rounded-2xl border border-slate-200 bg-[#FAFAFD] p-8 flex flex-col justify-between hover:border-slate-300 transition-all shadow-2xs">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
                  TIER 01 · LOW-FRICTION ONRAMP
                </span>
                <span className="text-xs font-mono text-violet-700 font-bold">2–3 WEEKS</span>
              </div>

              <h3 className="text-2xl font-bold font-heading text-slate-900 mb-2">
                Operational Clarity Sprint
              </h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-3xl font-bold font-heading text-slate-900 tabular-nums">
                  C$7,500+
                </span>
                <span className="text-xs font-mono text-slate-500">Fixed Milestone</span>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                Rapid executive triage. We audit your middle-office operations, map invisible friction points, and deliver an actionable Target Operating Model (TOM) specification.
              </p>

              <div className="space-y-3 pt-6 border-t border-slate-200">
                <div className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-2 font-semibold">
                  Key Sprint Deliverables
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                  <Check className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                  <span>Comprehensive middle-office bottleneck audit</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                  <Check className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                  <span>Target Operating Model (TOM) blueprint & roadmap</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                  <Check className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                  <span>Immediate 30-day low-hanging friction wins</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                  <Check className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                  <span>Executive & Board alignment debrief (60 min)</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200">
              <button
                onClick={() => onRequestDiagnostic('Clarity Sprint (C$7,500+)')}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-800 bg-white hover:bg-violet-50 hover:text-violet-900 border border-slate-200 rounded-md transition-colors cursor-pointer shadow-2xs"
              >
                <span>Request Clarity Sprint</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-violet-700" />
              </button>
            </div>
          </div>

          {/* Tier 2: Operating System Build (Lilac Marquee Tier) */}
          <div className="rounded-2xl border-2 border-violet-400 bg-gradient-to-b from-violet-50/70 via-white to-white p-8 flex flex-col justify-between relative shadow-md shadow-violet-900/5">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-violet-200 mb-6">
                <span className="text-xs font-mono uppercase tracking-wider text-violet-800 font-bold">
                  TIER 02 · FULL SYSTEM TRANSFORMATION
                </span>
                <span className="text-xs font-mono text-slate-900 font-bold">8–12 WEEKS</span>
              </div>

              <h3 className="text-2xl font-bold font-heading text-slate-900 mb-2">
                Operating System Build
              </h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-3xl font-bold font-heading text-slate-900 tabular-nums">
                  C$25,000–$45,000
                </span>
                <span className="text-xs font-mono text-violet-700 font-medium">Phased Scope</span>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                End-to-end execution. We build and institutionalize your enterprise Operating System—deploying PMO cadence, RACI accountability, and governed middle-office automation.
              </p>

              <div className="space-y-3 pt-6 border-t border-violet-100">
                <div className="text-xs font-mono text-violet-800 uppercase tracking-wider mb-2 font-semibold">
                  Full Transformation Scope
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                  <Check className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                  <span>Everything in Clarity Sprint, fully implemented</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                  <Check className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                  <span>Governed middle-office logic & automated pipelines</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                  <Check className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                  <span>Weekly PMO operating cadence installation & facilitation</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                  <Check className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                  <span>Complete team training, documentation & sovereign handoff</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-violet-200">
              <button
                onClick={() => onRequestDiagnostic('Operating System Build (C$25k-$45k)')}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-violet-700 hover:bg-violet-800 rounded-md transition-colors cursor-pointer shadow-sm hover:shadow"
              >
                <span>Request OS Build Diagnostic</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Tier 3: Fractional COO & Board Governance Retainer */}
          <div className="rounded-2xl border border-slate-200 bg-[#FAFAFD] p-8 flex flex-col justify-between hover:border-slate-300 transition-all shadow-2xs">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
                  TIER 03 · STRATEGIC OPERATOR
                </span>
                <span className="text-xs font-mono text-purple-700 font-bold">ONGOING</span>
              </div>

              <h3 className="text-2xl font-bold font-heading text-slate-900 mb-2">
                Fractional COO & Board Retainer
              </h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-3xl font-bold font-heading text-slate-900 tabular-nums">
                  Retainer
                </span>
                <span className="text-xs font-mono text-slate-500">Board Discretion</span>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                Sustained executive leverage. Ongoing operational partnership for CEOs and boards navigating acquisitions, rapid headcount growth, or continuous operating model refinement.
              </p>

              <div className="space-y-3 pt-6 border-t border-slate-200">
                <div className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-2 font-semibold">
                  Retainer Mandate
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                  <Check className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                  <span>Active attendance at monthly board & executive reviews</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                  <Check className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                  <span>Quarterly operational stress testing & capacity governance</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                  <Check className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                  <span>Senior hiring assessment for key VP Operations & PMO roles</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                  <Check className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                  <span>On-demand executive escalation & strategic triage</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200">
              <button
                onClick={() => onRequestDiagnostic('Fractional COO Retainer')}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-800 bg-white hover:bg-purple-50 hover:text-purple-900 border border-slate-200 rounded-md transition-colors cursor-pointer shadow-2xs"
              >
                <span>Request Executive Briefing</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-purple-700" />
              </button>
            </div>
          </div>
        </div>

        {/* Commercial Assurance Bar */}
        <div className="p-6 rounded-xl bg-[#FAFAFD] border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-600">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-violet-600 shrink-0" />
            <span>
              All engagements operate under bilateral non-disclosure agreements, fixed milestones, and strict data sovereignty.
            </span>
          </div>
          <button
            onClick={onOpenFramework}
            className="text-violet-700 hover:text-violet-900 font-medium underline underline-offset-4 whitespace-nowrap cursor-pointer"
          >
            Review Sample Scope of Work & Deliverables Guide
          </button>
        </div>
      </div>
    </section>
  );
};
