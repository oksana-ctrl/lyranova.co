import React, { useState } from 'react';
import { X, Check, ArrowRight, ShieldCheck, CheckCircle, AlertCircle } from 'lucide-react';
import { submitContactForm } from '../utils/submitContactForm';

interface ExecutiveDiagnosticModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTopic?: string;
}

export const ExecutiveDiagnosticModal: React.FC<ExecutiveDiagnosticModalProps> = ({
  isOpen,
  onClose,
  initialTopic,
}) => {
  const [step, setStep] = useState<number>(1);
  const [revenueBand, setRevenueBand] = useState<string>('$25M-$50M ARR');
  const [bottleneck, setBottleneck] = useState<string>(
    initialTopic || 'Middle-office coordination & manual spreadsheet drag'
  );
  const [role, setRole] = useState<string>('Founder / CEO');
  const [timeline, setTimeline] = useState<string>('30-60 Days');
  const [budgetReadiness, setBudgetReadiness] = useState<string>('C$25k-$45k (Full System Build)');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    notes: '',
  });

  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.company.trim()) {
      setErrorMsg('Please complete your name, corporate email, and company.');
      return;
    }
    if (!formData.email.includes('@') || !formData.email.includes('.')) {
      setErrorMsg('Please provide a valid corporate email address.');
      return;
    }
    setErrorMsg('');
    setIsSubmitting(true);

    try {
      await submitContactForm({
        subject: `Lyra Nova operational diagnostic request — ${formData.company}`,
        sourcePath: window.location.pathname,
        fields: {
          inquiryType: 'Operational Diagnostic Request',
          name: formData.name,
          email: formData.email,
          company: formData.company,
          notes: formData.notes,
          revenueBand,
          executiveRole: role,
          operationalBottleneck: bottleneck,
          targetTimeline: timeline,
          budgetReadiness,
        },
      });
      setIsSubmitted(true);
    } catch {
      setErrorMsg(
        'We could not transmit your request. Please try again or email contact@lyranova.co directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setStep(1);
    setFormData({ name: '', email: '', company: '', notes: '' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="diagnostic-modal-title"
      >
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 bg-[#FAFAFD]">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-violet-700 font-semibold">
              Executive Qualification & Intake Matrix
            </div>
            <h3 id="diagnostic-modal-title" className="text-lg font-bold font-heading text-slate-900">
              Request an Operational Diagnostic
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

        {/* Modal Body */}
        <div className="p-6 lg:p-8 max-h-[80vh] overflow-y-auto">
          {!isSubmitted ? (
            <div>
              {/* Progress Indicator */}
              <div className="flex items-center justify-between text-xs font-mono text-slate-500 mb-6 pb-4 border-b border-slate-100">
                <span>STEP {step} OF 3</span>
                <span className="text-violet-700 font-semibold">
                  {step === 1 && 'QUALIFICATION & SCALE'}
                  {step === 2 && 'BOTTLENECK & TIMELINE'}
                  {step === 3 && 'EXECUTIVE DISPATCH'}
                </span>
              </div>

              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-700 font-semibold mb-2">
                      1. Annual Revenue Band (Mid-market scope: $10M-$150M+)
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      {['$10M-$25M ARR', '$25M-$50M ARR', '$50M-$100M ARR', '$100M-$150M+ ARR'].map((band) => (
                        <button
                          key={band}
                          type="button"
                          onClick={() => setRevenueBand(band)}
                          className={`p-3 rounded-lg border text-left text-xs font-medium transition-colors cursor-pointer ${
                            revenueBand === band
                              ? 'border-violet-500 bg-violet-50 text-violet-950 font-bold shadow-2xs'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300'
                          }`}
                        >
                          {band}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-700 font-semibold mb-2">
                      2. Your Executive Role
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      {[
                        'Founder / CEO',
                        'COO / VP Operations',
                        'Board Member / PE Partner',
                        'CFO / Transformation Lead',
                      ].map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setRole(r)}
                          className={`p-3 rounded-lg border text-left text-xs font-medium transition-colors cursor-pointer ${
                            role === r
                              ? 'border-violet-500 bg-violet-50 text-violet-950 font-bold shadow-2xs'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300'
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-violet-700 hover:bg-violet-800 rounded-md transition-colors cursor-pointer shadow-xs"
                    >
                      <span>Proceed to Bottlenecks</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-700 font-semibold mb-2">
                      3. Primary Operational Friction Point
                    </label>
                    <div className="space-y-2">
                      {[
                        'Middle-office coordination & manual spreadsheet drag',
                        'Post-M&A fragmentation across acquired systems & teams',
                        'Lack of disciplined PMO governance (founder bottlenecked)',
                        'Need for intelligent workflow automation without dev sprawl',
                      ].map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setBottleneck(item)}
                          className={`w-full p-3 rounded-lg border text-left text-xs font-medium transition-colors cursor-pointer flex items-center justify-between ${
                            bottleneck === item
                              ? 'border-violet-500 bg-violet-50 text-violet-950 font-bold shadow-2xs'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300'
                          }`}
                        >
                          <span>{item}</span>
                          {bottleneck === item && <Check className="w-4 h-4 text-violet-700 shrink-0" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase text-slate-700 font-semibold mb-2">
                        Target Start Horizon
                      </label>
                      <select
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className="w-full p-2.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-800 focus:border-violet-500 focus:outline-none"
                      >
                        <option value="Immediate (Within 30 Days)">Immediate (Within 30 Days)</option>
                        <option value="30-60 Days">30-60 Days</option>
                        <option value="60-90 Days">60-90 Days</option>
                        <option value="Exploratory / Budget Planning">Exploratory / Budget Planning</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase text-slate-700 font-semibold mb-2">
                        Budget Allocation
                      </label>
                      <select
                        value={budgetReadiness}
                        onChange={(e) => setBudgetReadiness(e.target.value)}
                        className="w-full p-2.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-800 focus:border-violet-500 focus:outline-none"
                      >
                        <option value="C$7,500+ (Operational Clarity Sprint)">C$7,500+ (Clarity Sprint)</option>
                        <option value="C$25,000-$45,000 (Operating System Build)">C$25k-$45k (OS Build)</option>
                        <option value="Executive Advisory Retainer (Ongoing)">Executive Retainer</option>
                      </select>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-between items-center">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="text-xs text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                    >
                      ← Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-violet-700 hover:bg-violet-800 rounded-md transition-colors cursor-pointer shadow-xs"
                    >
                      <span>Next: Executive Dispatch</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {errorMsg && (
                    <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase text-slate-700 font-semibold mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Marcus Vance"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:border-violet-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase text-slate-700 font-semibold mb-1.5">
                        Corporate Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="marcus@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:border-violet-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-700 font-semibold mb-1.5">
                      Company Name & Domain *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Apex Industrial Solutions (apexind.com)"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:border-violet-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-700 font-semibold mb-1.5">
                      Brief Context or Immediate Priority (Optional)
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Key bottlenecks, M&A integration timeline, or current tooling friction..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:border-violet-500 focus:outline-none resize-none"
                    />
                  </div>

                  {/* Summary of qualification profile */}
                  <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-[11px] font-mono text-slate-600 space-y-1">
                    <div className="text-violet-800 font-semibold">QUALIFICATION PROFILE SUMMARY:</div>
                    <div>Scale: {revenueBand} · Role: {role}</div>
                    <div>Bottleneck: {bottleneck}</div>
                    <div>Target Start: {timeline} · Scope: {budgetReadiness}</div>
                  </div>

                  <div className="pt-2 flex justify-between items-center">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="text-xs text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                    >
                      ← Back
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-violet-700 hover:bg-violet-800 rounded-md transition-colors cursor-pointer font-heading shadow-xs disabled:cursor-wait disabled:opacity-60"
                    >
                      <span>{isSubmitting ? 'Transmitting…' : 'Transmit Executive Request'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          ) : (
            /* Submission Confirmation Screen */
            <div className="py-8 text-center space-y-5">
              <div className="w-12 h-12 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-700 mx-auto flex items-center justify-center">
                <CheckCircle className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-emerald-700 font-bold mb-1">
                  DISPATCH CONFIRMED · QUALIFIED FOR DIRECT REVIEW
                </div>
                <h4 className="text-2xl font-bold font-heading text-slate-900">
                  Executive Briefing Dossier Prepared
                </h4>
              </div>
              <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                Thank you, <span className="text-slate-950 font-semibold">{formData.name}</span>. Your operational profile for <span className="text-slate-950 font-semibold">{formData.company}</span> ({revenueBand}) has been routed directly to our senior operating advisor.
              </p>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-left max-w-md mx-auto text-xs space-y-2">
                <div className="font-mono text-slate-500 uppercase text-[10px] font-semibold">Recommended Engagement Track:</div>
                <div className="font-semibold text-slate-900">
                  {budgetReadiness.includes('Clarity') ? 'Operational Clarity Sprint (2-3 Weeks)' : 'Operating System Build (8-12 Weeks)'}
                </div>
                <div className="text-slate-600 text-[11px]">
                  Direct follow-up will arrive at <span className="text-violet-700 font-medium">{formData.email}</span> within 1 business day with proposed briefing calendar coordinates.
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors cursor-pointer"
                >
                  Return to Site
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Note */}
        <div className="px-6 py-3.5 border-t border-slate-100 bg-[#FAFAFD] flex items-center justify-between text-[11px] text-slate-500 font-mono">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-slate-500" />
            <span>Strict Board-Level NDA & Discretion</span>
          </div>
          <span>CANADA · GLOBAL OUTREACH</span>
        </div>
      </div>
    </div>
  );
};
