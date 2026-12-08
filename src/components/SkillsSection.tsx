import Reveal from './Reveal';
import { Palette, Shapes, Layers, Monitor } from 'lucide-react';

const groups = [
  { title: 'Design Software', icon: Palette, skills: ['Adobe Photoshop', 'Adobe Illustrator', 'Figma'] },
  { title: 'Brand & Identity', icon: Shapes, skills: ['Graphic Design', 'Brand Identity Design', 'Logo Design'] },
  { title: 'Visual Design', icon: Layers, skills: ['Social Media Design', 'Illustration', 'Photo Manipulation'] },
  { title: 'Digital & Editorial', icon: Monitor, skills: ['UI/UX Design', 'Print Design', 'Editorial Design'] },
];

const SkillsSection = () => (
  <section id="skills" className="section skills-section">
    <div className="section-shell">
      <Reveal className="section-kicker-row">
        <span className="eyebrow">02 / WHAT I WORK WITH</span>
        <span className="section-index">SKILLS — 02</span>
      </Reveal>
      <Reveal>
        <h2 className="section-title">Skills &amp; <em>expertise.</em></h2>
        <p className="section-lead">A mix of creative thinking, design tools and visual disciplines.</p>
      </Reveal>
      <div className="skill-grid">
        {groups.map((group, index) => {
          const Icon = group.icon;
          return (
            <Reveal key={group.title} delay={index * 70} className="skill-group">
              <div className="skill-group-heading"><Icon size={19} strokeWidth={1.7} /><h3>{group.title}</h3></div>
              <div className="skill-tags">{group.skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}</div>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

export default SkillsSection;
