import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Navigation from '@/components/Navigation';
import ScrollProgress from '@/components/ScrollProgress';
import CustomCursor from '@/components/CustomCursor';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import { caseStudies } from '@/data/portfolio';

const CaseStudyPage = () => {
  const { slug } = useParams();
  const entries = Object.entries(caseStudies);
  const activeIndex = entries.findIndex(([key]) => key === slug);
  const study = activeIndex >= 0 ? entries[activeIndex][1] : null;
  const previousStudy = activeIndex > 0 ? entries[activeIndex - 1] : null;
  const nextStudy = activeIndex >= 0 && activeIndex < entries.length - 1 ? entries[activeIndex + 1] : null;

  useEffect(() => {
    const previousTitle = document.title;
    const robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const previousRobots = robots?.content;
    document.title = study ? `${study.title} — Pralayankar Swain` : 'Page Not Found — Pralayankar Swain';
    if (robots) robots.content = 'noindex,follow';
    return () => {
      document.title = previousTitle;
      if (robots && previousRobots) robots.content = previousRobots;
    };
  }, [study]);

  if (!study) return <div className="not-found-shell"><Navigation /><div className="not-found-content"><p className="eyebrow">404 / CASE STUDY NOT FOUND</p><h1>This case study isn’t available.</h1><Link className="button button-primary" to="/#projects">Back to Projects</Link></div><Footer /></div>;

  return (
    <div className="inner-page">
      <ScrollProgress />
      <CustomCursor />
      <Navigation />
      <main className="case-study-main">
        <div className="section-shell">
          <Reveal className="category-page-breadcrumb"><Link to="/projects/branding-logo-design"><ArrowLeft size={15} /> Back to Branding Gallery</Link><span>CASE STUDY / CONCEPT PREVIEW</span></Reveal>
          <Reveal className="case-study-heading"><p className="eyebrow">{study.category}</p><h1 className="section-title">{study.title}<em>.</em></h1><p className="section-lead">A case-study layout preview for selected projects that need a deeper story.</p><p className="case-study-notice">{study.notice}</p></Reveal>
          <Reveal className="case-study-hero-image"><img src={study.image} alt="Temporary AI-generated brand identity presentation" /></Reveal>
          <div className="case-study-grid">
            <Reveal><span className="eyebrow">01 / THE BRIEF</span><h2>Project overview</h2><p>{study.brief}</p></Reveal>
            <Reveal delay={80}><span className="eyebrow">02 / MY ROLE</span><h2>Contribution</h2><p>{study.role}</p></Reveal>
            <Reveal delay={120}><span className="eyebrow">03 / THE PROCESS</span><h2>How it comes together</h2><ol>{study.process.map((step) => <li key={step}>{step}</li>)}</ol></Reveal>
            <Reveal delay={160}><span className="eyebrow">04 / FINAL APPLICATIONS</span><h2>Deliverables</h2><ul>{study.applications.map((item) => <li key={item}>{item}</li>)}</ul></Reveal>
          </div>
          <div className="case-study-bottom-nav">
            {previousStudy ? <Link to={`/case-study/${previousStudy[0]}`} className="text-link"><ArrowLeft size={16} /> Previous project</Link> : <span />}
            <Link to="/projects/branding-logo-design" className="text-link">Explore more designs <ArrowUpRight size={16} /></Link>
            {nextStudy ? <Link to={`/case-study/${nextStudy[0]}`} className="text-link">Next project <ArrowUpRight size={16} /></Link> : <span />}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CaseStudyPage;
