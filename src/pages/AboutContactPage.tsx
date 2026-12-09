import React, { useState } from 'react';
import { ShieldCheck, Mail, MapPin, CheckCircle, ArrowUpRight, Cpu, Layers, ShieldAlert, Award } from 'lucide-react';
import { SeoMeta } from '../components/SeoMeta';
import { submitContactForm } from '../utils/submitContactForm';

interface AboutContactPageProps {
  onRequestDiagnostic: (topicContext?: string) => void;
}

export const AboutContactPage: React.FC<AboutContactPageProps> = ({ onRequestDiagnostic }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    role: '',
    revenueBand: '$25M-$50M ARR',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.company.trim()) {
      setErrorMessage('Please fill in your name, corporate email, and company.');
      return;
    }
    if (!formData.email.includes('@') || !formData.email.includes('.')) {
      setErrorMessage('Please enter a valid corporate email address.');
      return;
    }
    setErrorMessage('');
    setIsSubmitting(true);

    try {
      await submitContactForm({
        subject: `Lyra Nova confidential inquiry — ${formData.company}`,
        sourcePath: '/about',
        fields: {
          inquiryType: 'About & Contact page inquiry',
          name: formData.name,
          email: formData.email,
          company: formData.company,
          role: formData.role,
          revenueBand: formData.revenueBand,
          message: formData.message,
        },
      });
      setSubmitted(true);
    } catch {
      setErrorMessage(
        'We could not send your inquiry. Please try again or email contact@lyranova.co directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SeoMeta
        title="About & Contact: Senior Operating Leadership"
        description="Learn about Lyra Nova's executive operating background, confidentiality standards, and contact senior operating advisors for mid-market scale-ups."
        canonicalPath="/about"
      />

      {/* Header */}
      <section className="py-16 lg:py-20 border-b border-slate-200/90 bg-[#FAFAFD] bg-light-architect-grid">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-widest text-violet-700 font-bold mb-3">
              About & Contact · Senior Advisory
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-slate-900 tracking-tight mb-5">
              Senior operating judgment and execution depth.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Lyra Nova is an executive advisory practice serving mid-market scale-ups, private equity sponsors, and growth companies. We bridge the gap between high-level strategy and frontline systems delivery.
            </p>
          </div>
        </div>
      </section>

      {/* Executive Overview & Partner Photo */}
      <section className="py-16 lg:py-24 border-b border-slate-200/90 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-16">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-mono uppercase tracking-widest text-violet-700 font-bold">
                Our Purpose
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 leading-tight">
                Quiet, disciplined execution for leaders navigating complex inflection points.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                When companies reach $10M to $150M in annual revenue, the informal coordination that powered early growth begins to fracture. Founders become bottlenecks, departments develop competing priorities, and transformation initiatives stall between strategy and execution.
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                We embed alongside leadership teams as a high-trust operating partner. We clarify decision rights, establish PMO cadences, and design modern, connected workflows with proportionate governance and complete client ownership.
              </p>

              <div className="pt-2 flex items-center gap-6 text-xs text-slate-500 font-mono">
                <div className="flex items-center gap-1.5 font-semibold text-slate-800">
                  <ShieldCheck className="w-4 h-4 text-violet-600" />
                  <span>Strict Board-Level Confidentiality</span>
                </div>
                <span>·</span>
                <div>Canada · Global Outreach</div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-slate-200 bg-slate-950 overflow-hidden shadow-xl shadow-purple-900/5 relative group">
                <div className="h-80 sm:h-96 w-full relative">
                  <img
                    src="/executive-partnership.png"
                    alt="Senior operating advisors in strategic consultation"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 p-3 rounded-xl bg-slate-900/90 backdrop-blur-md border border-slate-700 text-white text-xs font-mono flex items-center justify-between">
                    <span>Senior judgment · Practical partnership</span>
                    <span className="text-violet-300 font-semibold">Lyra Nova</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Core Operating Background Areas */}
          <div className="border-t border-slate-200/90 pt-16">
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-mono uppercase tracking-widest text-violet-700 font-bold mb-1 block">
                Foundational Background
              </span>
              <h3 className="text-2xl font-bold font-heading text-slate-900">
                Four pillars of operating experience.
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Our advisors draw from previous leadership roles scaling complex organizations and enterprise initiatives.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Pillar 1 */}
              <div className="p-5 rounded-xl border border-slate-200 bg-[#FAFAFD] space-y-3">
                <div className="w-8 h-8 rounded-lg bg-violet-100 flex items-center justify-center text-violet-700">
                  <Cpu className="w-4 h-4" />
                </div>
                <h4 className="text-base font-bold font-heading text-slate-900">
                  AI & Systems Architecture
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Deep background in modern software engineering, workflow automation, and structured document parsing with human-in-the-loop review gates.
                </p>
                <div className="text-[11px] font-mono text-slate-500 pt-2 border-t border-slate-200">
                  Scaled technical organizations to 200+ in prior roles
                </div>
              </div>

              {/* Pillar 2 */}
              <div className="p-5 rounded-xl border border-slate-200 bg-[#FAFAFD] space-y-3">
                <div className="w-8 h-8 rounded-lg bg-violet-100 flex items-center justify-center text-violet-700">
                  <Layers className="w-4 h-4" />
                </div>
                <h4 className="text-base font-bold font-heading text-slate-900">
                  Enterprise Transformation
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Experience designing and deploying Target Operating Models, portfolio PMO rhythms, and cross-functional delivery cadences.
                </p>
                <div className="text-[11px] font-mono text-slate-500 pt-2 border-t border-slate-200">
                  Aligned 40+ specialized delivery leads
                </div>
              </div>

              {/* Pillar 3 */}
              <div className="p-5 rounded-xl border border-slate-200 bg-[#FAFAFD] space-y-3">
                <div className="w-8 h-8 rounded-lg bg-violet-100 flex items-center justify-center text-violet-700">
                  <ShieldAlert className="w-4 h-4" />
                </div>
                <h4 className="text-base font-bold font-heading text-slate-900">
                  Regulated Delivery
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Governance across demanding operational sectors where data privacy, client compliance, and strict operational security are non-negotiable.
                </p>
                <div className="text-[11px] font-mono text-slate-500 pt-2 border-t border-slate-200">
                  SOC2, ISO & enterprise risk protocols
                </div>
              </div>

              {/* Pillar 4 */}
              <div className="p-5 rounded-xl border border-slate-200 bg-[#FAFAFD] space-y-3">
                <div className="w-8 h-8 rounded-lg bg-violet-100 flex items-center justify-center text-violet-700">
                  <Award className="w-4 h-4" />
                </div>
                <h4 className="text-base font-bold font-heading text-slate-900">
                  Executive & Advisory Experience
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  First-hand operating experience navigating growth from single-digit teams to $10M+ scale, understanding executive trade-offs.
                </p>
                <div className="text-[11px] font-mono text-slate-500 pt-2 border-t border-slate-200">
                  5+ multi-stage company scale trajectories
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Contact Form Section */}
      <section className="py-16 lg:py-24 border-b border-slate-200/90 bg-[#FAFAFD]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
            {/* Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest text-violet-700 font-bold">
                Confidential Inquiry
              </span>
              <h2 className="text-3xl font-bold font-heading text-slate-900 tracking-tight">
                Direct consultation with a senior operating advisor.
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Whether you are planning an operational diagnostic, preparing for an acquisition integration, or restructuring delivery cadences, all discussions are held under strict executive discretion.
              </p>

              <div className="space-y-4 pt-4 border-t border-slate-200">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-violet-700 mt-1 shrink-0" />
                  <div>
                    <div className="text-xs font-mono uppercase font-bold text-slate-400">Direct Email</div>
                    <a
                      href="mailto:contact@lyranova.co"
                      className="text-sm font-semibold text-violet-800 hover:text-violet-950 transition-colors"
                    >
                      contact@lyranova.co
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-violet-700 mt-1 shrink-0" />
                  <div>
                    <div className="text-xs font-mono uppercase font-bold text-slate-400">Headquarters & Outreach</div>
                    <div className="text-xs text-slate-700 font-medium">
                      Canada · Global Outreach
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-violet-700 mt-1 shrink-0" />
                  <div>
                    <div className="text-xs font-mono uppercase font-bold text-slate-400">Confidentiality Protocol</div>
                    <div className="text-xs text-slate-700 font-medium">
                      Mutual non-disclosure agreements executed prior to operational artifact review.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-7 lg:p-9 shadow-sm">
                {submitted ? (
                  <div className="py-10 text-center space-y-4 animate-in fade-in">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold font-heading text-slate-900">
                      Inquiry Received
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                      Thank you, <strong className="text-slate-900">{formData.name}</strong>. Your message regarding <strong className="text-slate-900">{formData.company}</strong> has been routed directly to our senior operating advisors. We will reply within one business day.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-4 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <span className="text-xs font-mono font-bold text-slate-700 uppercase">
                        Executive Contact Form
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">
                        CONFIDENTIAL // RESPONSE IN &lt; 24H
                      </span>
                    </div>

                    {errorMessage && (
                      <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                        {errorMessage}
                      </div>
                    )}

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Alex Morgan"
                          className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-violet-500 bg-[#FAFAFD]"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1">
                          Corporate Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="alex@company.com"
                          className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-violet-500 bg-[#FAFAFD]"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1">
                          Company Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          placeholder="e.g. Apex Industrial Group"
                          className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-violet-500 bg-[#FAFAFD]"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1">
                          Revenue Band
                        </label>
                        <select
                          value={formData.revenueBand}
                          onChange={(e) => setFormData({ ...formData, revenueBand: e.target.value })}
                          className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-violet-500 bg-[#FAFAFD]"
                        >
                          <option>$10M-$25M ARR</option>
                          <option>$25M-$50M ARR</option>
                          <option>$50M-$100M ARR</option>
                          <option>$100M-$150M+ ARR</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Operational Priority or Strategic Context
                      </label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Briefly describe your operating model, coordination challenge, or transformation goal..."
                        className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-violet-500 bg-[#FAFAFD]"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-violet-700 to-indigo-700 hover:from-violet-800 hover:to-indigo-800 rounded-xl transition-all cursor-pointer shadow-md disabled:cursor-wait disabled:opacity-60"
                      >
                        <span>{isSubmitting ? 'Sending Inquiry…' : 'Submit Confidential Inquiry'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-violet-200" />
                      </button>
                    </div>

                    <div className="text-[11px] text-slate-400 font-mono text-center pt-1">
                      Direct transmission to Lyra Nova managing partners. Never shared.
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
