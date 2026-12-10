import { CheckCircle2 } from 'lucide-react';
import { CURRICULUM_PARTS } from '../data/workshopData';

export default function CurriculumSection() {
  return (
    <section id="curriculum" className="section theme-light">
      <div className="container">
        <div className="kicker">
          <span className="kicker-line" />
          AI SIDE INCOME MASTERCLASS · 90 MINUTES
        </div>

        <h2 className="section-title">Workshop Syllabus &amp; Live Schedule</h2>

        <p className="section-lead">
          Structured as a practical 90-minute working session—not a motivational presentation.
          Part 3 walks through building and packaging a real client-ready deliverable live.
        </p>

        <div className="syllabus-table">
          {CURRICULUM_PARTS.map((item) => (
            <div
              key={item.part}
              className={`syllabus-row ${item.highlight ? 'core-demo' : ''}`}
            >
              <div className="syllabus-meta">
                <span className="syllabus-part">
                  {item.part} {item.highlight ? '· LIVE DEMO' : ''}
                </span>
                <span className="syllabus-duration">{item.duration}</span>
              </div>

              <div className="syllabus-content">
                <h3>{item.title}</h3>
                <ul className="syllabus-bullets">
                  {item.points.map((pt) => (
                    <li key={pt}>
                      <CheckCircle2 size={15} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
