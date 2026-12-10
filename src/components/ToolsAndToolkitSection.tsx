'use client';

import {
  Award,
  Bot,
  Briefcase,
  CheckCircle2,
  FileBarChart2,
  FileText,
  Layers,
  PenTool,
  Presentation,
  Target,
  type LucideIcon,
} from 'lucide-react';
import { TOOLS_COVERED, WORKSHOP_TOOLKIT } from '../data/workshopData';

const TOOL_ICONS: Record<string, LucideIcon> = {
  automation: Bot,
  leads: Target,
  content: PenTool,
  decks: Presentation,
  reports: FileBarChart2,
  monetize: Briefcase,
};

const TOOLKIT_ICONS: LucideIcon[] = [Layers, FileText, CheckCircle2, Award];

interface ToolsAndToolkitSectionProps {
  onReserveClick?: (source: string) => void;
}

export default function ToolsAndToolkitSection(_props: ToolsAndToolkitSectionProps) {
  return (
    <>
      <section id="tools" className="section theme-light">
        <div className="container">
          <div className="research-centered-head">
            <h2 className="for-you-title">IS THIS AI FREELANCING WORKSHOP FOR YOU?</h2>
            <p className="for-you-sub">
              Learn how to use{' '}
              <span className="for-you-highlight">Claude, Make, Gamma &amp; Canva AI</span>{' '}
              to deliver client services and build a side income—even from scratch.
            </p>
          </div>

          <div className="for-you-grid">
            {TOOLS_COVERED.map((item) => {
              const Icon = TOOL_ICONS[item.id] || Bot;
              return (
                <div key={item.id} className="for-you-card">
                  <div className="for-you-icon-box">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section theme-dark">
        <div className="container">
          <div className="kicker">
            <span className="kicker-line" />
            INCLUDED WITH YOUR ₹9 SEAT
          </div>
          <h2 className="section-title">Workshop Toolkit &amp; Takeaways</h2>

          <div className="pillars-grid">
            {WORKSHOP_TOOLKIT.map((item, idx) => {
              const Icon = TOOLKIT_ICONS[idx] || CheckCircle2;
              return (
                <div key={item.title} className="pillar-card">
                  <div className="pillar-icon">
                    <Icon size={18} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
