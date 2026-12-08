import { FormEvent, useState } from 'react';
import { AtSign, Copy, MapPin, Phone, Send, CheckCircle2, Instagram, Linkedin } from 'lucide-react';
import Reveal from './Reveal';

const EMAIL = 'swainpralayankar@gmail.com';
const PHONE = '918480723522';

const BehanceMark = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 6.1h7.2c3.2 0 4.9 1.4 4.9 3.8 0 1.4-.7 2.4-1.8 3 1.7.5 2.6 1.8 2.6 3.5 0 2.8-2 4.4-5.4 4.4H3V6.1Zm3 2.5v3.4h3.7c1.5 0 2.3-.6 2.3-1.7s-.8-1.7-2.3-1.7H6Zm0 5.7v4h4.1c1.7 0 2.7-.7 2.7-2s-1-2-2.7-2H6ZM17 8h4.5v1.8H17V8Zm2.3 3.1c3 0 4.6 2 4.5 5H17c.1 1.5.9 2.3 2.2 2.3.9 0 1.6-.4 1.8-1.1h2.5c-.5 2-2.1 3.2-4.4 3.2-3 0-4.7-1.9-4.7-4.7 0-2.8 1.8-4.7 4.9-4.7Zm1.9 3.4c-.2-1.1-.8-1.7-1.9-1.7-1.1 0-1.8.6-2.1 1.7h4Z"/></svg>;

const ContactSection = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '', website: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setError('Email address copied.');
      window.setTimeout(() => setError(''), 2500);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (form.website) return;
    setStatus('sending');
    setError('');
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
          _subject: `Portfolio enquiry: ${form.subject}`,
          _template: 'table',
          _captcha: 'true',
        }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success === 'false' || result?.success === false) {
        throw new Error(result?.message || 'The message could not be sent. Please try emailing directly.');
      }
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '', website: '' });
    } catch (submitError) {
      setStatus('error');
      setError(submitError instanceof Error ? submitError.message : 'Something went wrong. Please email directly.');
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="section-shell">
        <Reveal className="section-kicker-row"><span className="eyebrow">07 / LET’S MAKE SOMETHING MEANINGFUL</span><span className="section-index">CONTACT — 07</span></Reveal>
        <div className="contact-heading">
          <Reveal><h2 className="section-title">Have a project in <em>mind?</em></h2></Reveal>
          <Reveal delay={80}><p className="section-lead">Whether you have a clear brief or just an early idea, I’d be happy to hear from you.</p></Reveal>
        </div>

        <div className="contact-layout">
          <Reveal className="contact-info">
            <div className="contact-info-block"><span className="eyebrow">GET IN TOUCH</span><h3>Let’s start a conversation.</h3><p>Share a little about what you’re working on and I’ll get back to you.</p></div>
            <a href={`mailto:${EMAIL}`} className="contact-method"><span className="contact-method-icon"><AtSign size={19} /></span><span><small>EMAIL</small><strong>{EMAIL}</strong></span></a>
            <button type="button" className="copy-email" onClick={copyEmail}><Copy size={15} /> Copy email address</button>
            <a href={`https://wa.me/${PHONE}`} target="_blank" rel="noreferrer" className="contact-method"><span className="contact-method-icon"><Phone size={19} /></span><span><small>WHATSAPP</small><strong>+91 84807 23522</strong></span></a>
            <div className="contact-method"><span className="contact-method-icon"><MapPin size={19} /></span><span><small>LOCATION</small><strong>Bengaluru, India</strong></span></div>
            <div className="contact-socials">
              <span className="eyebrow">FIND ME ONLINE</span>
              <div className="social-icon-row">
                <a href="https://www.behance.net/pralayaswain" aria-label="Behance" title="Behance" target="_blank" rel="noreferrer"><BehanceMark /></a>
                <span title="Instagram profile to be added" aria-label="Instagram profile to be added"><Instagram size={19} /></span>
                <a href="https://www.linkedin.com/in/pralayankarswain" aria-label="LinkedIn" title="LinkedIn" target="_blank" rel="noreferrer"><Linkedin size={19} /></a>
              </div>
            </div>
          </Reveal>

          <Reveal className="contact-form-panel" delay={100}>
            {status === 'success' ? (
              <div className="form-success"><CheckCircle2 size={35} /><h3>Thank you for reaching out.</h3><p>Your message has been submitted. I’ll get back to you as soon as possible.</p><button className="button button-secondary" onClick={() => setStatus('idle')}>Send another message</button></div>
            ) : (
              <>
                <div className="form-panel-heading"><span className="eyebrow">SEND A MESSAGE</span><h3>Tell me about your idea.</h3></div>
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-row">
                    <label>Name<input required name="name" autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" /></label>
                    <label>Email<input required type="email" name="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" /></label>
                  </div>
                  <label>Subject<input required name="subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="What is this about?" /></label>
                  <label>Message<textarea required name="message" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell me a little about your project..." /></label>
                  <label className="honeypot" aria-hidden="true">Leave this field empty<input tabIndex={-1} autoComplete="off" name="website" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} /></label>
                  {error && <p className={`form-feedback ${status === 'error' ? 'is-error' : ''}`} role="status">{error}</p>}
                  {status === 'error' && <p className="form-note">You can also email me directly at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>}
                  <button className="button button-primary form-submit" type="submit" disabled={status === 'sending'}><span>{status === 'sending' ? 'Sending…' : 'Send Message'}</span><Send size={16} /></button>
                  <p className="form-note">Messages are delivered through FormSubmit. First-time activation may be required before delivery starts.</p>
                </form>
              </>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
