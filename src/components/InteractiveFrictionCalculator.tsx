import React, { useState } from 'react';
import { Calculator, ArrowUpRight, TrendingUp, DollarSign, Clock, ShieldAlert, Sparkles } from 'lucide-react';

interface InteractiveFrictionCalculatorProps {
  onRequestDiagnostic: (topicContext?: string) => void;
}

export const InteractiveFrictionCalculator: React.FC<InteractiveFrictionCalculatorProps> = ({
  onRequestDiagnostic,
}) => {
  const [arrMillions, setArrMillions] = useState<number>(35);
  const [headcount, setHeadcount] = useState<number>(120);
  const [frictionType, setFrictionType] = useState<'middle_office' | 'post_mna' | 'founder_bottleneck' | 'pmo_chaos'>('middle_office');

  // Dynamic calculations based on operational benchmark models
  // Middle office capacity leakage: approx 4% to 7% of total revenue in uncoordinated scale-ups
  const capacityLeakageRate = frictionType === 'post_mna' ? 0.068 : frictionType === 'founder_bottleneck' ? 0.052 : frictionType === 'pmo_chaos' ? 0.061 : 0.048;
  const estimatedAnnualLeakage = Math.round(arrMillions * 1000000 * capacityLeakageRate);
  
  // Executive hours lost monthly across leadership & directors
  const monthlyExecHoursLost = Math.round(headcount * 0.45 * (frictionType === 'founder_bottleneck' ? 1.4 : 1.0));

  // Trapped unbilled WIP / delayed invoicing
  const trappedWIP = Math.round((arrMillions * 1000000 / 12) * (frictionType === 'post_mna' ? 0.45 : 0.28));

  // Projected 90-day EBITDA recovery with Lyra Nova TOM deployment
  const projected90DayRecovery = Math.round(estimatedAnnualLeakage * 0.35);

  const getFrictionLabel = () => {
    switch (frictionType) {
      case 'middle_office':
        return 'Middle-Office Coordination Drag & Manual Handoffs';
      case 'post_mna':
        return 'Post-M&A Multi-System Fragmentation & Duplicate Tech';
      case 'founder_bottleneck':
        return 'Founder Acting as Human Router for Operations';
      case 'pmo_chaos':
        return 'Unclear Project RACI Ownership & Slipping Deadlines';
    }
  };

  return (
    <section id="calculator" className="py-20 lg:py-28 border-b border-slate-200/90 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-widest text-violet-700 font-semibold mb-3">
              Executive Benchmarking Tool · Real-Time Assessment
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-slate-900 tracking-tight text-balance">
              Calculate your operational friction cost.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md">
            Model the invisible revenue leakage and trapped capacity inside your current middle-office operating structure.
          </p>
        </div>

        {/* Interactive Calculator Workspace */}
        <div className="rounded-2xl border border-slate-200 bg-[#FAFAFD] p-6 lg:p-10 shadow-sm">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Left 7 Columns: Interactive Sliders & Inputs */}
            <div className="lg:col-span-7 space-y-8">
              {/* Slider 1: Annual Revenue (ARR) */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold text-slate-800">
                    Annual Recurring Revenue (ARR)
                  </label>
                  <span className="font-mono text-base font-bold text-violet-700 bg-violet-100/70 px-3 py-0.5 rounded">
                    ${arrMillions}M ARR
                  </span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="150"
                  step="5"
                  value={arrMillions}
                  onChange={(e) => setArrMillions(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-violet-600"
                />
                <div className="flex justify-between text-[11px] font-mono text-slate-500 mt-1.5">
                  <span>$10M (Emerging Scale-up)</span>
                  <span>$75M</span>
                  <span>$150M+ (Mid-Market)</span>
                </div>
              </div>

              {/* Slider 2: Full-Time Headcount */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold text-slate-800">
                    Total Enterprise Headcount
                  </label>
                  <span className="font-mono text-base font-bold text-violet-700 bg-violet-100/70 px-3 py-0.5 rounded">
                    {headcount} Team Members
                  </span>
                </div>
                <input
                  type="range"
                  min="25"
                  max="450"
                  step="5"
                  value={headcount}
                  onChange={(e) => setHeadcount(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-violet-600"
                />
                <div className="flex justify-between text-[11px] font-mono text-slate-500 mt-1.5">
                  <span>25 FTEs</span>
                  <span>200 FTEs</span>
                  <span>450+ FTEs</span>
                </div>
              </div>

              {/* Selector 3: Primary Operational Friction Domain */}
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-3">
                  Primary Friction Characteristic
                </label>
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    { id: 'middle_office', label: 'Middle-Office Drag', desc: 'Manual spreadsheet handoffs between sales & fulfillment' },
                    { id: 'post_mna', label: 'Post-M&A Fragmentation', desc: 'Conflicting ERPs, redundant software, delayed close' },
                    { id: 'founder_bottleneck', label: 'Founder Bottleneck', desc: 'Executive acting as router for all critical decisions' },
                    { id: 'pmo_chaos', label: 'PMO Execution Drag', desc: 'Unclear RACI, missing milestones, delivery delays' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFrictionType(item.id as any)}
                      className={`p-3.5 rounded-lg border text-left transition-all cursor-pointer ${
                        frictionType === item.id
                          ? 'border-violet-500 bg-violet-50/80 shadow-2xs'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="text-xs font-bold text-slate-900 mb-1">
                        {item.label}
                      </div>
                      <div className="text-[11px] text-slate-500 leading-snug">
                        {item.desc}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Real-Time Calculated Operational Exposure Ledger */}
            <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 lg:p-7 shadow-sm">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-500">
                  ESTIMATED ANNUAL EXPOSURE
                </span>
                <span className="text-xs font-mono font-semibold text-violet-700">
                  CONFIDENCE: 92%
                </span>
              </div>

              {/* Main Quantified Callouts */}
              <div className="space-y-5 mb-8">
                <div>
                  <div className="text-xs text-slate-500 mb-1">Estimated Annual Capacity Leakage</div>
                  <div className="text-3xl sm:text-4xl font-bold font-heading text-slate-900 tabular-nums">
                    ${(estimatedAnnualLeakage / 1000).toLocaleString()}k <span className="text-xs font-normal text-slate-500 font-sans">/ year</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                  <div>
                    <div className="text-xs text-slate-500 mb-0.5">Trapped Unbilled WIP</div>
                    <div className="text-lg font-bold font-heading text-slate-800 tabular-nums">
                      ${(trappedWIP / 1000).toLocaleString()}k
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 mb-0.5">Exec Hours Lost / Mo</div>
                    <div className="text-lg font-bold font-heading text-slate-800 tabular-nums">
                      {monthlyExecHoursLost} hrs
                    </div>
                  </div>
                </div>

                {/* Projected 90-Day Recovery with Lyra Nova */}
                <div className="p-4 rounded-lg bg-violet-50/70 border border-violet-200/80">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-violet-900 mb-1">
                    <Sparkles className="w-3.5 h-3.5 text-violet-600" />
                    <span>Projected 90-Day Margin Recovery</span>
                  </div>
                  <div className="text-2xl font-bold font-heading text-violet-950 tabular-nums mb-1">
                    ${(projected90DayRecovery / 1000).toLocaleString()}k
                  </div>
                  <p className="text-[11px] text-slate-600 leading-normal">
                    Through Target Operating Model alignment, automated verification gates, and weekly PMO triage.
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() =>
                  onRequestDiagnostic(
                    `Friction Calculator Analysis: $${arrMillions}M ARR, ${headcount} FTEs, ${getFrictionLabel()}`
                  )
                }
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-violet-700 via-purple-700 to-indigo-700 hover:from-violet-800 hover:to-indigo-800 rounded-xl transition-all shadow-md shadow-violet-500/25 hover:shadow-lg hover:shadow-violet-500/40 hover:scale-[1.01] active:scale-[0.98] cursor-pointer border border-violet-400/30"
              >
                <span>Request Diagnostic For This Profile</span>
                <ArrowUpRight className="w-4 h-4 text-violet-200" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
