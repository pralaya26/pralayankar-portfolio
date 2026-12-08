import { Instagram, Linkedin, ArrowUp } from 'lucide-react';

const BehanceMark = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 6.1h7.2c3.2 0 4.9 1.4 4.9 3.8 0 1.4-.7 2.4-1.8 3 1.7.5 2.6 1.8 2.6 3.5 0 2.8-2 4.4-5.4 4.4H3V6.1Zm3 2.5v3.4h3.7c1.5 0 2.3-.6 2.3-1.7s-.8-1.7-2.3-1.7H6Zm0 5.7v4h4.1c1.7 0 2.7-.7 2.7-2s-1-2-2.7-2H6ZM17 8h4.5v1.8H17V8Zm2.3 3.1c3 0 4.6 2 4.5 5H17c.1 1.5.9 2.3 2.2 2.3.9 0 1.6-.4 1.8-1.1h2.5c-.5 2-2.1 3.2-4.4 3.2-3 0-4.7-1.9-4.7-4.7 0-2.8 1.8-4.7 4.9-4.7Zm1.9 3.4c-.2-1.1-.8-1.7-1.9-1.7-1.1 0-1.8.6-2.1 1.7h4Z"/></svg>;

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="section-shell">
        <div className="footer-main">
          <div><a className="footer-wordmark" href="/#home">Pralayankar Swain<span>.</span></a><p>Brand Identity &amp; Visual Communication</p></div>
          <div className="footer-socials" aria-label="Social links">
            <a
  href="https://www.behance.net/pralayaswain"
  aria-label="Behance"
  title="Behance"
  target="_blank"
  rel="noreferrer"
>
  <BehanceMark />
</a>

<a
  href="https://www.instagram.com/human404.ai/"
  aria-label="Instagram"
  title="Instagram"
  target="_blank"
  rel="noreferrer"
>
  <Instagram size={19} />
</a>

<a
  href="https://www.linkedin.com/in/pralayankar-swain/"
  aria-label="LinkedIn"
  title="LinkedIn"
  target="_blank"
  rel="noreferrer"
>
  <Linkedin size={19} />
</a>
          </div>
          <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp size={16} /> Back to top</button>
        </div>
        <div className="footer-bottom"><span>© {year} Pralayankar Swain. All rights reserved.</span><span>Designed with intent. Made with care.</span></div>
      </div>
    </footer>
  );
};

export default Footer;
