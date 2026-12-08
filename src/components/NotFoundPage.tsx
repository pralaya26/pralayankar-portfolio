import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navigation from './Navigation';
import Footer from './Footer';

const NotFoundPage = () => {
  useEffect(() => {
    const previousTitle = document.title;
    const robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const previousRobots = robots?.content;
    document.title = 'Page Not Found — Pralayankar Swain';
    if (robots) robots.content = 'noindex,follow';
    return () => {
      document.title = previousTitle;
      if (robots && previousRobots) robots.content = previousRobots;
    };
  }, []);

  return <div className="not-found-shell">
    <Navigation />
    <main className="not-found-content"><p className="eyebrow">404 / PAGE NOT FOUND</p><h1>Not all paths lead somewhere.</h1><p>The page you’re looking for may have moved or no longer exists.</p><Link to="/" className="button button-primary">Back to Home</Link></main>
    <Footer />
  </div>;
};

export default NotFoundPage;
