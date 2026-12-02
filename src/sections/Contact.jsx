import { useState } from 'react';
import { contact, profile } from '../data/content';
import { SectionLabel } from './About';
import { Magnetic, SplitText, LocalTime } from '../ui/motion';

const QUERY_OPTIONS = [
  'Website / Freelance Project',
  '3D & Interactive Web',
  'Internship / Hiring',
  'Technical Collaboration',
  'General Query',
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [sameAsPhone, setSameAsPhone] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    whatsapp: '',
    queryType: QUERY_OPTIONS[0],
    message: '',
  });

  const copy = async () => {
    try { await navigator.clipboard.writeText(contact.email); } catch { /* ignore */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const set = (k) => (e) => {
    const val = e.target.value;
    setForm((f) => {
      const next = { ...f, [k]: val };
      if (k === 'phone' && sameAsPhone) next.whatsapp = val;
      return next;
    });
  };

  const toggleSameNumber = (e) => {
    const checked = e.target.checked;
    setSameAsPhone(checked);
    if (checked) {
      setForm((f) => ({ ...f, whatsapp: f.phone }));
    }
  };

  // Opens WhatsApp directly with all required details & query formatted cleanly.
  const sendWhatsApp = (e) => {
    e.preventDefault();
    const lines = [
      `Hi Priyatam, I have a query from your portfolio:`,
      ``,
      `*Name:* ${form.name.trim()}`,
      `*Query Type:* ${form.queryType}`,
      `*Phone:* ${form.phone.trim()}`,
      `*WhatsApp:* ${form.whatsapp.trim()}`,
      `*Email:* ${form.email.trim()}`,
      ``,
      `*Query / Message:*`,
      form.message.trim(),
    ].join('\n');

    const url = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(lines)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" data-morph="8" className="relative shell pt-24 md:pt-32 pb-8">
      <div className="max-w-[1360px] mx-auto">
        <div data-reveal><SectionLabel n="07" label="Contact" /></div>

        <h2 className="mt-6 font-display font-extrabold tracking-[-0.035em] leading-[1.02] text-[clamp(1.9rem,4.5vw,3.6rem)]" data-reveal>
          <SplitText text="Let's build" className="block" step={0.03} />
          <SplitText text="something rare." className="block font-serif italic font-normal text-bone/85" delay={0.22} step={0.03} />
        </h2>

        <div className="mt-10 grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5" data-reveal>
            <p className="text-bone/80 text-sm md:text-base max-w-[42ch] leading-relaxed">
              {contact.status}. Fill out the query form to message me directly on WhatsApp, or reach out via email:
            </p>

            <Magnetic strength={0.18} className="mt-6 max-w-full">
              <button type="button" onClick={copy} className="email-btn" data-cursor={copied ? 'COPIED' : 'COPY'}>
                <span className="email-text">{contact.email}</span>
                <span className="email-state">{copied ? 'Copied ✓' : 'Click to copy email'}</span>
              </button>
            </Magnetic>

            <p className="mt-6 font-mono text-xs uppercase tracking-[0.16em] text-bone/80">
              WhatsApp ·{' '}
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="link-u text-bone font-medium"
                data-cursor="CHAT"
              >
                {contact.whatsappDisplay} ↗
              </a>
            </p>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 font-mono text-xs uppercase tracking-[0.14em]">
              {[
                ['WhatsApp', `https://wa.me/${contact.whatsapp}`],
                ['GitHub', contact.github],
                ['LinkedIn', contact.linkedin],
                ['Webwright Studio', contact.studio],
                ['Email', `mailto:${contact.email}`],
              ].map(([l, h]) => (
                <li key={l}>
                  <a href={h} target={h.startsWith('mailto') ? undefined : '_blank'} rel="noopener noreferrer" className="link-u">
                    {l} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form onSubmit={sendWhatsApp} className="lg:col-span-7 contact-card space-y-5">
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-bone/20">
              <div>
                <h3 className="font-display font-bold text-lg md:text-xl text-white">Send a Direct Query</h3>
                <p className="text-xs text-bone/75 mt-0.5">All fields are required · Sends directly to WhatsApp</p>
              </div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-signal/15 border border-signal/50 font-mono text-[10px] uppercase tracking-[0.15em] text-signal shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-signal animate-pulse" />
                Instant Chat
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <BrightField
                label="Full Name"
                placeholder="Enter your full name"
                value={form.name}
                onChange={set('name')}
                required
              />
              <BrightField
                label="Email Address"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={set('email')}
                required
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <BrightField
                label="Phone Number"
                type="tel"
                placeholder="+91 XXXXX XXXXX"
                value={form.phone}
                onChange={set('phone')}
                required
              />
              <div>
                <BrightField
                  label="WhatsApp Number"
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  value={form.whatsapp}
                  onChange={(e) => {
                    if (sameAsPhone) setSameAsPhone(false);
                    set('whatsapp')(e);
                  }}
                  required
                  labelExtra={
                    <label className="inline-flex items-center gap-1.5 text-[11px] font-mono text-bone/80 cursor-pointer select-none hover:text-signal">
                      <input
                        type="checkbox"
                        checked={sameAsPhone}
                        onChange={toggleSameNumber}
                        className="accent-[#ff4d1a] w-3.5 h-3.5 rounded cursor-pointer"
                      />
                      Same as phone
                    </label>
                  }
                />
              </div>
            </div>

            <div>
              <span className="contact-label">
                Select Query Option <span className="text-signal">*</span>
              </span>
              <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label="Select Query Option">
                {QUERY_OPTIONS.map((opt) => {
                  const active = form.queryType === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setForm((f) => ({ ...f, queryType: opt }))}
                      className={`query-chip ${active ? 'is-active' : ''}`}
                      data-cursor="SELECT"
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <BrightField
              label="Your Query / Message"
              textarea
              placeholder="Describe your project, requirement, or question..."
              value={form.message}
              onChange={set('message')}
              required
            />

            <div className="pt-2 flex items-center justify-between gap-4 flex-wrap">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-bone/80">
                WhatsApp · {contact.whatsappDisplay}
              </span>
              <Magnetic>
                <button type="submit" className="btn-whatsapp" data-cursor="WHATSAPP">
                  <span>Submit &amp; Open WhatsApp</span>
                  <span className="btn-arrow">↗</span>
                </button>
              </Magnetic>
            </div>
          </form>
        </div>

        <footer className="mt-20 pt-5 border-t border-line flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] md:text-[11px] uppercase tracking-[0.18em] text-ash">
          <span>© {new Date().getFullYear()} {profile.first} {profile.last}</span>
          <span>India · <LocalTime timezone={profile.timezone} /> IST</span>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="link-u uppercase" data-cursor="TOP">
            Back to top ↑
          </button>
        </footer>
      </div>
    </section>
  );
}

function BrightField({ label, textarea, labelExtra, ...props }) {
  const Tag = textarea ? 'textarea' : 'input';
  return (
    <div className="block">
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <label className="contact-label">
          {label} <span className="text-signal">*</span>
        </label>
        {labelExtra}
      </div>
      <Tag {...props} rows={textarea ? 3 : undefined} className="contact-input" />
    </div>
  );
}
