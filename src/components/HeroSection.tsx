
import { useEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { BriefcaseBusiness, ExternalLink, ChevronDown } from 'lucide-react';
import Reveal from './Reveal';

const profileImage = '/assets/profile/profileupdatecopy.png';

const HeroSection = () => {
  const [resumeNotice, setResumeNotice] = useState(false);
  const [resumeAvailable, setResumeAvailable] = useState(false);
  const resumeUrl = '/assets/resume/pralayankar-swain-cv.pdf';
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    fetch(resumeUrl, { method: 'HEAD' })
      .then((response) => setResumeAvailable(response.ok))
      .catch(() => setResumeAvailable(false));
  }, []);

  useEffect(() => {
    const coarsePointer = window.matchMedia('(pointer: coarse)');
    if (!coarsePointer.matches) return;

    const updateTouchParallax = () => {
      const section = heroRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const offset = Math.max(
        -12,
        Math.min(18, (window.innerHeight - rect.top) * 0.018)
      );

      section.style.setProperty('--pointer-y', `${offset}px`);
    };

    updateTouchParallax();
    window.addEventListener('scroll', updateTouchParallax, { passive: true });

    return () => window.removeEventListener('scroll', updateTouchParallax);
  }, []);

  const moveDepth = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === 'touch') return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    event.currentTarget.style.setProperty('--pointer-x', `${x * 34}px`);
    event.currentTarget.style.setProperty('--pointer-y', `${y * 22}px`);
  };

  const resetDepth = () => {
    heroRef.current?.style.setProperty('--pointer-x', '0px');
    heroRef.current?.style.setProperty('--pointer-y', '0px');
  };

  const moveMagnet = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === 'touch') return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    event.currentTarget.style.setProperty('--mag-x', `${x * 0.09}px`);
    event.currentTarget.style.setProperty('--mag-y', `${y * 0.10}px`);
  };

  const resetMagnet = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty('--mag-x', '0px');
    event.currentTarget.style.setProperty('--mag-y', '0px');
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="hero-section"
      onPointerMove={moveDepth}
      onPointerLeave={resetDepth}
      aria-labelledby="hero-title"
    >
      <div className="hero-ambient hero-ambient-one" />
      <div className="hero-ambient hero-ambient-two" />
      <div className="hero-grid" />

      <div className="hero-oversized" aria-hidden="true">
        PORTFOLIO
      </div>

      <div className="hero-inner">
  <div className="hero-copy">

    <Reveal delay={100}>
  <p className="hero-intro-heading">
    <span className="hero-hi">Hi</span>{" "}
    <span className="hero-intro-light">I'm</span>
  </p>
</Reveal>

    <Reveal delay={140}>
      <h1 id="hero-title" className="hero-name-heading">
        <span className="hero-first-name">Pralayankar</span>
        <span className="hero-last-name">Swain</span>
      </h1>
    </Reveal>

    <Reveal delay={180}>
      <h2 className="hero-role-heading">
        GRAPHIC
        <br />
        DESIGNER
      </h2>
    </Reveal>

    <Reveal delay={220}>
      <p className="hero-specialty">
        BRAND IDENTITY & VISUAL COMMUNICATION
      </p>
    </Reveal>

          <Reveal delay={340}>
            <p className="hero-intro">
              I’m Pralayankar Swain, a graphic designer passionate about
              creating meaningful visual experiences. I focus on building
              distinctive brand identities and expressive designs that
              transform ideas into impactful visual stories.
            </p>
          </Reveal>

          <Reveal delay={420}>
            <div className="hero-actions">
              <button
                className="button button-primary magnetic"
                type="button"
                onClick={() => {
                  if (resumeAvailable) {
                    window.open(resumeUrl, '_blank', 'noopener,noreferrer');
                    setResumeNotice(false);
                  } else {
                    setResumeNotice((value) => !value);
                  }
                }}
                data-cursor-hover
                onPointerMove={moveMagnet}
                onPointerLeave={resetMagnet}
              >
                <ExternalLink size={17} strokeWidth={2.2} />
                <span>View Resume</span>
              </button>

              <a
                className="button button-secondary magnetic"
                href="#projects"
                onPointerMove={moveMagnet}
                onPointerLeave={resetMagnet}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({
                    behavior: 'smooth',
                  });
                }}
                data-cursor-hover
              >
                <BriefcaseBusiness size={17} strokeWidth={2.1} />
                <span>View Projects</span>
              </a>
            </div>

            {resumeNotice && (
              <p className="resume-pending-note" role="status">
                The CV PDF will open here once your final resume is added to
                the assets folder.
              </p>
            )}
          </Reveal>
        </div>

        <div className="hero-portrait-wrap">
          <div className="portrait-orbit portrait-orbit-one" />
          <div className="portrait-orbit portrait-orbit-two" />

          <img
            src={profileImage}
            alt="Portrait of Pralayankar Swain"
            className="hero-portrait"
            loading="eager"
            fetchPriority="high"
            onError={(event) => {
              event.currentTarget.style.opacity = '0';
            }}
          />
        </div>
      </div>

      <a
        className="hero-scroll"
        href="#about"
        aria-label="Scroll to About section"
      >
        <span>SCROLL TO EXPLORE</span>
        <ChevronDown size={16} />
      </a>
    </section>
  );
};

export default HeroSection;
