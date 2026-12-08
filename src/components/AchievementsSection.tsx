import { Award, GraduationCap, Medal } from 'lucide-react';
import Reveal from './Reveal';

const education = [
  { qualification: 'Graphic Design', institution: 'MAAC Marathahalli, Bengaluru', period: '2024 — 2025', note: 'Course and awarding institution details to be verified.' },
  { qualification: 'Diploma in Mechanical Engineering', institution: 'Bhubaneswar Engineering College', period: '2017 — 2020', note: 'Qualification details to be verified.' },
  { qualification: 'Secondary Education', institution: 'Government High School, Kakatpur', period: '2013 — 2015', note: 'Board and passing details to be verified.' },
];

const AchievementsSection = () => (
  <section id="achievements" className="section achievements-section">
    <div className="section-shell">
      <Reveal className="section-kicker-row"><span className="eyebrow">05 / LEARNING & RECOGNITION</span><span className="section-index">CREDENTIALS — 05</span></Reveal>
      <Reveal><h2 className="section-title">Learning &amp; <em>milestones.</em></h2><p className="section-lead">A record of learning, growth and milestones. Verified details will be added before launch.</p></Reveal>
      <div className="achievement-layout">
        <div className="education-column">
          <div className="subsection-heading"><GraduationCap size={19} /><h3>Education</h3></div>
          <div className="education-timeline">
            {education.map((item, index) => (
              <Reveal key={item.qualification} delay={index * 70} className="education-item">
                <span className="education-dot" />
                <p className="education-period">{item.period}</p>
                <h4>{item.qualification}</h4>
                <p>{item.institution}</p>
                <small>{item.note}</small>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="recognition-column">
          <div className="subsection-heading"><Award size={19} /><h3>Recognition</h3></div>
          <Reveal className="recognition-card">
            <div className="recognition-icon"><Medal size={22} /></div>
            <div><h4>Certifications</h4><p>Verified certificates and training records will be added here.</p></div>
          </Reveal>
          <Reveal className="recognition-card" delay={80}>
            <div className="recognition-icon"><Award size={22} /></div>
            <div><h4>Awards &amp; Achievements</h4><p>Only confirmed awards, achievements and professional milestones will be displayed.</p></div>
          </Reveal>
          <div className="recognition-note">No unverified statistics or awards will be published.</div>
        </div>
      </div>
    </div>
  </section>
);

export default AchievementsSection;
