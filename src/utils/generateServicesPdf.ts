import { jsPDF } from 'jspdf';

export const generateServicesPdf = () => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;

  // 1. TOP HEADER BANNER (Deep Purple Gradient feel)
  doc.setFillColor(76, 29, 149); // #4C1D95
  doc.rect(0, 0, pageWidth, 38, 'F');

  // Accent stripe
  doc.setFillColor(124, 58, 237); // #7C3AED
  doc.rect(0, 38, pageWidth, 2.5, 'F');

  // Brand Name
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text('LYRA NOVA INNOVATION', margin, 16);

  // Subtitle / Positioning
  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(237, 233, 254);
  doc.text('EXECUTIVE ADVISORY · TARGET OPERATING MODELS · MID-MARKET $10M-$150M ARR', margin, 23);

  // Header Right Metadata
  doc.setFontSize(8);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(216, 180, 254);
  doc.text('HEADQUARTERS: MONTREAL, CANADA', pageWidth - margin, 16, { align: 'right' });
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(255, 255, 255);
  doc.text('EXECUTIVE SERVICES DOSSIER', pageWidth - margin, 23, { align: 'right' });

  let y = 47;

  // 2. EXECUTIVE CORE THESIS (Lilac Callout Box)
  doc.setFillColor(245, 243, 255); // #F5F3FF
  doc.setDrawColor(196, 181, 253); // #C4B5FD
  doc.setLineWidth(0.6);
  doc.roundedRect(margin, y, contentWidth, 24, 3, 3, 'FD');

  doc.setTextColor(109, 40, 217); // #6D28D9
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('EXECUTIVE THESIS & APPROACH', margin + 4, y + 6);

  doc.setTextColor(15, 23, 42); // #0F172A
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('"Strategy is only valuable when it moves. We build systems, not slides."', margin + 4, y + 13);

  doc.setTextColor(71, 85, 105);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text(
    'Lyra Nova strengthens operating models, PMO delivery rhythms, and responsible AI adoption for lasting execution.',
    margin + 4,
    y + 19
  );

  y += 31;

  // 3. SECTION: FOUR CORE EXECUTIVE SERVICES
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('CORE EXECUTIVE SERVICES & CAPABILITIES', margin, y);

  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.4);
  doc.line(margin, y + 2, pageWidth - margin, y + 2);

  y += 7;

  const cardWidth = (contentWidth - 6) / 2;
  const cardHeight = 52;

  const services = [
    {
      num: '01',
      title: 'Operating Model & Governance',
      desc: 'Clarify decision rights, accountability, governance, KPIs, and leadership visibility.',
      deliverables: ['Executive TOM Dossier', 'Decision Rights (RACI)', 'KPI Single Source of Truth'],
      timing: '2-3 Wks Diagnostic · 8-10 Wks OS Build',
      color: [124, 58, 237],
    },
    {
      num: '02',
      title: 'Transformation, PMO & Delivery',
      desc: 'Practical delivery rhythms, portfolio visibility, escalation paths, and disciplined execution.',
      deliverables: ['Weekly 45-Min PMO Cadence', '14-Day Rolling Sprints', 'Executive Blocker Triage'],
      timing: '6-10 Wks Setup · Ongoing Cadence',
      color: [109, 40, 217],
    },
    {
      num: '03',
      title: 'Responsible AI Enablement',
      desc: 'Identify valuable AI opportunities, redesign workflows, and introduce proportionate governance.',
      deliverables: ['Document Parsing & Ingestion', 'Human-in-the-Loop Audit Gates', 'ERP/CRM Sync'],
      timing: '4-8 Wks per core workflow',
      color: [91, 33, 182],
    },
    {
      num: '04',
      title: 'Fractional COO Leadership',
      desc: 'Embedded senior operating advisory alongside the CEO and board to steer delivery and governance.',
      deliverables: ['Executive Operating Leadership', 'Board Performance Dossiers', 'Complete Client Handover'],
      timing: 'Ongoing Scope-Based Retainer',
      color: [76, 29, 149],
    },
  ];

  // Render 2x2 grid of service cards
  services.forEach((s, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const cx = margin + col * (cardWidth + 6);
    const cy = y + row * (cardHeight + 5);

    // Card background
    doc.setFillColor(250, 250, 253);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.4);
    doc.roundedRect(cx, cy, cardWidth, cardHeight, 2.5, 2.5, 'FD');

    // Number tag badge
    doc.setFillColor(s.color[0], s.color[1], s.color[2]);
    doc.roundedRect(cx + 3, cy + 3.5, 8, 4.5, 1, 1, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.text(s.num, cx + 7, cy + 6.8, { align: 'center' });

    // Card Title
    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.text(s.title, cx + 13, cy + 7);

    // Summary description
    doc.setTextColor(71, 85, 105);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    const splitDesc = doc.splitTextToSize(s.desc, cardWidth - 6);
    doc.text(splitDesc, cx + 3, cy + 13);

    // Deliverable bullets
    let dy = cy + 23;
    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.text('KEY DELIVERABLES:', cx + 3, dy);
    dy += 3.5;

    s.deliverables.forEach((item) => {
      doc.setFillColor(124, 58, 237);
      doc.circle(cx + 4.5, dy - 0.7, 0.6, 'F');
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(51, 65, 85);
      doc.setFontSize(6.5);
      doc.text(item, cx + 7, dy);
      dy += 3.5;
    });

    // Timing footer inside card
    doc.setFillColor(243, 244, 246);
    doc.roundedRect(cx + 3, cy + cardHeight - 7, cardWidth - 6, 4.5, 1, 1, 'F');
    doc.setTextColor(100, 116, 139);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6);
    doc.text(`TIMING: ${s.timing}`, cx + 5, cy + cardHeight - 4);
  });

  y += cardHeight * 2 + 13;

  // 4. SECTION: WAYS TO WORK WITH US (COMMERCIAL TRACKS)
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('STRUCTURED COMMERCIAL ENGAGEMENT TRACKS', margin, y);

  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.4);
  doc.line(margin, y + 2, pageWidth - margin, y + 2);

  y += 7;

  const tierWidth = (contentWidth - 6) / 3;
  const tierHeight = 36;

  const tiers = [
    {
      label: 'SPRINT ENTRY POINT',
      name: 'Operational Diagnostic',
      cost: '2-3 WEEKS · FROM C$7,500',
      desc: 'Rapid diagnostic identifying core bottlenecks, decision gaps, and Target Operating Model roadmap.',
      highlight: false,
    },
    {
      label: 'SYSTEM DEPLOYMENT',
      name: 'Operating System Build',
      cost: '8-12 WEEKS · C$25k-$45k',
      desc: 'Full build implementing operating governance, connected workflows, PMO rhythms, and internal team handover.',
      highlight: true,
    },
    {
      label: 'EMBEDDED LEADERSHIP',
      name: 'Fractional COO Retainer',
      cost: 'ONGOING · SCOPE-BASED',
      desc: 'Embedded senior operating leadership alongside CEO and board to steer delivery cadences and unblock priorities.',
      highlight: false,
    },
  ];

  tiers.forEach((t, i) => {
    const tx = margin + i * (tierWidth + 3);

    if (t.highlight) {
      doc.setFillColor(245, 243, 255);
      doc.setDrawColor(167, 139, 250);
      doc.setLineWidth(0.6);
    } else {
      doc.setFillColor(250, 250, 253);
      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(0.4);
    }
    doc.roundedRect(tx, y, tierWidth, tierHeight, 2, 2, 'FD');

    // Tag
    doc.setTextColor(124, 58, 237);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6);
    doc.text(t.label, tx + 3.5, y + 5);

    // Name
    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text(t.name, tx + 3.5, y + 10);

    // Cost
    doc.setTextColor(76, 29, 149);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.text(t.cost, tx + 3.5, y + 15);

    // Desc
    doc.setTextColor(71, 85, 105);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    const splitTierDesc = doc.splitTextToSize(t.desc, tierWidth - 7);
    doc.text(splitTierDesc, tx + 3.5, y + 20);
  });

  y += tierHeight + 9;

  // 5. REPRESENTATIVE BENCHMARK METRIC STRIP
  doc.setFillColor(15, 23, 42); // #0F172A
  doc.roundedRect(margin, y, contentWidth, 15, 2.5, 2.5, 'F');

  doc.setTextColor(237, 233, 254);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('PROVEN BENCHMARK IMPACT:', margin + 4, y + 6);

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.text(
    'Fulfillment Turnaround: 35d -> 8d (-77%)   |   Financial Close: Day 24 -> Day 4   |   Leadership Reclaimed: +15-19 hrs/wk',
    margin + 4,
    y + 11
  );

  // 6. FOOTER BAR
  doc.setFillColor(241, 245, 249);
  doc.rect(0, pageHeight - 12, pageWidth, 12, 'F');

  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.text('© 2026 Lyra Nova Innovation · Confidential Executive Brief', margin, pageHeight - 5);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(109, 40, 217);
  doc.text('contact@lyranova.co  ·  https://lyranova.co  ·  Montreal, Canada', pageWidth - margin, pageHeight - 5, {
    align: 'right',
  });

  return doc;
};
