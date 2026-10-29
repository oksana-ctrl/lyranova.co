import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface ExecutiveExperienceProps {
  onRequestDiagnostic: () => void;
}

export const ExecutiveExperience: React.FC<ExecutiveExperienceProps> = ({ onRequestDiagnostic }) => {
  return (
    <section id="experience" className="py-20 lg:py-24 border-b border-slate-200/90 bg-[#FAFAFD]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-widest text-violet-700 font-semibold mb-3">
              Executive Experience · Operator Track Record
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-slate-900 tracking-tight text-balance">
              Senior judgment and technical depth in one delivery partnership.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md">
            Lyra Nova brings together senior operating leadership and forward-deployed engineering experience to connect strategy, architecture, governance, and execution.
          </p>
        </div>

        {/* Feature Visual Asset Card */}
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm mb-12">
          <div className="grid lg:grid-cols-12 gap-0 items-center">
            {/* Visual Image Banner */}
            <div className="lg:col-span-7 h-72 sm:h-96 w-full relative bg-slate-950 overflow-hidden group">
              <img
                src="/executive-partnership.png"
                alt="Two senior advisors reviewing a strategic decision together"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/30 lg:to-black/50" />
              <div className="absolute bottom-4 left-4 p-2 px-3 rounded bg-slate-950/80 backdrop-blur-md text-white text-xs font-mono">
                Senior judgment. Practical partnership.
              </div>
            </div>

            {/* 4 Quantitative Proof Metrics */}
            <div className="lg:col-span-5 p-8 lg:p-10 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="text-3xl sm:text-4xl font-bold font-heading text-violet-800 tabular-nums">
                    200+
                  </div>
                  <div className="text-xs text-slate-600 mt-1 leading-snug">
                    Engineers in a global organization scaled from an initial five-person team.
                  </div>
                </div>

                <div>
                  <div className="text-3xl sm:text-4xl font-bold font-heading text-violet-800 tabular-nums">
                    40
                  </div>
                  <div className="text-xs text-slate-600 mt-1 leading-snug">
                    Specialists aligned across architecture, SRE, and QA for agentic AI deployments.
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <div className="text-3xl sm:text-4xl font-bold font-heading text-slate-900 tabular-nums">
                    $10M+
                  </div>
                  <div className="text-xs text-slate-600 mt-1 leading-snug">
                    Enterprise accounts managed across complex technology environments.
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <div className="text-3xl sm:text-4xl font-bold font-heading text-slate-900 tabular-nums">
                    5+
                  </div>
                  <div className="text-xs text-slate-600 mt-1 leading-snug">
                    Countries connected through cross-functional operations and delivery leadership.
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <button
                  onClick={onRequestDiagnostic}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-violet-700 hover:text-violet-900 transition-colors cursor-pointer"
                >
                  <span>Discuss Your Transformation Priority</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Practice Areas Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-2xs">
            <span className="font-mono text-xs text-violet-700 font-bold">01</span>
            <h3 className="font-bold text-slate-900 text-sm mt-1 mb-1 font-heading">
              AI & Systems Architecture
            </h3>
            <p className="text-xs text-slate-600 leading-normal">
              Agentic AI, distributed systems, platform integration, and production-grade technical architecture.
            </p>
          </div>

          <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-2xs">
            <span className="font-mono text-xs text-violet-700 font-bold">02</span>
            <h3 className="font-bold text-slate-900 text-sm mt-1 mb-1 font-heading">
              Enterprise Transformation
            </h3>
            <p className="text-xs text-slate-600 leading-normal">
              Target Operating Models, PMO and portfolio governance, organizational scaling, and delivery rhythms.
            </p>
          </div>

          <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-2xs">
            <span className="font-mono text-xs text-violet-700 font-bold">03</span>
            <h3 className="font-bold text-slate-900 text-sm mt-1 mb-1 font-heading">
              Regulated Delivery
            </h3>
            <p className="text-xs text-slate-600 leading-normal">
              Multi-party technology launches, certification visibility, ISO 27001, risk controls, and market readiness.
            </p>
          </div>

          <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-2xs">
            <span className="font-mono text-xs text-violet-700 font-bold">04</span>
            <h3 className="font-bold text-slate-900 text-sm mt-1 mb-1 font-heading">
              Founder & Advisory
            </h3>
            <p className="text-xs text-slate-600 leading-normal">
              Technical consulting, enterprise agreements, RFX leadership, fractional COO advisory, and concept-to-MVP.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
