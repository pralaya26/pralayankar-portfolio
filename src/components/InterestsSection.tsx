import { BookOpen, Camera, Eye, Compass, Type, Sparkles } from 'lucide-react';
import Reveal from './Reveal';

const interests = [
  { icon: Type, title: 'Typography', text: 'Exploring type, hierarchy and the character of letters.' },
  { icon: Eye, title: 'Visual Culture', text: 'Noticing the details, patterns and stories around us.' },
  { icon: BookOpen, title: 'Editorial Design', text: 'Finding rhythm and clarity through layouts and storytelling.' },
  { icon: Camera, title: 'Photography', text: 'Studying light, composition and visual perspective.' },
  { icon: Compass, title: 'Creative Exploration', text: 'Discovering new references, methods and approaches.' },
  { icon: Sparkles, title: 'Continuous Learning', text: 'Staying curious and evolving with every creative challenge.' },
];

const InterestsSection = () => (
  <section id="interests" className="section interests-section">
    <div className="section-shell">
      <Reveal className="section-kicker-row"><span className="eyebrow">06 / BEYOND THE CANVAS</span><span className="section-index">INTERESTS — 06</span></Reveal>
      <Reveal><h2 className="section-title">Curiosity keeps me <em>creating.</em></h2><p className="section-lead">The ideas, references and interests that keep my creative practice moving.</p></Reveal>
      <div className="interest-grid">
        {interests.map((item, index) => {
          const Icon = item.icon;
          return <Reveal key={item.title} delay={index * 55} className="interest-card"><div className="interest-icon"><Icon size={21} strokeWidth={1.7} /></div><h3>{item.title}</h3><p>{item.text}</p><span className="interest-index">0{index + 1}</span></Reveal>;
        })}
      </div>
    </div>
  </section>
);

export default InterestsSection;
