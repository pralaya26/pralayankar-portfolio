import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Navigation from '@/components/Navigation';
import ScrollProgress from '@/components/ScrollProgress';
import CustomCursor from '@/components/CustomCursor';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import Lightbox from '@/components/gallery/Lightbox';
import { portfolioCategories } from '@/data/portfolio';

const CategoryGalleryPage = () => {
  const { categorySlug } = useParams();
  const category = portfolioCategories.find((item) => item.slug === categorySlug);
  const [activeSubcategory, setActiveSubcategory] = useState('All');
  const [activeArtwork, setActiveArtwork] = useState<number | null>(null);

  useEffect(() => {
    const previousTitle = document.title;
    const robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const previousRobots = robots?.content;
    document.title = category ? `${category.title} — Pralayankar Swain` : 'Collection Not Found — Pralayankar Swain';
    if (robots) robots.content = !category || category.artworks.every((artwork) => artwork.placeholder) ? 'noindex,follow' : 'index,follow';
    return () => {
      document.title = previousTitle;
      if (robots && previousRobots) robots.content = previousRobots;
    };
  }, [category]);

  const filteredArtworks = useMemo(() => {
    if (!category) return [];
    return category.artworks.filter((artwork) => activeSubcategory === 'All' || artwork.subcategory === activeSubcategory);
  }, [activeSubcategory, category]);

  const openArtwork = (index: number) => setActiveArtwork(index);
  const closeArtwork = useCallback(() => setActiveArtwork(null), []);
  const changeArtwork = useCallback((index: number) => setActiveArtwork(index), []);

  if (!category) {
    return <div className="not-found-shell"><Navigation /><div className="not-found-content"><p className="eyebrow">404 / COLLECTION NOT FOUND</p><h1>That collection isn’t here.</h1><Link className="button button-primary" to="/#projects">Back to Projects</Link></div><Footer /></div>;
  }

  return (
    <div className="inner-page">
      <ScrollProgress />
      <CustomCursor />
      <Navigation />
      <main className="category-page-main">
        <div className="section-shell">
          <Reveal className="category-page-breadcrumb"><Link to="/#projects"><ArrowLeft size={15} /> Back to All Projects</Link><span>PORTFOLIO / {category.shortTitle.toUpperCase()}</span></Reveal>
          <Reveal className="category-page-heading">
            <p className="eyebrow">DESIGN COLLECTION / {String(portfolioCategories.indexOf(category) + 1).padStart(2, '0')}</p>
            <h1 className="section-title">{category.title}<em>.</em></h1>
            <p className="section-lead">{category.description}</p>
          </Reveal>

          <div className="category-filter-row" aria-label="Filter designs by type">
            {['All', ...category.subcategories].map((item) => (
              <button key={item} className={`filter-chip ${activeSubcategory === item ? 'is-active' : ''}`} onClick={() => setActiveSubcategory(item)}>{item}</button>
            ))}
          </div>

          <div className="artwork-grid">
            {filteredArtworks.map((artwork, index) => (
              <Reveal key={artwork.id} delay={index * 60} className="artwork-card-wrap">
                <button className="artwork-card" onClick={() => openArtwork(category.artworks.findIndex((item) => item.id === artwork.id))} aria-label={`Preview ${artwork.title}`} data-cursor-hover>
                  <span className="artwork-image-box">
                    <img src={artwork.image} alt="" loading="lazy" className={artwork.imageFit === 'contain' ? 'artwork-image image-contain' : 'artwork-image'} />
                    <span className="artwork-overlay"><span><small>{artwork.subcategory}</small><strong>{artwork.title}</strong></span><span className="artwork-open"><ArrowUpRight size={20} /></span></span>
                    {artwork.placeholder && <span className="sample-label">SAMPLE PREVIEW</span>}
                  </span>
                  <span className="artwork-meta"><span>{artwork.title}</span><small>{artwork.subcategory}</small></span>
                </button>
              </Reveal>
            ))}
          </div>
          {category.artworks.some((artwork) => artwork.placeholder) && <p className="projects-note">These are temporary AI and design-layout previews, not verified client work. Replace them with your approved original designs before publishing.</p>}
        </div>
      </main>
      <Footer />
      {activeArtwork !== null && <Lightbox category={category} artworkIndex={activeArtwork} onClose={closeArtwork} onChange={changeArtwork} />}
    </div>
  );
};

export default CategoryGalleryPage;
