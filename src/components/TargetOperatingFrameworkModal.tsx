import React, { useState } from 'react';
import { X, Download, Check, FileText, Layers, Shield, Cpu, ExternalLink } from 'lucide-react';
import { generateServicesPdf } from '../utils/generateServicesPdf';

interface TargetOperatingFrameworkModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRequestDiagnostic: () => void;
}

export const TargetOperatingFrameworkModal: React.FC<TargetOperatingFrameworkModalProps> = ({
  isOpen,
  onClose,
  onRequestDiagnostic,
}) => {
  const [downloadInitiated, setDownloadInitiated] = useState(false);

  if (!isOpen) return null;

  const handleDownload = () => {
    setDownloadInitiated(true);
    try {
      const doc = generateServicesPdf();
      doc.save('Lyra_Nova_Services_Executive_Brief.pdf');
    } catch {
      // Fallback to static asset
      const link = document.createElement('a');
      link.href = '/Lyra_Nova_Services_Executive_Brief.pdf';
      link.download = 'Lyra_Nova_Services_Executive_Brief.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="framework-modal-title"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 bg-[#FAFAFD] shrink-0">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-violet-700 font-semibold">
              Proprietary Executive Dossier · Rev 2026.4
            </div>
            <h3 id="framework-modal-title" className="text-lg font-bold font-heading text-slate-900">
              Lyra Nova Target Operating Framework
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-800 rounded-md hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Blueprint Content */}
        <div className="p-6 lg:p-8 overflow-y-auto space-y-6">
          <div className="p-4 rounded-xl bg-violet-50/70 border border-violet-200 text-slate-700 text-xs leading-relaxed">
            <span className="text-slate-900 font-semibold">Executive Architecture Overview:</span> This framework governs the structural transition from founder-dependent ad-hoc coordination to an institutionalized enterprise Operating System. It defines the interface between corporate strategy, middle-office data pipelines, and board-level telemetry.
          </div>

          {/* Layer 1: Strategy & Governance */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-violet-700 font-semibold">
              <Shield className="w-4 h-4" />
              <span>Layer 01: Board & Strategic Governance</span>
            </div>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="font-semibold text-slate-900 mb-1">Executive Decision Rights (RACI)</div>
                <div className="text-slate-600 leading-normal">
                  Eliminates cross-functional stalemates between commercial sales, engineering delivery, and customer success.
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="font-semibold text-slate-900 mb-1">Unified Data Taxonomy</div>
                <div className="text-slate-600 leading-normal">
                  Single, canonical definition of pipeline stage, gross margin, unbilled WIP, and capacity runway across all tools.
                </div>
              </div>
            </div>
          </div>

          {/* Layer 2: The PMO Cadence */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-purple-700 font-semibold">
              <Layers className="w-4 h-4" />
              <span>Layer 02: PMO Operating Rhythm</span>
            </div>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="font-semibold text-slate-900 mb-1">Weekly Friction Triage (45 Min)</div>
                <div className="text-slate-600 leading-normal">
                  Strictly forward-looking. Focuses 100% of executive time on resolving systemic blockers rather than recounting status.
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="font-semibold text-slate-900 mb-1">14-Day Delivery Sprints</div>
                <div className="text-slate-600 leading-normal">
                  Continuous operational refinement. Ensures infrastructure projects complete without delaying daily revenue operations.
                </div>
              </div>
            </div>
          </div>

          {/* Layer 3: Governed Middle-Office Engine */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-700 font-semibold">
              <Cpu className="w-4 h-4" />
              <span>Layer 03: Governed Middle-Office Automation</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2">
              <div className="flex items-center justify-between text-slate-700">
                <span className="font-semibold text-slate-900">Intelligent Data Pipeline & Audit Gate</span>
                <span className="font-mono text-emerald-700 font-semibold text-[11px]">Zero Untracked Changes</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Connects inbound commercial contracts, vendor procurement, and project tracking through automated parsers. Humans review anomalies; systems handle repetitive manual synchronizations.
              </p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-slate-100 bg-[#FAFAFD] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 shrink-0">
          <button
            onClick={handleDownload}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-800 bg-white hover:bg-slate-50 border border-slate-200 rounded-md transition-colors cursor-pointer shadow-2xs"
          >
            {downloadInitiated ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Executive Brief PDF Downloaded</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4 text-violet-600" />
                <span>Download Executive Brief (PDF)</span>
              </>
            )}
          </button>

          <button
            onClick={() => {
              onClose();
              onRequestDiagnostic();
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-violet-700 hover:bg-violet-800 rounded-md transition-colors cursor-pointer font-heading shadow-xs"
          >
            <span>Apply Framework via Diagnostic</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
