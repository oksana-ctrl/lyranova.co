import React, { useState } from 'react';
import { Quote, ArrowUpRight, CheckCircle2, AlertCircle, Clock, TrendingUp, DollarSign, Calendar, Layers } from 'lucide-react';

interface EvidenceAndSocialProofProps {
  onRequestDiagnostic: (studyTitle?: string) => void;
}

export const EvidenceAndSocialProof: React.FC<EvidenceAndSocialProofProps> = ({ onRequestDiagnostic }) => {
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);

  const caseStudies = [
    {
      id: 'engineering',
      sector: 'Precision Engineering & Industrial Manufacturing',
      scale: '$38M ARR · 140 Headcount',
      headline: 'Compressing fulfillment turnaround by 77% and recovering C$1.2M in trapped working capital',
      challengePoints: [
        'Handoffs stalled across 14 disconnected spreadsheets',
        'Founder was sole bottleneck for daily job dispatch',
        'Deliveries ran 35 days behind scheduled SLA',
      ],
      solutionPoints: [
        'Unified job dispatch logic & central schedule engine',
        '45-minute weekly executive PMO cadence installed',
        'Deterministic RACI matrix eliminating escalation loops',
      ],
      metrics: [
        {
          label: 'Fulfillment Turnaround',
          before: '35 Days',
          after: '8 Days',
          delta: '-77% Delay',
          beforeWidth: '100%',
          afterWidth: '23%',
          icon: Clock,
          highlight: 'positive',
        },
        {
          label: 'Gross Margin on Custom Runs',
          before: '26.8%',
          after: '30.2%',
          delta: '+3.4 pts Lift',
          beforeWidth: '70%',
          afterWidth: '92%',
          icon: TrendingUp,
          highlight: 'positive',
        },
        {
          label: 'Trapped Unbilled WIP',
          before: 'C$1.2M Stalled',
          after: 'C$0 Trapped',
          delta: '100% Cleared (60d)',
          beforeWidth: '90%',
          afterWidth: '0%',
          icon: DollarSign,
          highlight: 'positive',
        },
      ],
      timeline: [
        { phase: 'Weeks 1-3', title: 'Clarity Sprint', desc: 'Identified 14 spreadsheet choke points' },
        { phase: 'Weeks 4-9', title: 'TOM Deployment', desc: 'Installed central dispatch logic & PMO' },
        { phase: 'Weeks 10+', title: 'Sovereign Run', desc: 'Autonomous internal operation' },
      ],
      quote: 'Lyra Nova didn’t give us another slide deck. They built the operational cadence and dispatch logic our leadership team desperately needed.',
      author: 'Chief Operating Officer, Industrial Manufacturing Group',
    },
    {
      id: 'pe-rollup',
      sector: 'PE-Backed Multi-Unit Services Rollup',
      scale: '$64M ARR · 6 Regional Entities',
      headline: 'Consolidating 6 acquired operating units into a unified core in 90 days',
      challengePoints: [
        'Post-acquisition chaos across 4 conflicting ERPs',
        'Board financial reports delayed until Day 24 of each month',
        'Duplicate software licenses draining C$340k annually',
      ],
      solutionPoints: [
        'Middle-office data harmonization bridge without ERP overhaul',
        'Standardized SLA tracking and unified gross margin ledger',
        'Single executive source of truth for portfolio partners',
      ],
      metrics: [
        {
          label: 'Month-End Close Cadence',
          before: 'Day 24',
          after: 'Day 4',
          delta: '-20 Days',
          beforeWidth: '100%',
          afterWidth: '17%',
          icon: Calendar,
          highlight: 'positive',
        },
        {
          label: 'Software License Overhead',
          before: 'C$510k/yr',
          after: 'C$170k/yr',
          delta: '-C$340k Savings',
          beforeWidth: '85%',
          afterWidth: '28%',
          icon: DollarSign,
          highlight: 'positive',
        },
        {
          label: 'Unit Margin Visibility',
          before: '35% (Estimated)',
          after: '100% Real-Time',
          delta: 'Full Transparency',
          beforeWidth: '35%',
          afterWidth: '100%',
          icon: TrendingUp,
          highlight: 'positive',
        },
      ],
      timeline: [
        { phase: 'Weeks 1-3', title: 'Data Audit', desc: 'Cross-entity taxonomy harmonization' },
        { phase: 'Weeks 4-10', title: 'Ledger Bridge', desc: 'Automated mid-office reconciliation' },
        { phase: 'Weeks 11+', title: 'Board Cadence', desc: 'Day-4 closing protocol operational' },
      ],
      quote: 'The operational clarity sprint saved our investment committee at least 9 months of trial-and-error. They operate with partner rigor and operator speed.',
      author: 'Operating Partner, Private Equity Growth Fund',
    },
    {
      id: 'tech-services',
      sector: 'High-Growth Tech-Enabled Professional Services',
      scale: '$18M ARR · 85 Knowledge Workers',
      headline: 'Eliminating founder bottleneck and raising on-time delivery from 48% to 92%',
      challengePoints: [
        'Rapid growth broke delivery consistency across client tiers',
        'Scope creep eroded gross margins on 60% of accounts',
        'CEO consumed by 20 hours weekly in operational firefighting',
      ],
      solutionPoints: [
        'Embedded Fractional COO cadence and sprint delivery guardrails',
        'Automated statement-of-work milestones and gate approvals',
        'Reallocated founder to strategic accounts and sovereign leadership',
      ],
      metrics: [
        {
          label: 'On-Time Client Delivery',
          before: '48%',
          after: '92%',
          delta: '+44 pts Jump',
          beforeWidth: '48%',
          afterWidth: '92%',
          icon: CheckCircle2,
          highlight: 'positive',
        },
        {
          label: 'CEO Firefighting Overhead',
          before: '20 hrs/wk',
          after: '2 hrs/wk',
          delta: '+18 hrs Reclaimed',
          beforeWidth: '100%',
          afterWidth: '10%',
          icon: Clock,
          highlight: 'positive',
        },
        {
          label: 'Senior Operator Retention',
          before: '72%',
          after: '100%',
          delta: 'Zero Turnover Post-OS',
          beforeWidth: '72%',
          afterWidth: '100%',
          icon: Layers,
          highlight: 'positive',
        },
      ],
      timeline: [
        { phase: 'Weeks 1-2', title: 'Bottleneck Triage', desc: 'Executive time audit & scope leakage analysis' },
        { phase: 'Weeks 3-7', title: 'OS Deployment', desc: 'Milestone governance & SOW gate installation' },
        { phase: 'Weeks 8+', title: 'Fractional PMO', desc: 'Sustainable executive governance handover' },
      ],
      quote: 'We stopped dropping balls between sales and delivery. The operating system gave our directors predictable guardrails and let me get back to strategic growth.',
      author: 'Founder & CEO, Specialized Advisory Firm',
    },
  ];

  const currentStudy = caseStudies[activeCaseIdx];

  return (
    <section id="evidence" className="py-20 lg:py-28 border-b border-slate-200/90 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-widest text-violet-700 font-semibold mb-3">
              Quantified Outcomes · Executive Case Dossiers
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-slate-900 tracking-tight text-balance">
              Demonstrated outcomes across mid-market scale.
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Visualized before vs. after metrics from recent executive engagements. Concrete operational proof, zero vanity slides.
          </p>
        </div>

        {/* Sector Tabs: Instant C-Level Navigation */}
        <div className="flex flex-wrap gap-2.5 mb-8 border-b border-slate-200 pb-4">
          {caseStudies.map((study, idx) => {
            const isActive = idx === activeCaseIdx;
            return (
              <button
                key={study.id}
                onClick={() => setActiveCaseIdx(idx)}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-150 cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? 'bg-violet-700 text-white shadow-md shadow-violet-500/20'
                    : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700'
                }`}
              >
                <span>{study.sector}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                    isActive ? 'bg-violet-800 text-violet-200' : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {study.scale.split('·')[0].trim()}
                </span>
              </button>
            );
          })}
        </div>

        {/* Visualized Case Study Card */}
        <div className="rounded-2xl border border-slate-200 bg-[#FAFAFD] p-6 lg:p-9 shadow-sm transition-all duration-300">
          {/* Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 mb-6">
            <div>
              <div className="text-xs font-mono text-violet-700 font-semibold uppercase tracking-wider mb-1">
                {currentStudy.sector} · {currentStudy.scale}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-heading text-slate-900">
                {currentStudy.headline}
              </h3>
            </div>
            <span className="text-[11px] font-mono text-slate-400 bg-white px-2.5 py-1 rounded-md border border-slate-200 shrink-0">
              AUDITED EXECUTIVE RECORD
            </span>
          </div>

          {/* Visual Comparative Metric Bars (Before vs After) */}
          <div className="mb-8">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-violet-600" />
              <span>Quantified Before vs. After Trajectory</span>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {currentStudy.metrics.map((m, mIdx) => {
                const IconComponent = m.icon;
                return (
                  <div
                    key={mIdx}
                    className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs hover:border-violet-300 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-violet-50 flex items-center justify-center text-violet-700">
                          <IconComponent className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-xs font-bold text-slate-900">{m.label}</span>
                      </div>
                      <span className="text-[11px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        {m.delta}
                      </span>
                    </div>

                    {/* Comparative Visual Bar */}
                    <div className="space-y-2 pt-1">
                      {/* Before Bar */}
                      <div>
                        <div className="flex justify-between text-[11px] font-mono mb-1">
                          <span className="text-rose-600 font-medium">Before Lyra Nova:</span>
                          <span className="text-rose-700 font-bold">{m.before}</span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-rose-400/80 rounded-full transition-all duration-500"
                            style={{ width: m.beforeWidth }}
                          />
                        </div>
                      </div>

                      {/* After Bar */}
                      <div>
                        <div className="flex justify-between text-[11px] font-mono mb-1">
                          <span className="text-violet-700 font-medium">Post-Deployment:</span>
                          <span className="text-violet-900 font-bold">{m.after}</span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-violet-600 to-indigo-600 rounded-full transition-all duration-500"
                            style={{ width: m.afterWidth }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Visual Architecture & Implementation Flow */}
          <div className="grid lg:grid-cols-12 gap-6 items-stretch mb-8">
            {/* Left: Compact Problem vs Solution Visual Matrix */}
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {/* Challenge Box */}
              <div className="p-4 rounded-xl bg-white border border-rose-200/80 shadow-2xs">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-rose-700 uppercase mb-3">
                  <AlertCircle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                  <span>The Operational Drag</span>
                </div>
                <ul className="space-y-2">
                  {currentStudy.challengePoints.map((pt, pIdx) => (
                    <li key={pIdx} className="text-xs text-slate-600 flex items-start gap-2">
                      <span className="text-rose-500 font-bold shrink-0">✕</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Solution Box */}
              <div className="p-4 rounded-xl bg-white border border-violet-200/80 shadow-2xs">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-violet-700 uppercase mb-3">
                  <CheckCircle2 className="w-3.5 h-3.5 text-violet-600 shrink-0" />
                  <span>Operating System Fix</span>
                </div>
                <ul className="space-y-2">
                  {currentStudy.solutionPoints.map((pt, pIdx) => (
                    <li key={pIdx} className="text-xs text-slate-600 flex items-start gap-2">
                      <span className="text-violet-600 font-bold shrink-0">✓</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: 3-Stage Execution Flow */}
            <div className="lg:col-span-5 p-4 rounded-xl bg-white border border-slate-200 shadow-2xs flex flex-col justify-between">
              <div className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold mb-3 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-violet-600" />
                <span>Intervention Roadmap</span>
              </div>
              <div className="space-y-2.5">
                {currentStudy.timeline.map((step, sIdx) => (
                  <div key={sIdx} className="flex items-start gap-3 text-xs">
                    <span className="font-mono text-[10px] font-bold text-violet-700 bg-violet-50 px-2 py-0.5 rounded border border-violet-200 shrink-0 mt-0.5">
                      {step.phase}
                    </span>
                    <div>
                      <span className="font-bold text-slate-900 mr-1">{step.title}:</span>
                      <span className="text-slate-600">{step.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>Engagement Model:</span>
                <span className="font-bold text-slate-800">Fixed-Price Sprint → Handover</span>
              </div>
            </div>
          </div>

          {/* Attributable Quote & Action Link */}
          <div className="p-4 rounded-xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
            <div className="flex items-start gap-3">
              <Quote className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs italic text-slate-800 font-serif leading-relaxed mb-1">
                  "{currentStudy.quote}"
                </p>
                <div className="text-[11px] font-mono text-slate-500 font-semibold">
                  By {currentStudy.author}
                </div>
              </div>
            </div>

            <button
              onClick={() => onRequestDiagnostic(currentStudy.sector)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-violet-700 hover:bg-violet-800 rounded-lg transition-all duration-150 cursor-pointer shrink-0 shadow-xs whitespace-nowrap self-end sm:self-center"
            >
              <span>Request Blueprint</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Global Strategy Impact Benchmarks */}
        <div className="mt-12 rounded-2xl border border-slate-200 bg-[#FAFAFD] p-6 lg:p-8 shadow-2xs">
          <div className="grid md:grid-cols-3 gap-6 text-center md:text-left">
            <div className="p-3">
              <div className="text-3xl font-bold font-heading text-slate-900 tabular-nums mb-1">
                74%
              </div>
              <div className="text-xs text-slate-600 leading-normal">
                Of executive operators identify the "Middle-Office Handshake" as their single largest source of margin leakage.
              </div>
            </div>
            <div className="p-3 md:border-l md:border-slate-200">
              <div className="text-3xl font-bold font-heading text-slate-900 tabular-nums mb-1">
                &lt; 30 Days
              </div>
              <div className="text-xs text-slate-600 leading-normal">
                Time required to achieve operational break-even on the initial Clarity Sprint through recovered capacity.
              </div>
            </div>
            <div className="p-3 md:border-l md:border-slate-200">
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
