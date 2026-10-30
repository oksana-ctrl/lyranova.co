import React, { useState } from 'react';
import { Compass, Layers, Bot, Users, CheckCircle2, ArrowUpRight, FileText, Clock, Briefcase, Download, Check } from 'lucide-react';
import { SeoMeta } from '../components/SeoMeta';
import { generateServicesPdf } from '../utils/generateServicesPdf';

interface ServicesPageProps {
  onRequestDiagnostic: (topic?: string) => void;
  onOpenFramework: () => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onRequestDiagnostic,
  onOpenFramework,
}) => {
  const [activeSpecimen, setActiveSpecimen] = useState<'governance' | 'pmo' | 'ai'>('governance');
  const [downloadedPdf, setDownloadedPdf] = useState(false);

  const handleDownloadPdf = () => {
    setDownloadedPdf(true);
    try {
      const doc = generateServicesPdf();
      doc.save('Lyra_Nova_Services_Executive_Brief.pdf');
    } catch {
      const link = document.createElement('a');
      link.href = '/Lyra_Nova_Services_Executive_Brief.pdf';
      link.download = 'Lyra_Nova_Services_Executive_Brief.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const services = [
    {
      id: 'operating-model',
      title: 'Operating Model & Governance',
      icon: Compass,
      image: '/leadership-transformation.png',
      summary: 'Clarify decision rights, accountability, governance, KPIs, and leadership visibility.',
      whenUseful: [
        'Post-acquisition integration where entities operate with conflicting processes and tools.',
        'Rapid headcount expansion creating organizational friction and slow decision-making.',
        'Leadership teams spending excessive hours resolving operational ambiguities.',
      ],
      whatWeDo: [
        'Design the Target Operating Model (TOM) linking strategy to frontline operations.',
        'Map explicit decision rights, escalation pathways, and RACI matrices.',
        'Align teams, processes, and systems into a synchronized operating rhythm.',
      ],
      deliverables: [
        'Executive Target Operating Model (TOM) Dossier & Blueprint',
        'Decision Rights & Governance RACI Matrix',
        'Leadership performance visibility dashboards and reporting cadences',
      ],
      timing: '2-3 weeks (Diagnostic) or 8-10 weeks (Full TOM Architecture)',
      model: 'Operational Diagnostic or Operating System Build',
    },
    {
      id: 'transformation-pmo',
      title: 'Transformation, PMO & Delivery',
      icon: Layers,
      image: '/complex-delivery.png',
      summary: 'Create practical delivery rhythms, portfolio visibility, escalation paths, and disciplined execution.',
      whenUseful: [
        'Strategic initiatives stalling due to lack of dedicated cross-functional coordination.',
        'Milestones slipping without early-warning signals reaching the executive team.',
        'Siloed departments duplicating effort and dropping deliverables between handoffs.',
      ],
      whatWeDo: [
        'Establish weekly 45-minute PMO delivery rhythms focused on blockers and commitments.',
        'Implement rolling 14-day sprint cadences with deterministic milestones.',
        'Create transparent portfolio reporting so leadership sees accurate project health.',
      ],
      deliverables: [
        'PMO Operating Rhythm Charter & Cadence Schedule',
        'Cross-Functional Delivery Tracking Ledger',
        'Executive Escalation Threshold Guide and Risk Register',
      ],
      timing: '6-10 weeks for PMO setup, or ongoing operating rhythm',
      model: 'Operating System Build or Fractional Retainer',
    },
    {
      id: 'responsible-ai',
      title: 'Responsible AI Enablement',
      icon: Bot,
      image: '/responsible-ai-operations.png',
      summary: 'Identify valuable AI opportunities, redesign workflows, and introduce proportionate governance and human oversight.',
      whenUseful: [
        'Knowledge workers spending 20+ hours weekly on manual document parsing and data re-entry.',
        'Teams experimenting with un-governed AI tools without security or quality guardrails.',
        'Need to scale operational capacity without proportional headcount expansion.',
      ],
      whatWeDo: [
        'Audit high-friction operational workflows for high-value AI opportunities.',
        'Build connected and controlled operations with structured document ingestion.',
        'Install mandatory human-in-the-loop review gates for quality and compliance.',
      ],
      deliverables: [
        'Operational Workflow Automation Blueprint',
        'Human-in-the-Loop Quality & Review Gate Protocols',
        'Connected and Controlled Operations Architecture Spec',
      ],
      timing: '4-8 weeks per core operational workflow',
      model: 'Operating System Build',
    },
    {
      id: 'fractional-coo',
      title: 'Fractional COO / Transformation Leadership',
      icon: Users,
      image: '/executive-partnership.png',
      summary: 'Embedded senior operating advisory alongside the CEO and board to steer delivery and governance.',
      whenUseful: [
        'Founder or CEO overwhelmed by daily operational firefighting and seeking strategic breathing room.',
        'Mid-market company needing tier-one operational leadership before hiring a full-time COO.',
        'Private equity sponsor seeking disciplined execution oversight for portfolio companies.',
      ],
      whatWeDo: [
        'Embed alongside the executive team as an experienced senior operating advisor.',
        'Chair weekly operational PMO cadences and unblock cross-functional dependencies.',
        'Drive complete client ownership and handover to ensure lasting internal capability.',
      ],
      deliverables: [
        'Executive Operating Rhythm Leadership & Cadence Facilitation',
        'Monthly Board-Level Operational Performance Dossiers',
        'Internal Team Mentorship & Succession Transition Architecture',
      ],
      timing: '3-12 months ongoing executive partnership',
      model: 'Scope-Based Executive Retainer',
    },
  ];

  return (
    <>
      <SeoMeta
        title="Services: Operating Models, PMO & AI Enablement"
        description="Explore Lyra Nova's core executive services: Operating Model & Governance, Transformation PMO, Responsible AI Enablement, and Fractional COO leadership."
        canonicalPath="/services"
      />

      {/* Hero Header */}
      <section className="py-16 lg:py-20 border-b border-slate-200/90 bg-[#FAFAFD] bg-light-architect-grid">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-widest text-violet-700 font-bold mb-3">
              Capabilities & Advisory
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-slate-900 tracking-tight mb-5">
              Operating architecture for scale and resilience.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mb-8">
              We help mid-market companies and scale-ups connect strategy, delivery rhythms, and modern intelligent enablement. Every engagement focuses on practical execution, leadership visibility, and complete client ownership.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => onRequestDiagnostic('General Advisory Inquiry')}
                className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-violet-700 to-indigo-700 hover:from-violet-800 hover:to-indigo-800 rounded-xl shadow-md transition-all cursor-pointer"
              >
                <span>Request an Operational Diagnostic</span>
                <ArrowUpRight className="w-4 h-4 text-violet-200" />
              </button>
              <button
                onClick={handleDownloadPdf}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider text-violet-900 bg-violet-50 hover:bg-violet-100 border border-violet-200 rounded-xl transition-all cursor-pointer"
              >
                {downloadedPdf ? <Check className="w-4 h-4 text-emerald-600" /> : <Download className="w-4 h-4 text-violet-700" />}
                <span>{downloadedPdf ? 'PDF Dossier Downloaded' : 'Download Services PDF'}</span>
              </button>
              <button
                onClick={onOpenFramework}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 rounded-xl transition-all cursor-pointer"
              >
                <FileText className="w-4 h-4 text-violet-600" />
                <span>Review Framework</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Detailed Service Sections */}
      <section className="py-16 lg:py-24 border-b border-slate-200/90 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-20">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                id={service.id}
                className="scroll-mt-28 rounded-2xl border border-slate-200 bg-[#FAFAFD] p-6 lg:p-10 shadow-sm"
              >
                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  {/* Left Column: Descriptions & Details */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center text-violet-700">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono font-bold text-violet-700 uppercase">
                          Service 0{idx + 1}
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900">
                          {service.title}
                        </h2>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                      {service.summary}
                    </p>

                    {/* When Useful */}
                    <div className="space-y-2 pt-2">
                      <div className="text-xs font-mono uppercase font-bold text-slate-500">
                        When this is useful
                      </div>
                      <ul className="space-y-2">
                        {service.whenUseful.map((item, uIdx) => (
                          <li key={uIdx} className="text-xs text-slate-600 flex items-start gap-2">
                            <span className="text-violet-600 font-bold shrink-0 mt-0.5">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* What Lyra Nova Does */}
                    <div className="space-y-2 pt-2">
                      <div className="text-xs font-mono uppercase font-bold text-slate-500">
                        What Lyra Nova does
                      </div>
                      <ul className="space-y-2">
                        {service.whatWeDo.map((item, dIdx) => (
                          <li key={dIdx} className="text-xs text-slate-600 flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-violet-600 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Deliverables */}
                    <div className="space-y-2 pt-2">
                      <div className="text-xs font-mono uppercase font-bold text-slate-500">
                        What you receive
                      </div>
                      <div className="grid sm:grid-cols-2 gap-2">
                        {service.deliverables.map((item, rIdx) => (
                          <div
                            key={rIdx}
                            className="p-3 rounded-lg bg-white border border-slate-200 text-xs text-slate-800 font-medium"
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Visual Image & Commercial Specs */}
                  <div className="lg:col-span-5 space-y-5">
                    <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-950 h-56 relative group">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-4 text-xs font-mono text-white font-semibold">
                        {service.title}
                      </div>
                    </div>

                    {/* Commercial & Timing Card */}
                    <div className="p-5 rounded-xl bg-white border border-slate-200 space-y-4">
                      <div>
                        <div className="text-[10px] font-mono uppercase font-bold text-slate-400 mb-1 flex items-center gap-1.5">
                          <Clock className="w-3 h-3 text-violet-600" />
                          <span>Typical Timing</span>
                        </div>
                        <div className="text-xs font-semibold text-slate-800">
                          {service.timing}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-100">
                        <div className="text-[10px] font-mono uppercase font-bold text-slate-400 mb-1 flex items-center gap-1.5">
                          <Briefcase className="w-3 h-3 text-violet-600" />
                          <span>Engagement Model</span>
                        </div>
                        <div className="text-xs font-semibold text-slate-800">
                          {service.model}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-100">
                        <button
                          onClick={() => onRequestDiagnostic(service.title)}
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-violet-800 bg-violet-50 hover:bg-violet-100 rounded-lg transition-colors cursor-pointer"
                        >
                          <span>Inquire About This Service</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-violet-700" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Artifact Specimen Viewer (Moved to Services Page per user instruction) */}
      <section className="py-16 lg:py-24 border-b border-slate-200/90 bg-[#FAFAFD]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono uppercase tracking-widest text-violet-700 font-bold mb-2">
              Deliverables & Working Artifacts
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 tracking-tight">
              Sample operating artifacts and blueprints.
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Every Lyra Nova engagement produces tangible, documented deliverables that remain with the client.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:p-8 shadow-sm">
            {/* Tabs */}
            <div className="flex flex-wrap gap-2 pb-4 border-b border-slate-100 mb-6">
              <button
                onClick={() => setActiveSpecimen('governance')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeSpecimen === 'governance'
                    ? 'bg-violet-700 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                01. Operating Model (TOM) Dossier
              </button>
              <button
                onClick={() => setActiveSpecimen('pmo')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeSpecimen === 'pmo'
                    ? 'bg-violet-700 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                02. PMO Operating Rhythm
              </button>
              <button
                onClick={() => setActiveSpecimen('ai')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeSpecimen === 'ai'
                    ? 'bg-violet-700 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                03. Connected Operations Pipeline Spec
              </button>
            </div>

            {/* Content Specimen */}
            {activeSpecimen === 'governance' && (
              <div className="space-y-4 text-xs text-slate-700">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100 font-mono text-[11px] text-slate-500">
                  <span>SPECIMEN // TOM-DOSSIER-V3</span>
                  <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-bold">CLIENT OWNED</span>
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="font-bold text-slate-900 mb-1">Decision Rights Matrix</div>
                    <p className="text-slate-600 leading-relaxed">
                      Explicit delineation of approvals across capital expenditures, client pricing exceptions, and departmental hiring to eliminate founder bottlenecks.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="font-bold text-slate-900 mb-1">Reporting Cadence</div>
                    <p className="text-slate-600 leading-relaxed">
                      Standardized weekly, monthly, and quarterly leadership rhythms to ensure consistent progress tracking without administrative overhead.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="font-bold text-slate-900 mb-1">KPI Single Source of Truth</div>
                    <p className="text-slate-600 leading-relaxed">
                      Harmonized definitions across sales pipeline, fulfillment velocity, and gross margins to resolve conflicting spreadsheet data.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeSpecimen === 'pmo' && (
              <div className="space-y-4 text-xs text-slate-700">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100 font-mono text-[11px] text-slate-500">
                  <span>SPECIMEN // PMO-CADENCE-CHARTER</span>
                  <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-bold">CLIENT OWNED</span>
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="font-bold text-slate-900 mb-1">Weekly 45-Min PMO Meeting</div>
                    <p className="text-slate-600 leading-relaxed">
                      Agenda strictly focused on blockers, capacity reallocation, and critical path dependencies rather than passive status recitation.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="font-bold text-slate-900 mb-1">14-Day Rolling Sprints</div>
                    <p className="text-slate-600 leading-relaxed">
                      Transformation broken into manageable two-week commitments with clear ownership assigned to single leads.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="font-bold text-slate-900 mb-1">Escalation Thresholds</div>
                    <p className="text-slate-600 leading-relaxed">
                      Pre-agreed triggers that automatically surface high-risk dependencies to the CEO before deadlines are breached.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeSpecimen === 'ai' && (
              <div className="space-y-4 text-xs text-slate-700">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100 font-mono text-[11px] text-slate-500">
                  <span>SPECIMEN // CONNECTED-OPS-PIPELINE</span>
                  <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-bold">CLIENT OWNED</span>
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="font-bold text-slate-900 mb-1">Document Ingestion Pipeline</div>
                    <p className="text-slate-600 leading-relaxed">
                      Automated extraction of structured work orders, contractor invoices, and job specs with data schema validation.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="font-bold text-slate-900 mb-1">Human-in-the-Loop Audit Gate</div>
                    <p className="text-slate-600 leading-relaxed">
                      Confidence scoring protocol routing any item requiring exception handling directly to human operators before execution.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="font-bold text-slate-900 mb-1">Core System Synchronization</div>
                    <p className="text-slate-600 leading-relaxed">
                      Verified data dispatched directly into existing ERP and CRM systems without requiring an expensive system replacement.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-14 bg-white border-b border-slate-200/90 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h3 className="text-2xl font-bold font-heading text-slate-900 mb-3">
            Ready to clarify your operational architecture?
          </h3>
          <p className="text-sm text-slate-600 mb-6">
            Schedule a confidential 30-minute discussion with a senior operating advisor.
          </p>
          <button
            onClick={() => onRequestDiagnostic('General Advisory Inquiry')}
            className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-slate-900 hover:bg-violet-800 rounded-xl transition-all cursor-pointer shadow-md"
          >
            <span>Request an Operational Diagnostic</span>
            <ArrowUpRight className="w-4 h-4 text-slate-300" />
          </button>
        </div>
      </section>
    </>
  );
};
