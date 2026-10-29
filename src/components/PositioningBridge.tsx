import React from 'react';
import { X, Check, ArrowRight } from 'lucide-react';

interface PositioningBridgeProps {
  onRequestDiagnostic: () => void;
}

export const PositioningBridge: React.FC<PositioningBridgeProps> = ({ onRequestDiagnostic }) => {
  return (
    <section id="positioning" className="py-20 lg:py-28 border-b border-slate-200/90 bg-[#FAFAFD]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="text-xs font-mono uppercase tracking-widest text-violet-700 font-semibold mb-3">
            Positioning Analysis · The Market Dilemma
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-slate-900 tracking-tight mb-5 text-balance">
            Why scale-ups reject consulting theatre and dev agency sprawl.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Mid-market companies ($10M–$150M ARR) typically oscillate between two unsatisfying extremes when attempting to scale operations. Lyra Nova was founded to bridge this structural gap.
          </p>
        </div>

        {/* 3-Column Comparative Architecture */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch mb-14">
          {/* Column 1: Traditional Management Consulting */}
          <div className="rounded-xl border border-slate-200 bg-white p-7 flex flex-col justify-between shadow-2xs hover:border-slate-300 transition-all">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
                <span className="font-heading font-semibold text-slate-800 text-sm">
                  Traditional Management Consulting
                </span>
                <span className="text-[11px] font-mono text-slate-400 uppercase">
                  Advisory Only
                </span>
              </div>
              <h3 className="text-xl font-bold font-heading text-slate-900 mb-3">
                Slides Without Execution
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                120-slide strategy decks, abstract matrices, and junior analyst billable hours. Leaves leadership with high-level theory but zero working tools or implementation accountability.
              </p>

              <div className="space-y-3 pt-4 border-t border-slate-100">
                <div className="flex items-start gap-2.5 text-xs text-slate-600">
                  <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>No operational build or tooling implementation</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-600">
                  <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>Team reverts to old habits the day consultants depart</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-600">
                  <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>C$150k+ engagements with unverified ROI</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100 text-xs font-mono text-slate-400">
              OUTCOME: Strategic paralysis & unused slide decks
            </div>
          </div>

          {/* Column 2: Low-Code Automation Dev Shops */}
          <div className="rounded-xl border border-slate-200 bg-white p-7 flex flex-col justify-between shadow-2xs hover:border-slate-300 transition-all">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
                <span className="font-heading font-semibold text-slate-800 text-sm">
                  No-Code / Dev Agencies
                </span>
                <span className="text-[11px] font-mono text-slate-400 uppercase">
                  Tooling Only
                </span>
              </div>
              <h3 className="text-xl font-bold font-heading text-slate-900 mb-3">
                Tools Without Operating Models
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                Zapier and Airtable contractors who automate broken processes. Lacks executive context, governance, or P&L understanding, generating fragile shadow IT and organizational chaos.
              </p>

              <div className="space-y-3 pt-4 border-t border-slate-100">
                <div className="flex items-start gap-2.5 text-xs text-slate-600">
                  <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>No organizational design or executive governance</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-600">
                  <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>Automates dysfunctional workflows faster</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-600">
                  <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>Breaks silently without enterprise audit logs</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100 text-xs font-mono text-slate-400">
              OUTCOME: Fragile technical debt & duct-taped tools
            </div>
          </div>

          {/* Column 3: The Lyra Nova Operating Model (Lilac & White Highlight) */}
          <div className="rounded-xl border-2 border-violet-400 bg-gradient-to-b from-violet-50/70 via-white to-white p-7 flex flex-col justify-between relative shadow-md shadow-violet-900/5">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-violet-200 mb-5">
                <span className="font-heading font-bold text-violet-800 text-sm">
                  Lyra Nova Approach
                </span>
                <span className="text-[11px] font-mono font-semibold text-violet-700 uppercase">
                  Executive Operator + Systems
                </span>
              </div>
              <h3 className="text-xl font-bold font-heading text-slate-900 mb-3">
                Target Operating Models & Governed Systems
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                We combine board-level executive judgment with disciplined operational architecture. We design the Target Operating Model first, establish the PMO cadence, and orchestrate enterprise-grade middle-office systems.
              </p>

              <div className="space-y-3 pt-4 border-t border-violet-100">
                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                  <Check className="w-4 h-4 text-violet-700 shrink-0 mt-0.5" />
                  <span>Executive accountability: Fractional COO & operating partner</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                  <Check className="w-4 h-4 text-violet-700 shrink-0 mt-0.5" />
                  <span>Governed middle-office architecture: Humans in the loop with strict verification</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                  <Check className="w-4 h-4 text-violet-700 shrink-0 mt-0.5" />
                  <span>Fixed-scope, transparent milestones: C$7.5k sprints to C$45k builds</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-violet-200 text-xs font-mono text-violet-900 font-semibold">
              OUTCOME: Predictable EBITDA expansion & board confidence
            </div>
          </div>
        </div>

        {/* Clarifying Note on AI & Technical Deployment */}
        <div className="p-6 rounded-xl bg-white border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xs">
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-wider text-violet-700 font-semibold mb-1">
              Architectural Boundary & Technical Governance
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              <strong className="text-slate-900 font-semibold">Strategic Architecture vs. Technical Deployment:</strong> Lyra Nova provides the strategic operating model, data taxonomy, PMO governance, and technical architecture specifications. For heavy production software engineering, we coordinate directly with your internal engineering teams or certified integration partners under our strict PMO supervision to prevent scope ambiguity.
            </p>
          </div>
          <button
            onClick={onRequestDiagnostic}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-900 bg-slate-100 hover:bg-violet-50 hover:text-violet-800 border border-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Assess Your Operating Gap</span>
            <ArrowRight className="w-3.5 h-3.5 text-violet-700" />
          </button>
        </div>
      </div>
    </section>
  );
};
