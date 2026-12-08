import { useEffect, useState } from 'react';

const Preloader = () => {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const timeout = window.setTimeout(() => setVisible(false), 780);
    return () => window.clearTimeout(timeout);
  }, []);
  if (!visible) return null;
  return (
    <div className="preloader" aria-label="Loading portfolio" role="status">
      <div className="preloader-name preloader-wordmark">Pralayankar Swain</div>
      <div className="preloader-caption">GRAPHIC DESIGNER / PORTFOLIO 2026</div>
      <div className="preloader-line"><span /></div>
    </div>
  );
};

export default Preloader;
