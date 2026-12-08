
import { ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';

const experience = [
  {
    period: 'JUL 2025 — PRESENT',
    role: 'Graphic Designer',
    organisation: 'Acharya Institutes',
    logo: '/assets/image/acharya-logo.png',
    detail:
      'Design and visual communication work in an academic environment. Creating visual assets and maintaining consistent communication across institutional requirements.',
  },
  {
    period: 'PREVIOUS EXPERIENCE',
    role: 'Graphic Designer',
    organisation: 'Goodscore',
    logo: '/assets/image/goodscore-logo.png',
    detail:
      'Professional graphic design experience focused on creating visual content and communicating ideas through design.',
  },
];

const ExperienceSection = () => (
  <section id="experience" className="section experience-section">
    <div className="section-shell">
      
      <div className="section-heading-split">
        <Reveal>
          <h2 className="section-title">
            My professional <em>journey.</em>
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <p className="section-lead">
            The places, people and projects that continue to shape my approach
            to design.
          </p>
        </Reveal>
      </div>

      <div className="timeline">
        {experience.map((item, index) => (
          <Reveal
            key={item.organisation}
            delay={index * 100}
            className="timeline-item"
          >
            <div className="timeline-marker">
              <span />
            </div>

            <div className="timeline-period">{item.period}</div>

            <div className="timeline-content">
              <div className="timeline-company-row">
                <img
                  src={item.logo}
                  alt={`${item.organisation} logo`}
                  className="timeline-company-logo"
                  loading="lazy"
                />

                <div>
                  <h3>{item.role}</h3>
                  <p className="timeline-company">{item.organisation}</p>
                </div>
              </div>

              <p className="timeline-description">{item.detail}</p>

              <span className="timeline-arrow">
                <ArrowUpRight size={17} />
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default ExperienceSection;
