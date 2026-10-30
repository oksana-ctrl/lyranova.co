import React from 'react';
import { ArrowUpRight, FileSpreadsheet, ShieldCheck, CheckCircle2, Clock, Sparkles } from 'lucide-react';

interface ExecutiveCtaBannerProps {
  onRequestDiagnostic: () => void;
  onOpenFramework: () => void;
}

export const ExecutiveCtaBanner: React.FC<ExecutiveCtaBannerProps> = ({
  onRequestDiagnostic,
  onOpenFramework,
}) => {
  return (
    <section className="py-20 lg:py-24 bg-white border-b border-slate-200/90 relative overflow-hidden">
      {/* Subtle Lilac Ambient Wash */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-50/40 to-purple-50/60 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 lg:px-10 relative">
        <div className="rounded-3xl border-2 border-violet-300/80 bg-gradient-to-br from-white via-violet-50/50 to-purple-50/40 p-8 sm:p-12 lg:p-16 shadow-xl shadow-purple-900/5 text-center relative overflow-hidden">
          {/* Decorative Corner Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-violet-400/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-400/10 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

          {/* Kicker */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-100/80 border border-violet-200 text-violet-800 text-xs font-mono font-bold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5 text-violet-700" />
            <span>Executive Engagement · Rapid 2-3 Wk Onramp</span>
          </div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-slate-900 tracking-tight mb-5 max-w-3xl mx-auto text-balance">
            Ready to turn strategic ambiguity into disciplined execution?
          </h2>

          {/* Subheading */}
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed mb-10">
            Book an executive briefing with our Managing Operator. We will diagnose your middle-office bottlenecks, review your operating architecture, and map out immediate EBITDA recovery.
          </p>

          {/* High-Impact Appealing Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <button
              onClick={onRequestDiagnostic}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 text-xs font-bold tracking-wider uppercase text-white bg-gradient-to-r from-violet-700 via-purple-700 to-indigo-700 hover:from-violet-800 hover:to-indigo-800 rounded-xl shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer whitespace-nowrap border border-violet-400/30"
            >
              <span>Request an Operational Diagnostic</span>
              <ArrowUpRight className="w-4 h-4 text-violet-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>

            <button
              onClick={onOpenFramework}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 text-xs font-bold tracking-wider uppercase text-slate-800 bg-white hover:bg-violet-50 hover:text-violet-900 border border-slate-300 rounded-xl transition-all duration-150 shadow-xs hover:border-violet-300 cursor-pointer whitespace-nowrap"
            >
              <FileSpreadsheet className="w-4 h-4 text-violet-600" />
              <span>Review Operating Framework</span>
            </button>
          </div>

          {/* Trust Guarantees */}
          <div className="pt-8 border-t border-violet-200/60 flex flex-wrap items-center justify-center gap-y-3 gap-x-8 text-xs text-slate-600 font-medium">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-violet-700 shrink-0" />
              <span>Strict Bilateral Non-Disclosure (NDA)</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-violet-700 shrink-0" />
              <span>C$7,500+ Fixed Milestone (2-3 Weeks)</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-violet-700 shrink-0" />
              <span>Direct Founder & COO Engagement</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
