import { Aperture, Shapes, Lightbulb, PenTool, ArrowUpRight } from 'lucide-react';
import AnimatedStat from './AnimatedStat';
import Reveal from './Reveal';

const profileImage = 'https://i.postimg.cc/CLgJVr1z/Chat-GPT-Image-Jul-12-2025-04-52-23-PM.png';

const features = [
  { icon: Aperture, title: 'Brand Identity', text: 'Building distinctive visual identities with a clear point of view.' },
  { icon: Shapes, title: 'Visual Design', text: 'Creating expressive compositions that communicate with purpose.' },
  { icon: Lightbulb, title: 'Creative Thinking', text: 'Exploring ideas, concepts and fresh ways to solve visual problems.' },
  { icon: PenTool, title: 'Design Craft', text: 'Paying attention to typography, structure, colour and detail.' },
];

const AboutSection = () => (
  <section id="about" className="section about-section">
    <div className="section-shell">
      <Reveal className="section-kicker-row">
        <span className="eyebrow">01 / A LITTLE INTRODUCTION</span>
        <span className="section-index">ABOUT — 01</span>
      </Reveal>
      <div className="about-main">
        <Reveal className="about-photo-wrap">
          <div className="about-photo-backdrop" />
          <img src={profileImage} alt="Pralayankar Swain" className="about-photo" loading="lazy" onError={(event) => { event.currentTarget.style.opacity = '0'; }} />
          <div className="about-photo-fallback">PORTRAIT<span>IMAGE TO BE ADDED</span></div>
          <span className="photo-stamp">PRALAYANKAR<br />SWAIN</span>
        </Reveal>
        <div className="about-copy">
          <Reveal>
            <p className="eyebrow">THE PERSON BEHIND THE WORK</p>
            <h2 className="section-title about-title">A little <em>about me.</em></h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="body-large">I’m Pralayankar Swain, a graphic designer passionate about creating meaningful visual experiences.</p>
            <p className="body-copy">I focus on building distinctive brand identities and expressive designs that transform ideas into impactful visual stories. My work brings together curiosity, clear communication and a thoughtful approach to visual craft.</p>
            <details className="read-more-block">
              <summary>Read More <ArrowUpRight size={15} /></summary>
              <p>Every creative journey begins with curiosity. Mine continues through exploring visual styles, experimenting with typography and composition, learning new tools, and finding thoughtful ways to turn ideas into clear visual communication.</p>
            </details>
          </Reveal>
        </div>
      </div>

      <div className="feature-grid">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <Reveal key={feature.title} delay={index * 70} className="feature-card">
              <div className="feature-icon"><Icon size={21} strokeWidth={1.6} /></div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
              <span className="feature-number">0{index + 1}</span>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="about-quote">
        <span className="quote-mark">“</span>
        <p>Good design is not just about looking beautiful; it’s about communicating ideas clearly, creating meaningful experiences and making every visual element purposeful.</p>
        <span className="quote-credit">MY DESIGN PHILOSOPHY</span>
      </Reveal>

      <div className="stat-row">
        <AnimatedStat value={6} label="Design categories" />
        <AnimatedStat value={3} label="Core design tools" />
        <AnimatedStat value="∞" label="Curiosity to create" />
      </div>
    </div>
  </section>
);

export default AboutSection;
