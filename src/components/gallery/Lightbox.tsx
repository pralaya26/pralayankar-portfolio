import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { Artwork, PortfolioCategory } from '@/data/portfolio';
import { Link } from 'react-router-dom';

type Props = {
  category: PortfolioCategory;
  artworkIndex: number;
  onClose: () => void;
  onChange: (index: number) => void;
};

const Lightbox = ({ category, artworkIndex, onClose, onChange }: Props) => {
  const artwork = category.artworks[artworkIndex];
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLElement | null>(document.activeElement as HTMLElement);

  useEffect(() => {
    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onChange((artworkIndex + 1) % category.artworks.length);
      if (event.key === 'ArrowLeft') onChange((artworkIndex - 1 + category.artworks.length) % category.artworks.length);
      if (event.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]');
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      trigger?.focus();
    };
  }, [artworkIndex, category.artworks.length, onChange, onClose]);

  if (!artwork) return null;

  return (
    <div className="lightbox-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="lightbox-dialog" ref={dialogRef} role="dialog" aria-modal="true" aria-label={`${artwork.title} full-size preview`}>
        <div className="lightbox-topbar">
          <div><span className="lightbox-category">{category.title}</span><span className="lightbox-counter">{String(artworkIndex + 1).padStart(2, '0')} / {String(category.artworks.length).padStart(2, '0')}</span></div>
          <button ref={closeRef} className="lightbox-close" onClick={onClose} aria-label="Close preview"><X size={21} /></button>
        </div>
        <div className="lightbox-stage">
          <button className="lightbox-nav lightbox-prev" onClick={() => onChange((artworkIndex - 1 + category.artworks.length) % category.artworks.length)} aria-label="Previous design"><ArrowLeft size={21} /></button>
          <div className="lightbox-art-frame">
            <img src={artwork.image} alt={artwork.title} className={artwork.imageFit === 'contain' ? 'lightbox-image contain' : 'lightbox-image'} />
          </div>
          <button className="lightbox-nav lightbox-next" onClick={() => onChange((artworkIndex + 1) % category.artworks.length)} aria-label="Next design"><ArrowRight size={21} /></button>
        </div>
        <div className="lightbox-caption">
          <div><p className="eyebrow">{artwork.subcategory}{artwork.placeholder ? " · SAMPLE VISUAL" : ""}</p><h2>{artwork.title}</h2><p>{artwork.description}</p></div>
          {artwork.caseStudySlug && <Link to={`/case-study/${artwork.caseStudySlug}`} className="text-link">View case study layout <ArrowRight size={16} /></Link>}
        </div>
      </div>
    </div>
  );
};

export default Lightbox;
