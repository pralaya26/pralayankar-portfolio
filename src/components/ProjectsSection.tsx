import { ArrowUpRight, Layers3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { portfolioCategories } from '@/data/portfolio';
import Reveal from './Reveal';

const ProjectsSection = () => (
  <section id="projects" className="section projects-section">
    <div className="section-shell">
      <Reveal className="section-kicker-row"><span className="eyebrow">04 / SELECTED CREATIVE WORK</span><span className="section-index">PORTFOLIO — 04</span></Reveal>
      <div className="section-heading-split project-heading">
        <Reveal><h2 className="section-title">A collection of <em>visual stories.</em></h2></Reveal>
        <Reveal delay={100}><p className="section-lead">Browse by design discipline and explore collections of visual work, from identity systems to editorial compositions.</p></Reveal>
      </div>
      <div className="featured-projects-block">
        <div className="subsection-heading featured-subheading"><span className="eyebrow">FEATURED FIRST</span><span className="featured-rule" /></div>
        <div className="featured-project-grid">
          {[
            { artwork: portfolioCategories[0].artworks[0], category: portfolioCategories[0] },
            { artwork: portfolioCategories[1].artworks[0], category: portfolioCategories[1] },
            { artwork: portfolioCategories[5].artworks[0], category: portfolioCategories[5] },
          ].map((item, index) => (
            <Reveal key={item.artwork.id} delay={index * 70} className="featured-project-card-wrap">
              <Link className="featured-project-card" to={`/projects/${item.category.slug}`} data-cursor-hover>
                <span className="featured-project-image"><img src={item.artwork.image} alt="" loading="lazy" /><span className="featured-image-overlay"><ArrowUpRight size={21} /></span></span>
                <span className="featured-project-meta"><span><small>{item.artwork.subcategory}{item.artwork.placeholder ? ' · SAMPLE' : ''}</small><strong>{item.artwork.title}</strong></span><ArrowUpRight size={18} /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
      <div className="project-category-grid">
        {portfolioCategories.map((category, index) => (
          <Reveal key={category.slug} delay={index * 60} className="category-card-wrap">
            <Link to={`/projects/${category.slug}`} className="category-card" data-cursor-hover aria-label={`Explore ${category.title}`}>
              <div className="category-image-wrap">
                <img src={category.cover} alt={`${category.title} preview`} loading="lazy" className={`category-image ${category.coverFit === 'contain' ? 'image-contain' : ''}`} />
                <div className="category-overlay"><span className="category-overlay-label">EXPLORE COLLECTION</span><span className="category-arrow"><ArrowUpRight size={20} /></span></div>
                <span className="category-count"><Layers3 size={13} /> {category.artworks.length} previews</span>
                {category.artworks.some((artwork) => artwork.placeholder) && <span className="sample-label">SAMPLE VISUALS</span>}
              </div>
              <div className="category-card-content">
                <div><p className="category-index">0{index + 1} / CATEGORY</p><h3>{category.title}</h3><p>{category.description}</p></div>
                <ArrowUpRight className="category-content-arrow" size={20} />
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
      {portfolioCategories.some((category) => category.artworks.some((artwork) => artwork.placeholder)) && <p className="projects-note">Sample visuals are temporary placeholders. Your original designs and project details will replace them when ready.</p>}
    </div>
  </section>
);

export default ProjectsSection;
