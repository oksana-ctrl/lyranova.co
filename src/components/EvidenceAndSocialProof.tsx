import React from 'react';
import { Quote, ArrowUpRight } from 'lucide-react';

interface EvidenceAndSocialProofProps {
  onRequestDiagnostic: (studyTitle?: string) => void;
}

export const EvidenceAndSocialProof: React.FC<EvidenceAndSocialProofProps> = ({ onRequestDiagnostic }) => {
  const caseStudies = [
    {
      sector: 'Mid-Market Specialty Engineering & Fabrication',
      scale: '$38M ARR · 140 Headcount',
      headline: 'Compressing fulfillment turnaround by 77% while recovering C$1.2M in trapped WIP.',
      beforeState: 'Engineering-to-manufacturing handoff stalled across 14 fragmented spreadsheets. Founder was the sole arbiter of daily job scheduling; deliveries ran 35 days behind schedule.',
      intervention: 'Executed a 3-week Clarity Sprint followed by an 8-week Target Operating Model deployment. Introduced unified job dispatch logic and a 45-minute weekly PMO cadence.',
      outcomes: [
        { metric: '-77%', label: 'Turnaround delay (from 35 days to 8 days)' },
        { metric: '+3.4 pts', label: 'Gross margin expansion on custom jobs' },
        { metric: 'C$1.2M', label: 'Unbilled work-in-progress cleared in 60 days' },
      ],
      executiveQuote:
        'Lyra Nova didn’t give us another slide deck or tell us to adopt expensive enterprise software. They built the operational cadence our leadership team was desperately missing.',
      attribution: 'Chief Operating Officer, Industrial Manufacturing Group',
    },
    {
      sector: 'Private Equity-Backed Multi-Unit Services Rollup',
      scale: '$64M ARR · 6 Regional Entities',
      headline: 'Consolidating 6 acquired entities into a unified operating core in 90 days.',
      beforeState: 'Post-acquisition chaos: 4 conflicting ERPs, disparate customer SLAs, and board-level financial reports delayed until Day 24 of each subsequent month.',
      intervention: 'Architected a middle-office data harmonization bridge. Mapped cross-entity data taxonomies without forcing a disruptive 18-month ERP overhaul.',
      outcomes: [
        { metric: 'Day 4', label: 'Month-end close achieved (down from Day 24)' },
        { metric: 'C$340k/yr', label: 'Redundant software license consolidation' },
        { metric: '100%', label: 'Executive visibility into unit-level gross margins' },
      ],
      executiveQuote:
        'The operational clarity sprint saved our investment committee at least 9 months of trial-and-error. They operate with the rigor of top-tier partners and the speed of operators.',
      attribution: 'Operating Partner, Private Equity Growth Fund',
    },
    {
      sector: 'High-Growth Tech-Enabled Professional Services',
      scale: '$18M ARR · 85 Knowledge Workers',
      headline: 'Eliminating founder bottleneck and lifting on-time delivery from 48% to 92%.',
      beforeState: 'Rapid ARR growth had shattered delivery consistency. Scope creep plagued 60% of accounts, and the CEO spent 20 hours weekly resolving internal escalations.',
      intervention: 'Installed the Lyra Nova Fractional COO and PMO operating rhythm. Deployed automated statement-of-work validation and deterministic milestone tracking.',
      outcomes: [
        { metric: '92%', label: 'On-time delivery rate (up from 48%)' },
        { metric: '+18 hrs/wk', label: 'Reclaimed executive focus for the CEO' },
        { metric: '0%', label: 'Voluntary senior operator turnover post-rollout' },
      ],
      executiveQuote:
        'We stopped dropping balls between sales and delivery. The operating system gave our directors predictable guardrails and let me get back to strategic growth.',
      attribution: 'Founder & CEO, Specialized Advisory Firm',
    },
  ];

  return (
    <section id="evidence" className="py-20 lg:py-28 border-b border-slate-200/90 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-widest text-violet-700 font-semibold mb-3">
              Proof & Quantified Rigor · Case Blueprints
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-slate-900 tracking-tight text-balance">
              Demonstrated outcomes across mid-market scale.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md">
            Concrete evidence from recent executive interventions. No vanity metrics or theoretical projections.
          </p>
        </div>

        {/* In-Depth Case Study Dossiers */}
        <div className="space-y-12 mb-16">
          {caseStudies.map((study, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200 bg-[#FAFAFD] p-7 lg:p-10 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 mb-6">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
                  <span className="text-violet-700 font-semibold">{study.sector}</span>
                  <span>·</span>
                  <span>{study.scale}</span>
                </div>
                <div className="text-xs font-mono text-slate-400">
                  CONFIDENTIAL EXECUTIVE RECORD // REF-{idx + 1}
                </div>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold font-heading text-slate-900 mb-6">
                {study.headline}
              </h3>

              <div className="grid lg:grid-cols-12 gap-8 items-start mb-8">
                {/* Challenge & Operating Model Architecture */}
                <div className="lg:col-span-7 space-y-4">
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-rose-700 font-semibold mb-1">
                      The Operational Reality Before
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {study.beforeState}
                    </p>
                  </div>

                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-violet-700 font-semibold mb-1">
                      The Lyra Nova Architecture & Cadence
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {study.intervention}
                    </p>
                  </div>

                  {/* Attributable Quote Block */}
                  <div className="p-4 rounded-lg bg-white border border-slate-200 mt-4 shadow-2xs">
                    <Quote className="w-5 h-5 text-violet-400 mb-2" />
                    <p className="text-xs italic text-slate-700 leading-relaxed mb-2 font-serif">
                      "{study.executiveQuote}"
                    </p>
                    <div className="text-[11px] font-mono text-slate-500 font-semibold">
                      — {study.attribution}
                    </div>
                  </div>
                </div>

                {/* Quantified Outcome Card Strip */}
                <div className="lg:col-span-5 grid grid-cols-1 gap-3">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold mb-1">
                    Verified Outcomes
                  </div>
                  {study.outcomes.map((item, oIdx) => (
                    <div
                      key={oIdx}
                      className="p-4 rounded-xl bg-white border border-slate-200 flex items-center justify-between shadow-2xs"
                    >
                      <div className="text-xs font-medium text-slate-700 max-w-[200px]">
                        {item.label}
                      </div>
                      <div className="text-2xl font-bold font-heading text-slate-900 tabular-nums text-right">
                        {item.metric}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Link */}
              <div className="pt-4 border-t border-slate-200 flex justify-end">
                <button
                  onClick={() => onRequestDiagnostic(study.sector)}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-violet-700 hover:text-violet-900 transition-colors cursor-pointer"
                >
                  <span>Request Similar Architecture Blueprint</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Global Strategy Analysis Callout */}
        <div className="rounded-2xl border border-slate-200 bg-[#FAFAFD] p-8 shadow-2xs">
          <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
            <div>
              <div className="text-3xl font-bold font-heading text-slate-900 tabular-nums mb-1">
                74%
              </div>
              <div className="text-xs text-slate-600 leading-normal">
                Of executive operators identify the "Middle-Office Handshake" as their single largest source of margin leakage.
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold font-heading text-slate-900 tabular-nums mb-1">
                &lt; 30 Days
              </div>
              <div className="text-xs text-slate-600 leading-normal">
                Time required to achieve operational break-even on the initial Clarity Sprint through recovered capacity.
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold font-heading text-slate-900 tabular-nums mb-1">
                Zero
              </div>
              <div className="text-xs text-slate-600 leading-normal">
                Disruption to ongoing customer revenue during Target Operating Model deployment sprints.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
