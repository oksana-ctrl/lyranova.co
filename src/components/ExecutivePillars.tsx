import React, { useState } from 'react';
import { Compass, Gauge, Cpu, CheckCircle2, ArrowRight, ExternalLink, FileText, Layers, Check } from 'lucide-react';

interface ExecutivePillarsProps {
  onRequestDiagnostic: () => void;
  onOpenFramework: () => void;
}

export const ExecutivePillars: React.FC<ExecutivePillarsProps> = ({
  onRequestDiagnostic,
  onOpenFramework,
}) => {
  const [activeArtifactTab, setActiveArtifactTab] = useState<'governance' | 'pmo' | 'ai'>('governance');

  React.useEffect(() => {
    const handleSelect = (e: any) => {
      if (e.detail === 'governance' || e.detail === 'pmo' || e.detail === 'ai') {
        setActiveArtifactTab(e.detail);
      }
    };
    window.addEventListener('select-artifact-specimen', handleSelect);
    return () => window.removeEventListener('select-artifact-specimen', handleSelect);
  }, []);

  const scrollToExplorer = (tab: 'governance' | 'pmo' | 'ai') => {
    setActiveArtifactTab(tab);
    const el = document.getElementById('artifact-specimen-explorer');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  return (
    <section id="services" className="py-16 lg:py-20 border-b border-slate-200/90 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Header (Punchy C-Level Tone) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-widest text-violet-700 font-semibold mb-2">
              Core Capabilities · Operating Architecture
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-slate-900 tracking-tight text-balance">
              Three pillars of operational resilience.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md">
            Connecting target operating models, disciplined execution rhythms, and responsible AI into one accountable delivery partnership.
          </p>
        </div>

        {/* 3 Pillar Cards with Direct Interactive Links to Delivery Artifacts */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Pillar 01: Strategic Architecture */}
          <div className="rounded-2xl border border-slate-200 bg-[#FAFAFD] overflow-hidden flex flex-col justify-between hover:border-violet-300 hover:shadow-md transition-all group">
            <div>
              {/* Visual Image Banner */}
              <div className="h-48 w-full overflow-hidden relative bg-slate-900">
                <img
                  src="/leadership-transformation.png"
                  alt="Leadership team collaborating on an operating transformation"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 text-xs font-mono text-white/95 font-semibold">
                  01. TARGET OPERATING MODEL
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold font-heading text-slate-900 mb-2">
                  Strategic Architecture
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  Design the enterprise Target Operating Model (TOM), executive decision rights, and board reporting cadences.
                </p>

                <div className="space-y-2 pt-3 border-t border-slate-200 text-xs text-slate-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0" />
                    <span>Target Operating Model (TOM) blueprints</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0" />
                    <span>Executive decision rights & RACI matrix</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0" />
                    <span>Synchronized executive single source of truth</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Delivery Artifact Link (Right on the Card) */}
            <div className="p-6 pt-0">
              <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase font-semibold">DELIVERY ARTIFACT:</div>
                  <div className="text-xs font-bold text-slate-900">Executive TOM Dossier</div>
                </div>
                <button
                  onClick={() => scrollToExplorer('governance')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-violet-100 hover:bg-violet-200 text-violet-900 text-xs font-semibold font-mono transition-colors cursor-pointer group-hover:shadow-2xs"
                >
                  <span>Inspect Specimen</span>
                  <ArrowRight className="w-3.5 h-3.5 text-violet-700" />
                </button>
              </div>
            </div>
          </div>

          {/* Pillar 02: Disciplined Execution */}
          <div className="rounded-2xl border border-slate-200 bg-[#FAFAFD] overflow-hidden flex flex-col justify-between hover:border-violet-300 hover:shadow-md transition-all group">
            <div>
              {/* Visual Image Banner */}
              <div className="h-48 w-full overflow-hidden relative bg-slate-900">
                <img
                  src="/complex-delivery.png"
                  alt="Cross-functional team coordinating a complex delivery roadmap"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 text-xs font-mono text-white/95 font-semibold">
                  02. FRACTIONAL COO & PMO
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold font-heading text-slate-900 mb-2">
                  Disciplined Execution
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  Embed calm operational leadership alongside the CEO. Install weekly PMO rhythms, unblock bottlenecks, and ensure delivery.
                </p>

                <div className="space-y-2 pt-3 border-t border-slate-200 text-xs text-slate-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
                    <span>Weekly 45-min PMO operating cadence</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
                    <span>Blocker elimination & capacity triage</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
                    <span>14-day rolling sprint commitments</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Delivery Artifact Link (Right on the Card) */}
            <div className="p-6 pt-0">
              <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase font-semibold">DELIVERY ARTIFACT:</div>
                  <div className="text-xs font-bold text-slate-900">PMO Operating Rhythm</div>
                </div>
                <button
                  onClick={() => scrollToExplorer('pmo')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-purple-100 hover:bg-purple-200 text-purple-900 text-xs font-semibold font-mono transition-colors cursor-pointer group-hover:shadow-2xs"
                >
                  <span>Inspect Specimen</span>
                  <ArrowRight className="w-3.5 h-3.5 text-purple-700" />
                </button>
              </div>
            </div>
          </div>

          {/* Pillar 03: Intelligent Enablement & Ops-OS */}
          <div className="rounded-2xl border border-slate-200 bg-[#FAFAFD] overflow-hidden flex flex-col justify-between hover:border-violet-300 hover:shadow-md transition-all group">
            <div>
              {/* Visual Image Banner */}
              <div className="h-48 w-full overflow-hidden relative bg-slate-900">
                <img
                  src="/responsible-ai-operations.png"
                  alt="Human-guided network representing responsible AI in business operations"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 text-xs font-mono text-white/95 font-semibold">
                  03. GOVERNED MIDDLE-OFFICE
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold font-heading text-slate-900 mb-2">
                  Responsible AI & Ops-OS
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  Eliminate manual drag across workflows using governed AI parsers, validated ingestion, and human-in-the-loop review.
                </p>

                <div className="space-y-2 pt-3 border-t border-slate-200 text-xs text-slate-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0" />
                    <span>Middle-office document parsing & ingestion</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0" />
                    <span>Human audit gates (&lt;95% confidence routed)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0" />
                    <span>Real-time ERP/CRM bi-directional sync</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Delivery Artifact Link (Right on the Card) */}
            <div className="p-6 pt-0">
              <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase font-semibold">DELIVERY ARTIFACT:</div>
                  <div className="text-xs font-bold text-slate-900">Governed Ops-OS Pipeline</div>
                </div>
                <button
                  onClick={() => scrollToExplorer('ai')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-violet-100 hover:bg-violet-200 text-violet-900 text-xs font-semibold font-mono transition-colors cursor-pointer group-hover:shadow-2xs"
                >
                  <span>Inspect Specimen</span>
                  <ArrowRight className="w-3.5 h-3.5 text-violet-700" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tangible Delivery Artifact Specimen Explorer (Directly Connected) */}
        <div id="artifact-specimen-explorer" className="rounded-2xl border-2 border-violet-200 bg-[#FAFAFD] p-6 lg:p-8 shadow-sm scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-5 border-b border-slate-200 gap-4 mb-6">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-violet-700 font-bold mb-1">
                DELIVERY ARTIFACT SPECIMEN VIEWER · PRODUCTION DELIVERABLES
              </div>
              <h4 className="text-lg font-bold font-heading text-slate-900">
                {activeArtifactTab === 'governance' && 'Specimen 01: Executive Target Operating Model (TOM) Dossier'}
                {activeArtifactTab === 'pmo' && 'Specimen 02: PMO Operating Rhythm & Cadence Matrix'}
                {activeArtifactTab === 'ai' && 'Specimen 03: Governed Middle-Office Pipeline & Verification Gate'}
              </h4>
            </div>

            {/* Segmented Control Filter Tabs */}
            <div className="flex items-center p-1 bg-white border border-slate-200 rounded-lg shadow-2xs">
              <button
                onClick={() => setActiveArtifactTab('governance')}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  activeArtifactTab === 'governance'
                    ? 'bg-violet-700 text-white shadow-2xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                01. TOM Dossier
              </button>
              <button
                onClick={() => setActiveArtifactTab('pmo')}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  activeArtifactTab === 'pmo'
                    ? 'bg-violet-700 text-white shadow-2xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                02. PMO Matrix
              </button>
              <button
                onClick={() => setActiveArtifactTab('ai')}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  activeArtifactTab === 'ai'
                    ? 'bg-violet-700 text-white shadow-2xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                03. Ops-OS Pipeline
              </button>
            </div>
          </div>

          {/* Artifact Preview Content Area in Light Crisp Canvas */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 font-mono text-xs shadow-2xs">
            {activeArtifactTab === 'governance' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-slate-500 border-b border-slate-100 pb-3">
                  <span className="text-violet-800 font-bold">ARTIFACT SPECIMEN // TARGET_OPERATING_MODEL_v2.4</span>
                  <span className="font-semibold text-slate-700">BOARD & EXECUTIVE CONFIDENTIAL</span>
                </div>
                <div className="grid md:grid-cols-4 gap-4 text-slate-700">
                  <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                    <div className="text-[11px] text-violet-700 uppercase font-bold mb-1">01. Strategy Layer</div>
                    <div className="font-semibold text-slate-900 mb-2 font-heading">Board Mandate</div>
                    <p className="text-[11px] text-slate-600 leading-relaxed font-sans">
                      Clear EBITDA targets, expansion thresholds, capital guardrails.
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                    <div className="text-[11px] text-violet-700 uppercase font-bold mb-1">02. Governance Layer</div>
                    <div className="font-semibold text-slate-900 mb-2 font-heading">Decision Rights (RACI)</div>
                    <p className="text-[11px] text-slate-600 leading-relaxed font-sans">
                      Explicit decision rights. Single-threaded ownership for revenue streams.
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                    <div className="text-[11px] text-violet-700 uppercase font-bold mb-1">03. Middle-Office Layer</div>
                    <div className="font-semibold text-slate-900 mb-2 font-heading">Ops-OS Synchronization</div>
                    <p className="text-[11px] text-slate-600 leading-relaxed font-sans">
                      Unified commercial pipeline, automated intake, cross-team handoffs.
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                    <div className="text-[11px] text-violet-700 uppercase font-bold mb-1">04. Telemetry Layer</div>
                    <div className="font-semibold text-slate-900 mb-2 font-heading">KPI Dashboard</div>
                    <p className="text-[11px] text-slate-600 leading-relaxed font-sans">
                      Zero lagging surprises. Weekly trailing margin, unbilled WIP telemetry.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeArtifactTab === 'pmo' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-slate-500 border-b border-slate-100 pb-3">
                  <span className="text-purple-800 font-bold">ARTIFACT SPECIMEN // PMO_GOVERNANCE_CADENCE_MATRIX</span>
                  <span className="font-semibold text-slate-700">OPERATING DISCIPLINE · NO UNOWNED TASKS</span>
                </div>
                <div className="grid md:grid-cols-3 gap-4 text-slate-700">
                  <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                    <div className="text-[11px] text-purple-700 uppercase font-bold mb-1">Weekly Operational Sync (45m)</div>
                    <div className="font-semibold text-slate-900 mb-2 font-heading">Friction Triage & Sprints</div>
                    <ul className="text-[11px] text-slate-600 space-y-1.5 font-sans">
                      <li>· Blocker elimination across revenue & fulfillment</li>
                      <li>· 14-day rolling sprint commitments</li>
                      <li>· Capacity balance checks before overloading staff</li>
                    </ul>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                    <div className="text-[11px] text-purple-700 uppercase font-bold mb-1">Monthly Steering Review (90m)</div>
                    <div className="font-semibold text-slate-900 mb-2 font-heading">P&L & Capacity Alignment</div>
                    <ul className="text-[11px] text-slate-600 space-y-1.5 font-sans">
                      <li>· Gross margin variance analysis by customer cohort</li>
                      <li>· Headcount planning vs ARR runway trajectory</li>
                      <li>· System architecture stress tests</li>
                    </ul>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                    <div className="text-[11px] text-purple-700 uppercase font-bold mb-1">Quarterly Board Briefing</div>
                    <div className="font-semibold text-slate-900 mb-2 font-heading">Strategic Velocity Audit</div>
                    <ul className="text-[11px] text-slate-600 space-y-1.5 font-sans">
                      <li>· Target Operating Model maturity scorecard</li>
                      <li>· M&A integration milestone completion</li>
                      <li>· EBITDA expansion attribution</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeArtifactTab === 'ai' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-slate-500 border-b border-slate-100 pb-3">
                  <span className="text-violet-800 font-bold">ARTIFACT SPECIMEN // GOVERNED_MIDDLE_OFFICE_PIPELINE</span>
                  <span className="font-semibold text-slate-700">INTELLIGENT PARSERS WITH HUMAN AUDIT GATE</span>
                </div>
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-slate-700">
                  <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 font-sans text-xs">
                    <div className="p-3.5 bg-white rounded-lg border border-slate-200 flex-1 shadow-2xs">
                      <div className="text-[10px] font-mono text-slate-500 uppercase font-bold">Input Gate</div>
                      <div className="font-semibold text-slate-900 mt-1 font-heading">Multi-Channel Ingestion</div>
                      <div className="text-[11px] text-slate-600 mt-1">Contracts, invoices, orders</div>
                    </div>
                    <div className="text-violet-400 font-mono text-center font-bold">→</div>
                    <div className="p-3.5 bg-white rounded-lg border border-slate-200 flex-1 shadow-2xs">
                      <div className="text-[10px] font-mono text-violet-700 uppercase font-bold">Governed Parser</div>
                      <div className="font-semibold text-slate-900 mt-1 font-heading">Schema Extraction</div>
                      <div className="text-[11px] text-slate-600 mt-1">Structured field extraction & ERP validation</div>
                    </div>
                    <div className="text-violet-400 font-mono text-center font-bold">→</div>
                    <div className="p-3.5 bg-violet-50 rounded-lg border border-violet-300 flex-1 shadow-2xs">
                      <div className="text-[10px] font-mono text-violet-800 uppercase font-bold">Verification Gate</div>
                      <div className="font-semibold text-violet-950 mt-1 font-heading">Human-in-the-Loop</div>
                      <div className="text-[11px] text-slate-700 mt-1">Confidence &lt;95% routed to lead</div>
                    </div>
                    <div className="text-violet-400 font-mono text-center font-bold">→</div>
                    <div className="p-3.5 bg-white rounded-lg border border-slate-200 flex-1 shadow-2xs">
                      <div className="text-[10px] font-mono text-emerald-700 uppercase font-bold">Core Systems</div>
                      <div className="font-semibold text-slate-900 mt-1 font-heading">Deterministic Sync</div>
                      <div className="text-[11px] text-slate-600 mt-1">Post to ERP & PMO without re-entry</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Action Footer */}
          <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-200">
            <div className="text-xs text-slate-600">
              Each Lyra Nova engagement hands over full, sovereign ownership of these operational artifacts.
            </div>
            <button
              onClick={onOpenFramework}
              className="inline-flex items-center gap-2 text-xs font-semibold text-violet-700 hover:text-violet-900 transition-colors cursor-pointer"
            >
              <span>Download Complete Framework Package (.TXT)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
