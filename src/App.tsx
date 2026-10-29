import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PositioningBridge } from './components/PositioningBridge';
import { ExecutivePillars } from './components/ExecutivePillars';
import { ExecutiveExperience } from './components/ExecutiveExperience';
import { CLevelExecutiveGraphs } from './components/CLevelExecutiveGraphs';
import { InteractiveFrictionCalculator } from './components/InteractiveFrictionCalculator';
import { BlueprintsHub } from './components/BlueprintsHub';
import { CommercialLadder } from './components/CommercialLadder';
import { EvidenceAndSocialProof } from './components/EvidenceAndSocialProof';
import { ExecutiveCtaBanner } from './components/ExecutiveCtaBanner';
import { ExecutiveDiagnosticModal } from './components/ExecutiveDiagnosticModal';
import { TargetOperatingFrameworkModal } from './components/TargetOperatingFrameworkModal';
import { Footer } from './components/Footer';

export default function App() {
  const [diagnosticOpen, setDiagnosticOpen] = useState(false);
  const [diagnosticTopic, setDiagnosticTopic] = useState<string | undefined>();
  const [frameworkOpen, setFrameworkOpen] = useState(false);

  const handleOpenDiagnostic = (topic?: string) => {
    setDiagnosticTopic(topic);
    setDiagnosticOpen(true);
  };

  const handleCloseDiagnostic = () => {
    setDiagnosticOpen(false);
    setDiagnosticTopic(undefined);
  };

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFD] text-slate-900 flex flex-col font-sans selection:bg-purple-500/20 selection:text-purple-900">
      {/* 3-Zone Top Navigation Contract with Original Logo */}
      <Header
        onRequestDiagnostic={() => handleOpenDiagnostic()}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        {/* Hero Section with High-Res Image & Interactive Operating Simulator */}
        <Hero
          onRequestDiagnostic={() => handleOpenDiagnostic()}
          onOpenFramework={() => setFrameworkOpen(true)}
          onNavigate={handleNavigate}
        />

        {/* The 3 Core Pillars with Visual Images (Leadership, Delivery, AI Ops) & Direct Delivery Specimen Links */}
        <ExecutivePillars
          onRequestDiagnostic={() => handleOpenDiagnostic('Executive Architecture Consultation')}
          onOpenFramework={() => setFrameworkOpen(true)}
        />

        {/* Positioning Analysis: High-End Advisory vs. System Builder */}
        <PositioningBridge
          onRequestDiagnostic={() => handleOpenDiagnostic('Positioning & Operating Gap Assessment')}
        />

        {/* C-Level Visual Graphs (EBITDA Trajectory, Cycle Times, Capacity Reallocation) */}
        <CLevelExecutiveGraphs
          onRequestDiagnostic={(context) => handleOpenDiagnostic(context)}
        />

        {/* Executive Experience & Track Record with Partner Visual */}
        <ExecutiveExperience
          onRequestDiagnostic={() => handleOpenDiagnostic('Executive Partner Advisory')}
        />

        {/* Interactive Executive Operational Friction Cost Calculator */}
        <InteractiveFrictionCalculator
          onRequestDiagnostic={(context) => handleOpenDiagnostic(context)}
        />

        {/* Hub & Spoke Dedicated System Blueprints (Scale-up PMO, Post-M&A, AI Middle-Office) */}
        <BlueprintsHub
          onRequestDiagnostic={(blueprint) => handleOpenDiagnostic(blueprint)}
        />

        {/* Quantified Proof, Case Studies & Data Density */}
        <EvidenceAndSocialProof
          onRequestDiagnostic={(study) => handleOpenDiagnostic(study)}
        />

        {/* Fixed-Scope Commercial Ladder (Clarity Sprint, OS Build, Retainer) */}
        <CommercialLadder
          onRequestDiagnostic={(tier) => handleOpenDiagnostic(tier)}
          onOpenFramework={() => setFrameworkOpen(true)}
        />

        {/* High-Impact Executive Conversion CTA Banner */}
        <ExecutiveCtaBanner
          onRequestDiagnostic={() => handleOpenDiagnostic('Executive Briefing Consultation')}
          onOpenFramework={() => setFrameworkOpen(true)}
        />
      </main>

      {/* Quiet Corporate Footer with Original Logo */}
      <Footer
        onNavigate={handleNavigate}
        onRequestDiagnostic={() => handleOpenDiagnostic()}
        onOpenFramework={() => setFrameworkOpen(true)}
      />

      {/* Interactive Executive Qualification Matrix & Diagnostic Modal */}
      <ExecutiveDiagnosticModal
        isOpen={diagnosticOpen}
        onClose={handleCloseDiagnostic}
        initialTopic={diagnosticTopic}
      />

      {/* Proprietary Target Operating Framework Preview & Download Modal */}
      <TargetOperatingFrameworkModal
        isOpen={frameworkOpen}
        onClose={() => setFrameworkOpen(false)}
        onRequestDiagnostic={() => handleOpenDiagnostic('Target Operating Framework Implementation')}
      />
    </div>
  );
}
