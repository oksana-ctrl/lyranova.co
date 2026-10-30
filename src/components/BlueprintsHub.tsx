import React, { useState } from 'react';
import { 
  GitMerge, 
  Layers, 
  Workflow, 
  Building2, 
  ArrowUpRight, 
  TrendingUp, 
  ShieldAlert,
  CheckCircle2,
  FileCheck
} from 'lucide-react';

interface BlueprintsHubProps {
  onRequestDiagnostic: (blueprintTopic?: string) => void;
}

interface BlueprintData {
  id: string;
  icon: React.ElementType;
  badge: string;
  image: string;
  title: string;
  executiveSummary: string;
  targetBuyer: string;
  typicalFriction: string;
  architecturalFix: string;
  operationalMetrics: { label: string; value: string }[];
  deliverables: string[];
  techStackSpecs: string;
}

export const BlueprintsHub: React.FC<BlueprintsHubProps> = ({ onRequestDiagnostic }) => {
  const [selectedBlueprint, setSelectedBlueprint] = useState<string>('scale-up-pmo');

  const blueprints: BlueprintData[] = [
    {
      id: 'scale-up-pmo',
      icon: Layers,
      badge: 'SYSTEM BLUEPRINT 01',
      image: '/complex-delivery.png',
      title: 'Scale-Up PMO Governance & Cadence',
      targetBuyer: 'Founders & COOs at $15M-$75M ARR',
      executiveSummary: 'Establish a disciplined executive operating rhythm that eliminates cross-departmental silos, aligns product/delivery with sales promises, and introduces predictable weekly execution.',
      typicalFriction: 'Founder acts as the default human router for every operational exception; delivery teams work from ambiguous priorities; board metrics disagree with actual project status.',
      architecturalFix: 'A structured 3-tier PMO architecture: 45-minute weekly friction triage, cross-functional RACI matrices, and a unified executive delivery tracker with zero manual status reporting.',
      operationalMetrics: [
        { label: 'Weekly Exec Time Reclaimed', value: '14 hrs/wk' },
        { label: 'Project Cycle Time Reduction', value: '38%' },
        { label: 'Delivery Predictability', value: '94%' },
      ],
      deliverables: [
        'Enterprise RACI Matrix & Single-Threaded Ownership Rules',
        'Weekly / Monthly PMO Operating Cadence Guide',
        'Unified Project Delivery Dashboard Wireframe & Schema',
        'Executive Escalation & Decision Protocol',
      ],
      techStackSpecs: 'Enterprise Middle-Office Database Schema + Automated PMO Webhooks + Governed Bi-directional Sync.',
    },
    {
      id: 'post-mna',
      icon: GitMerge,
      badge: 'SYSTEM BLUEPRINT 02',
      image: '/strategy-to-execution.png',
      title: 'Post-M&A Operational Harmonization',
      targetBuyer: 'Private Equity Operating Partners & Rollup CEOs',
      executiveSummary: 'Rapidly integrate acquired operational entities without breaking existing customer fulfillment or losing key personnel during multi-unit consolidation.',
      typicalFriction: 'Multiple acquired teams running disparate CRM/ERP tools, contradictory client SLAs, duplicate vendor licenses, and zero centralized financial reporting.',
      architecturalFix: 'A middle-office harmonization bridge that maps data taxonomies across legacy tools into a unified executive telemetry lake without requiring an agonizing 18-month ERP migration.',
      operationalMetrics: [
        { label: 'Integration Velocity', value: '90 Days' },
        { label: 'Consolidated License Savings', value: 'C$180k/yr' },
        { label: 'Cross-Entity Visibility', value: '100% Real-Time' },
      ],
      deliverables: [
        'Post-Merger 100-Day Operating Model Blueprint',
        'Consolidated Chart of Operations & Data Taxonomy',
        'Cross-Entity Workflow Normalization Protocol',
        'EBITDA Synergy Tracking Dashboard',
      ],
      techStackSpecs: 'Custom API Webhook Pipelines + Cloud SQL / BigQuery Data Lake + Governed Enterprise Middleware.',
    },
    {
      id: 'intelligent-middle-office',
      icon: Workflow,
      badge: 'SYSTEM BLUEPRINT 03',
      image: '/responsible-ai-operations.png',
      title: 'Intelligent Middle-Office Engine',
      targetBuyer: 'COOs, Heads of Operations, Finance Executives',
      executiveSummary: 'Deploy governed document ingestion, automated verification gates, and human-in-the-loop exception workflows for mission-critical middle-office tasks.',
      typicalFriction: 'Senior analysts manually copying data between email attachments, PDFs, spreadsheets, and legacy systems; high human error rates; multi-day processing latency.',
      architecturalFix: 'High-accuracy document parsing pipeline with deterministic validation gates. AI extracts and verifies data; humans only review anomalous edge cases.',
      operationalMetrics: [
        { label: 'Document Processing Time', value: '-82%' },
        { label: 'Error Rate Reduction', value: '99.4% Accuracy' },
        { label: 'Analyst Reallocation', value: '2.5 FTE Savings' },
      ],
      deliverables: [
        'Intelligent Ingestion Architecture & Data Validation Schema',
        'Human-In-The-Loop Exception Handling Matrix',
        'Audit Logging & Compliance Governance Dossier',
        'System Resilience & Fallback Specifications',
      ],
      techStackSpecs: 'Secure AI Parser Middleware + Structured Database Schema + SOC2 Compliant Audit Trail.',
    },
    {
      id: 'niche-rollups',
      icon: Building2,
      badge: 'SYSTEM BLUEPRINT 04',
      image: '/leadership-transformation.png',
      title: 'High-Friction Niche Deployments',
      targetBuyer: 'Multi-Unit Services, Rollups & High-Volume Operations',
      executiveSummary: 'Tailored operating system blueprints engineered specifically for high-transaction, high-compliance, or multi-location operational environments.',
      typicalFriction: 'Decentralized field units or branch offices inventing their own rogue processes, leading to margin erosion, compliance vulnerability, and inconsistent customer experience.',
      architecturalFix: 'Standardized Operating Core: unified dispatch, automated billing reconciliation, job profitability tracking, and localized governance compliance.',
      operationalMetrics: [
        { label: 'Job Margin Expansion', value: '+4.8 pts' },
        { label: 'Billing Cycle Turnaround', value: 'Same Day' },
        { label: 'Branch Compliance Rate', value: '98.5%' },
      ],
      deliverables: [
        'Multi-Unit Standard Operating Core (SOC) Architecture',
        'Field-to-Finance Automated Reconciliation Pipeline',
        'Branch Onboarding Playbook (14-Day Rapid Deployment)',
        'Consolidated Unit-Level Economics Telemetry',
      ],
      techStackSpecs: 'Field Service API Hooks + Financial Ledger Integration + Automated Billing Verification Rules.',
    },
  ];

  const current = blueprints.find((b) => b.id === selectedBlueprint) || blueprints[0];

  return (
    <section id="blueprints" className="py-16 lg:py-20 border-b border-slate-200/90 bg-[#FAFAFD]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-widest text-violet-700 font-bold mb-2">
              Hub & Spoke Architecture · Operational Blueprints
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-slate-900 tracking-tight text-balance">
              Engineered operating systems for complex scale.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md">
            Explore dedicated operational architectures designed for specific mid-market transformation mandates.
          </p>
        </div>

        {/* Blueprint Selector Tabs with Visual Highlights */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {blueprints.map((item) => {
            const Icon = item.icon;
            const isSelected = item.id === selectedBlueprint;
            return (
              <button
                key={item.id}
                onClick={() => setSelectedBlueprint(item.id)}
                className={`p-4 rounded-xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between gap-3 ${
                  isSelected
                    ? 'border-violet-600 bg-white shadow-md ring-2 ring-violet-500/20'
                    : 'border-slate-200 bg-white hover:bg-violet-50/40 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <div
                    className={`w-8 h-8 rounded-md flex items-center justify-center transition-colors ${
                      isSelected
                        ? 'bg-violet-700 text-white shadow-2xs'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="font-mono text-[10px] text-slate-400 font-semibold">
                    {item.badge.replace('SYSTEM BLUEPRINT ', 'BP-0')}
                  </span>
                </div>
                <div>
                  <div className="text-xs font-bold font-heading text-slate-900 line-clamp-1">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                    {item.targetBuyer}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Detailed Blueprint Dossier Card with Visual Image & Metrics */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:p-8 shadow-sm">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left 7 Columns: Context & Architecture */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                {/* Visual Image Banner for Current Blueprint */}
                <div className="h-44 sm:h-52 w-full rounded-xl overflow-hidden mb-6 relative bg-slate-900 shadow-2xs group">
                  <img
                    src={current.image}
                    alt={current.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                  <div className="absolute bottom-3 left-4 flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-white bg-violet-700/90 px-2 py-0.5 rounded">
                      {current.badge}
                    </span>
                    <span className="text-xs text-white/90 font-medium">· {current.targetBuyer}</span>
                  </div>
                </div>

                <h3 className="text-2xl font-bold font-heading text-slate-900 mb-3">
                  {current.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {current.executiveSummary}
                </p>

                {/* Challenge vs Solution comparison */}
                <div className="grid sm:grid-cols-2 gap-3 mb-6">
                  <div className="p-3.5 rounded-lg bg-rose-50/60 border border-rose-200">
                    <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-rose-800 uppercase mb-1">
                      <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
                      <span>Friction Point</span>
                    </div>
                    <p className="text-xs text-slate-700 leading-normal">
                      {current.typicalFriction}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-lg bg-violet-50/60 border border-violet-200">
                    <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-violet-800 uppercase mb-1">
                      <Workflow className="w-3.5 h-3.5 text-violet-600" />
                      <span>Architecture Fix</span>
                    </div>
                    <p className="text-xs text-slate-700 leading-normal">
                      {current.architecturalFix}
                    </p>
                  </div>
                </div>

                {/* Tangible Deliverables List */}
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-2 font-bold">
                    <FileCheck className="w-3.5 h-3.5 text-violet-600" />
                    <span>Included Operating Artifacts</span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-2 text-xs text-slate-700">
                    {current.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-violet-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Technical Specifications & Primary CTA Button */}
              <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-[11px] font-mono text-slate-500 max-w-sm">
                  <span className="text-slate-400 font-semibold">MIDDLE-OFFICE SPEC: </span>
                  <span className="text-slate-700">{current.techStackSpecs}</span>
                </div>
                <button
                  onClick={() => onRequestDiagnostic(current.title)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-violet-700 to-purple-700 hover:from-violet-800 hover:to-purple-800 rounded-md shadow-sm hover:shadow transition-all cursor-pointer whitespace-nowrap self-start sm:self-auto"
                >
                  <span>Request Blueprint Briefing</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-violet-200" />
                </button>
              </div>
            </div>

            {/* Right 5 Columns: Quantified Performance & Proven Impact Anchors */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-slate-200 bg-[#FAFAFD] p-6">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 text-xs font-mono text-slate-500 mb-6 font-bold">
                  <span>METRIC BENCHMARKS</span>
                  <span className="text-violet-700">VERIFIED P&L OUTCOMES</span>
                </div>

                <div className="space-y-5 mb-6">
                  {current.operationalMetrics.map((metric, i) => (
                    <div key={i} className="pb-3 border-b border-slate-200/80 last:border-0 last:pb-0">
                      <div className="text-3xl font-bold font-heading text-slate-900 tabular-nums tracking-tight mb-0.5">
                        {metric.value}
                      </div>
                      <div className="text-xs font-medium text-slate-600">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-lg bg-white border border-slate-200 space-y-1.5 shadow-2xs">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                    <TrendingUp className="w-4 h-4 text-emerald-600" />
                    <span>Fixed-Milestone Timeline</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Structured as a 2-3 week Clarity Sprint into an 8-12 week governed build. Clear milestones, no open-ended agency billing.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-3 border-t border-slate-200 flex items-center justify-between text-xs font-mono text-slate-400">
                <span>COMMERCIAL SOW</span>
                <span className="text-slate-600 font-semibold">ENTERPRISE TOM V3</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
