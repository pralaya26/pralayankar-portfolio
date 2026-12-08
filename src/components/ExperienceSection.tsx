import { ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';

const experience = [
  { period: 'JUL 2025 — PRESENT', role: 'Graphic Designer Faculty', organisation: 'Acharya Institutes', detail: 'Design and visual communication work in an academic environment. Responsibilities and selected work samples will be expanded in the final content pass.' },
  { period: 'PREVIOUS EXPERIENCE', role: 'Graphic Design', organisation: 'Goodscore', detail: 'Professional design experience. Exact dates, role details and key contributions will be confirmed before publication.' },
];

const ExperienceSection = () => (
  <section id="experience" className="section experience-section">
    <div className="section-shell">
      <Reveal className="section-kicker-row"><span className="eyebrow">03 / WHERE I’VE GROWN</span><span className="section-index">EXPERIENCE — 03</span></Reveal>
      <div className="section-heading-split">
        <Reveal><h2 className="section-title">My professional <em>journey.</em></h2></Reveal>
        <Reveal delay={100}><p className="section-lead">The places, people and projects that continue to shape my approach to design.</p></Reveal>
      </div>
      <div className="timeline">
        {experience.map((item, index) => (
          <Reveal key={item.organisation} delay={index * 100} className="timeline-item">
            <div className="timeline-marker"><span /></div>
            <div className="timeline-period">{item.period}</div>
            <div className="timeline-content">
              <div className="timeline-company-row">
                <span className="timeline-company-logo" aria-label={`${item.organisation} logo to be added`}>LOGO</span>
                <div><h3>{item.role}</h3><p className="timeline-company">{item.organisation}</p></div>
              </div>
              <p className="timeline-description">{item.detail}</p>
              <p className="timeline-achievements"><strong>KEY CONTRIBUTIONS</strong> — Selected responsibilities and verified achievements will be added here.</p>
              <span className="timeline-arrow"><ArrowUpRight size={17} /></span>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="content-note">Experience details are editable and will be verified before the final website launch.</p>
    </div>
  </section>
);

export default ExperienceSection;
