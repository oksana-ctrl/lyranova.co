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
      title: 'Scale-Up PMO Governance & Cadence',
      targetBuyer: 'Founders & COOs at $15M–$75M ARR',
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
      techStackSpecs: 'Airtable/SmartSuite Enterprise Schema + Slack Notification Webhooks + Governed Bi-directional Sync.',
    },
    {
      id: 'post-mna',
      icon: GitMerge,
      badge: 'SYSTEM BLUEPRINT 02',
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
      title: 'High-Friction Niche Deployments',
      targetBuyer: 'HVAC Rollups, Legal/Accounting Networks, Multi-Unit Services',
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
    <section id="blueprints" className="py-20 lg:py-28 border-b border-slate-200/90 bg-[#FAFAFD]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-widest text-violet-700 font-semibold mb-3">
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

        {/* Blueprint Selector Tabs (Interactive Hub & Spoke Navigation) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {blueprints.map((item) => {
            const Icon = item.icon;
            const isSelected = item.id === selectedBlueprint;
            return (
              <button
                key={item.id}
                onClick={() => setSelectedBlueprint(item.id)}
                className={`p-4 rounded-xl border text-left transition-all duration-150 cursor-pointer flex flex-col justify-between gap-4 ${
                  isSelected
                    ? 'border-violet-500 bg-white shadow-sm ring-1 ring-violet-400'
                    : 'border-slate-200 bg-white hover:bg-violet-50/40 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <div
                    className={`w-8 h-8 rounded-md flex items-center justify-center ${
                      isSelected
                        ? 'bg-violet-100 text-violet-700'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="font-mono text-[10px] text-slate-400 font-medium">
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

        {/* Detailed Blueprint Dossier Card in Light Theme */}
        <div className="rounded-2xl border border-slate-200 bg-white p-7 lg:p-10 shadow-sm">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left 7 Columns: Context, Challenge, Architectural Solution */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 text-xs font-mono text-violet-700 font-semibold mb-2">
                  <span>{current.badge}</span>
                  <span className="text-slate-300">/</span>
                  <span className="text-slate-600">{current.targetBuyer}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 mb-4">
                  {current.title}
                </h3>
                <p className="text-base text-slate-600 leading-relaxed mb-6">
                  {current.executiveSummary}
                </p>

                {/* Challenge vs Solution comparison */}
                <div className="space-y-4 mb-8">
                  <div className="p-4 rounded-lg bg-rose-50/60 border border-rose-200">
                    <div className="flex items-center gap-2 text-xs font-mono font-semibold text-rose-800 uppercase mb-1">
                      <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
                      <span>The Operational Friction</span>
                    </div>
                    <p className="text-xs text-slate-700 leading-normal">
                      {current.typicalFriction}
                    </p>
                  </div>

                  <div className="p-4 rounded-lg bg-violet-50/60 border border-violet-200">
                    <div className="flex items-center gap-2 text-xs font-mono font-semibold text-violet-800 uppercase mb-1">
                      <Workflow className="w-3.5 h-3.5 text-violet-600" />
                      <span>The Lyra Nova Architecture</span>
                    </div>
                    <p className="text-xs text-slate-700 leading-normal">
                      {current.architecturalFix}
                    </p>
                  </div>
                </div>

                {/* Tangible Deliverables List */}
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2 font-semibold">
                    <FileCheck className="w-3.5 h-3.5 text-violet-600" />
                    <span>Included Operating Artifacts & Deliverables</span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-2 text-xs text-slate-700">
                    {current.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-violet-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Technical Implementation Boundaries */}
              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-[11px] font-mono text-slate-500">
                  <span className="text-slate-400">SPECIFICATIONS: </span>
                  <span className="text-slate-700">{current.techStackSpecs}</span>
                </div>
                <button
                  onClick={() => onRequestDiagnostic(current.title)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-violet-700 hover:bg-violet-800 rounded-md transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto shadow-2xs"
                >
                  <span>Request Blueprint Briefing</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right 5 Columns: Quantified Performance & Proven Impact Anchors */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-slate-200 bg-[#FAFAFD] p-6 lg:p-7">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 text-xs font-mono text-slate-500 mb-6 font-semibold">
                  <span>METRIC BENCHMARKS</span>
                  <span className="text-violet-700">VERIFIED OUTCOMES</span>
                </div>

                <div className="space-y-6 mb-8">
                  {current.operationalMetrics.map((metric, i) => (
                    <div key={i} className="pb-4 border-b border-slate-200/80 last:border-0 last:pb-0">
                      <div className="text-3xl font-bold font-heading text-slate-900 tabular-nums tracking-tight mb-1">
                        {metric.value}
                      </div>
                      <div className="text-xs font-medium text-slate-600">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-lg bg-white border border-slate-200 space-y-2 shadow-2xs">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                    <TrendingUp className="w-4 h-4 text-emerald-600" />
                    <span>Implementation Timeline Guarantee</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Designed as a discrete 2–3 week Clarity Sprint leading into an 8–12 week governed build. Clear milestones, no open-ended billing.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-200 flex items-center justify-between text-xs font-mono text-slate-400">
                <span>COMMERCIAL CODE</span>
                <span className="text-slate-600">SOW // ARCH-V3</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
