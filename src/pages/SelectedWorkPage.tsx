import React, { useState } from 'react';
import { 
  ArrowUpRight, CheckCircle2, Calendar, Clock, ShieldCheck, 
  Layers, TrendingDown, Check, Sparkles, Building2, Factory, Briefcase, Zap
} from 'lucide-react';
import { SeoMeta } from '../components/SeoMeta';

interface SelectedWorkPageProps {
  onRequestDiagnostic: (studyTopic?: string) => void;
}

export const SelectedWorkPage: React.FC<SelectedWorkPageProps> = ({ onRequestDiagnostic }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'manufacturing' | 'rollup' | 'services'>('all');

  const caseStudies = [
    {
      id: 'manufacturing',
      sector: 'Specialty Engineering & Custom Fabrication',
      category: 'manufacturing',
      context: '$38M ARR · 140 Headcount',
      duration: '11 Weeks',
      image: '/strategy-to-execution.png',
      icon: Factory,
      kpis: [
        { label: 'Turnaround', before: '35 Days', after: '8 Days', badge: '-77% Cycle Time', highlight: true },
        { label: 'Unbilled Backlog', before: 'Accumulating', after: 'Cleared in 60 Days', badge: 'Cash Released' },
        { label: 'Founder Dispatch', before: 'Daily Bottleneck', after: 'Autonomous', badge: '100% Transitioned' },
      ],
      challengeBullets: [
        'Order handoffs stalled across disconnected spreadsheets between engineering and floor production.',
        'Founder was the sole arbiter of daily job scheduling and priority conflicts.',
      ],
      interventionBullets: [
        'Centralized job dispatch rules with unambiguous engineering-to-production decision rights.',
        'Weekly 45-minute PMO delivery rhythm to resolve floor capacity bottlenecks.',
      ],
      deliverables: [
        'Central Dispatch Architecture',
        'Engineering/Ops RACI Matrix',
        'Weekly PMO Operating Rhythm',
      ],
      outcomeBullets: [
        'Turnaround compressed from 5 weeks to 8 business days.',
        'Founder completely stepped back from daily dispatch firefighting.',
      ],
      meter: {
        title: 'Customer Order-to-Delivery Turnaround',
        beforeVal: '35 Days (Spreadsheet Handoffs)',
        afterVal: '8 Days (Central Dispatch)',
        percent: 23,
        reduction: '-77%',
      },
    },
    {
      id: 'rollup',
      sector: 'Multi-Entity Commercial Services Rollup',
      category: 'rollup',
      context: '$64M ARR · 6 Regional Units',
      duration: '12 Weeks',
      image: '/complex-delivery.png',
      icon: Building2,
      kpis: [
        { label: 'Month-End Close', before: 'Day 24', after: 'Day 4', badge: '-83% Close Drag', highlight: true },
        { label: 'SLA Consistency', before: 'Fragmented', after: 'Standardized', badge: '100% Unified' },
        { label: 'Admin Software', before: 'Duplicate Tools', after: 'Harmonized', badge: 'Eliminated Sprawl' },
      ],
      challengeBullets: [
        '6 acquired operating companies operated with disparate tools and conflicting customer SLAs.',
        'Financial reconciliation required 3+ weeks of manual consolidation every month.',
      ],
      interventionBullets: [
        'Designed unified operating model and data taxonomy without forced software replacement.',
        'Instituted synchronized monthly executive review cadences across all regional leaders.',
      ],
      deliverables: [
        'Multi-Entity Data Taxonomy Spec',
        'Harmonized Cross-Unit SLA Charter',
        'Executive Monthly Review Rhythm',
      ],
      outcomeBullets: [
        'Operational and financial close accelerated to within the first week of the month.',
        'Eliminated redundant administrative tool costs and aligned cross-regional reporting.',
      ],
      meter: {
        title: 'Executive Financial & Operational Close Timeline',
        beforeVal: 'Day 24 of Month (Manual Reconciliation)',
        afterVal: 'Day 4 of Month (Harmonized Cadence)',
        percent: 17,
        reduction: '-83%',
      },
    },
    {
      id: 'services',
      sector: 'Tech-Enabled Professional Services',
      category: 'services',
      context: '$18M ARR · 85 Knowledge Workers',
      duration: '10 Weeks + Advisory',
      image: '/leadership-transformation.png',
      icon: Briefcase,
      kpis: [
        { label: 'CEO Firefighting', before: '22 hrs / wk', after: '3 hrs / wk', badge: '-86% Time Drag', highlight: true },
        { label: 'On-Time Milestones', before: 'Frequent Slippage', after: '94% On-Time', badge: 'Delivery Predictability' },
        { label: 'Scope Creep', before: 'Uncontrolled', after: 'Gated SOWs', badge: 'Margin Protected' },
      ],
      challengeBullets: [
        'Rapid client growth caused scope creep and delivery delays across major client accounts.',
        'CEO spent over 20 hours each week resolving internal escalations and client disputes.',
      ],
      interventionBullets: [
        'Standardized project milestone governance with structured scope intake review gates.',
        'Installed rolling 14-day sprint delivery cadences across practice directors.',
      ],
      deliverables: [
        'Delivery Governance & Scope Protocols',
        '14-Day Sprint Cadence Charter',
        'Director Escalation Thresholds',
      ],
      outcomeBullets: [
        'On-time delivery consistency increased markedly across all account tiers.',
        'CEO reclaimed ~19 hours weekly to refocus on strategic partnerships and growth.',
      ],
      meter: {
        title: 'Executive Operational Firefighting Hours',
        beforeVal: '22 Hours / Week (Ad-hoc Escalations)',
        afterVal: '3 Hours / Week (Structured PMO)',
        percent: 14,
        reduction: '-86%',
      },
    },
  ];

  const filteredStudies = activeFilter === 'all' 
    ? caseStudies 
    : caseStudies.filter((s) => s.category === activeFilter);

  return (
    <>
      <SeoMeta
        title="Selected Work — Client Case Studies & Impact"
        description="Review representative anonymized engagements where Lyra Nova helped leadership teams strengthen operating models, delivery rhythms, and operational performance."
        canonicalPath="/selected-work"
      />

      {/* Header */}
      <section className="py-14 lg:py-18 border-b border-slate-200/90 bg-[#FAFAFD] bg-light-architect-grid">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-widest text-violet-700 font-bold mb-3">
              Selected Engagements · Case Studies
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-slate-900 tracking-tight mb-4">
              Proven outcomes in complex operating environments.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mb-6">
              Visualizing how structured operating models, clear governance, and PMO rhythms turn internal friction into accountable execution.
            </p>

            <div className="inline-flex items-center gap-2 p-2.5 px-3.5 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-600 font-mono">
              <ShieldCheck className="w-4 h-4 text-violet-600 shrink-0" />
              <span>Representative anonymized engagements · Client confidentiality strictly maintained</span>
            </div>
          </div>
        </div>
      </section>

      {/* High-Level Visual Metrics Bar */}
      <section className="py-6 border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-3.5 rounded-xl bg-[#FAFAFD] border border-slate-200">
              <span className="text-[10px] font-mono text-slate-500 uppercase block">Cycle Time Reduction</span>
              <span className="text-xl sm:text-2xl font-bold font-heading text-violet-700">-77% to -83%</span>
              <span className="text-[11px] text-slate-500 block mt-0.5">Across core handoffs</span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#FAFAFD] border border-slate-200">
              <span className="text-[10px] font-mono text-slate-500 uppercase block">Financial Close</span>
              <span className="text-xl sm:text-2xl font-bold font-heading text-slate-900">Day 4 vs Day 24</span>
              <span className="text-[11px] text-slate-500 block mt-0.5">Harmonized monthly rhythm</span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#FAFAFD] border border-slate-200">
              <span className="text-[10px] font-mono text-slate-500 uppercase block">Leadership Bandwidth</span>
              <span className="text-xl sm:text-2xl font-bold font-heading text-emerald-700">+15–19 hrs / wk</span>
              <span className="text-[11px] text-slate-500 block mt-0.5">Returned to strategic growth</span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#FAFAFD] border border-slate-200">
              <span className="text-[10px] font-mono text-slate-500 uppercase block">Typical Delivery</span>
              <span className="text-xl sm:text-2xl font-bold font-heading text-slate-900">8–12 Weeks</span>
              <span className="text-[11px] text-slate-500 block mt-0.5">Fixed-milestone architecture</span>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-6 bg-[#FAFAFD] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase mr-2">Filter:</span>
            {[
              { id: 'all', label: 'All Case Studies' },
              { id: 'manufacturing', label: 'Specialty Engineering & Manufacturing' },
              { id: 'rollup', label: 'Commercial Services Rollup' },
              { id: 'services', label: 'Tech-Enabled Professional Services' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id as any)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  activeFilter === tab.id
                    ? 'bg-violet-700 text-white shadow-2xs'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-violet-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Visualized Case Studies Cards */}
      <section className="py-12 lg:py-16 bg-white border-b border-slate-200/90">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-12">
          {filteredStudies.map((study) => {
            const Icon = study.icon;
            return (
              <div
                key={study.id}
                className="rounded-2xl border border-slate-200 bg-[#FAFAFD] overflow-hidden shadow-sm hover:border-violet-300 hover:shadow-lg transition-all duration-300"
              >
                {/* Card Header Strip */}
                <div className="p-6 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center text-violet-700 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-lg sm:text-xl font-bold font-heading text-slate-900">
                        {study.sector}
                      </h2>
                      <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
                        <span>{study.context}</span>
                        <span>·</span>
                        <span className="text-violet-700 font-semibold">{study.duration} Engagement</span>
                      </div>
                    </div>
                  </div>

                  <span className="font-mono text-[11px] text-slate-600 bg-slate-100 px-3 py-1 rounded border border-slate-200">
                    Representative Anonymized Record
                  </span>
                </div>

                {/* Card Body Grid */}
                <div className="p-6 lg:p-8">
                  {/* Top: 3 Visual KPI Callout Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                    {study.kpis.map((kpi, kIdx) => (
                      <div
                        key={kIdx}
                        className={`p-4 rounded-xl border text-center ${
                          kpi.highlight
                            ? 'bg-violet-50/80 border-violet-300 shadow-2xs'
                            : 'bg-white border-slate-200'
                        }`}
                      >
                        <span className="text-[10px] font-mono uppercase font-bold text-slate-500 block">
                          {kpi.label}
                        </span>
                        <div className="flex items-center justify-center gap-2 my-1">
                          <span className="text-xs font-mono line-through text-slate-400">{kpi.before}</span>
                          <span className="text-xs font-mono text-slate-400">➔</span>
                          <span className="text-base font-bold font-heading text-slate-900">{kpi.after}</span>
                        </div>
                        <span className="inline-block text-[10px] font-mono font-bold text-violet-700 bg-violet-100/70 px-2 py-0.5 rounded">
                          {kpi.badge}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Middle: 3-Column Visual Journey (Challenge, Intervention, Outcome) */}
                  <div className="grid md:grid-cols-3 gap-6 mb-8">
                    {/* 1. Challenge */}
                    <div className="p-5 rounded-xl bg-white border border-slate-200 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-rose-700 mb-3">
                          <span className="w-2 h-2 rounded-full bg-rose-500" />
                          <span>1. Operational Friction</span>
                        </div>
                        <ul className="space-y-2 text-xs text-slate-600">
                          {study.challengeBullets.map((bullet, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-2">
                              <span className="text-rose-400 font-bold font-mono">✕</span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* 2. Intervention & Deliverables */}
                    <div className="p-5 rounded-xl bg-white border border-slate-200 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-violet-700 mb-3">
                          <span className="w-2 h-2 rounded-full bg-violet-600" />
                          <span>2. Lyra Nova System</span>
                        </div>
                        <ul className="space-y-2 text-xs text-slate-700 mb-4">
                          {study.interventionBullets.map((bullet, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-2">
                              <span className="text-violet-600 font-bold font-mono">✓</span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-3 border-t border-slate-100">
                        <span className="text-[10px] font-mono uppercase font-bold text-slate-400 block mb-1.5">
                          Installed Deliverables:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {study.deliverables.map((del, dIdx) => (
                            <span
                              key={dIdx}
                              className="text-[10px] font-mono bg-violet-50 text-violet-800 px-2 py-0.5 rounded border border-violet-100"
                            >
                              {del}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* 3. Business Outcome */}
                    <div className="p-5 rounded-xl bg-violet-50/50 border border-violet-200 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-emerald-800 mb-3">
                          <span className="w-2 h-2 rounded-full bg-emerald-500" />
                          <span>3. Business Outcome</span>
                        </div>
                        <ul className="space-y-2 text-xs text-slate-800">
                          {study.outcomeBullets.map((bullet, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                              <span className="font-medium">{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4">
                        <button
                          type="button"
                          onClick={() => onRequestDiagnostic(`Case Study Inquiry: ${study.sector}`)}
                          className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold uppercase tracking-wider text-white bg-violet-700 hover:bg-violet-800 rounded-lg transition-colors cursor-pointer shadow-xs"
                        >
                          <span>Explore Similar Blueprint</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Bottom: Visual Comparison Progress Meter */}
                  <div className="p-4 rounded-xl bg-white border border-slate-200">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-mono uppercase font-bold text-slate-700">
                        {study.meter.title}
                      </span>
                      <span className="font-mono text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        {study.meter.reduction} Compression
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <div>
                        <div className="flex justify-between text-[11px] font-mono text-slate-400">
                          <span>Baseline: {study.meter.beforeVal}</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                          <div className="bg-slate-300 h-full rounded-full w-full" />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-[11px] font-mono text-violet-700 font-bold">
                          <span>Lyra Nova Operating Rhythm: {study.meter.afterVal}</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                          <div 
                            className="bg-gradient-to-r from-violet-600 to-indigo-600 h-full rounded-full" 
                            style={{ width: `${study.meter.percent}%` }} 
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-14 bg-[#FAFAFD] border-b border-slate-200/90 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <div className="text-xs font-mono uppercase tracking-widest text-violet-700 font-bold mb-2">
            Next Steps
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 mb-3">
            Discuss your company's operational priority.
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mb-6">
            We begin with a focused 2–3 week Operational Diagnostic to identify bottlenecks and design your target operating model.
          </p>
          <button
            onClick={() => onRequestDiagnostic('Selected Work Bottom CTA')}
            className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-violet-700 via-purple-700 to-indigo-700 hover:from-violet-800 hover:to-indigo-800 rounded-xl transition-all cursor-pointer shadow-lg shadow-violet-500/25"
          >
            <span>Request an Operational Diagnostic</span>
            <ArrowUpRight className="w-4 h-4 text-violet-200" />
          </button>
        </div>
      </section>
    </>
  );
};
