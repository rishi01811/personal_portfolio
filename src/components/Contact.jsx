import { useState } from 'react';
import emailjs from '@emailjs/browser';

// ─── EmailJS Configuration ───────────────────────────────────────────
const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID  || 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY   = import.meta.env.VITE_EMAILJS_PUBLIC_KEY  || 'YOUR_PUBLIC_KEY';
// ─────────────────────────────────────────────────────────────────────

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Guard against missing config
    if (
      EMAILJS_SERVICE_ID === 'YOUR_SERVICE_ID' ||
      EMAILJS_TEMPLATE_ID === 'YOUR_TEMPLATE_ID' ||
      EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY'
    ) {
      alert(
        'EmailJS is not configured yet.\n\n' +
        '1. Create a free account at emailjs.com\n' +
        '2. Add your Service ID, Template ID, and Public Key to a .env file:\n\n' +
        'VITE_EMAILJS_SERVICE_ID=your_service_id\n' +
        'VITE_EMAILJS_TEMPLATE_ID=your_template_id\n' +
        'VITE_EMAILJS_PUBLIC_KEY=your_public_key'
      );
      return;
    }

    setStatus('sending');
    setErrorMsg('');

    try {
      const result = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: form.name,
          email: form.email,
          message: form.message,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      console.log('[EmailJS] Success:', result);
      setStatus('success');
      setForm({ name: '', email: '', message: '' });

      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      const errText = err?.text || err?.message || JSON.stringify(err);
      console.error('[EmailJS] Error:', err);
      setErrorMsg(errText);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 8000);
    }
  };

  const inputClass =
    'w-full bg-surface-container/60 border border-white/10 rounded-xl px-4 md:px-5 py-3 text-on-surface font-body-sm text-[14px] md:text-body-sm placeholder-on-surface-variant/50 outline-none focus:border-primary/60 focus:shadow-[0_0_20px_rgba(0,210,255,0.15)] transition-all duration-300';

  return (
    <section id="contact" className="py-16 md:py-32 relative reveal">
      <h2 className="font-display-lg-mobile text-[28px] sm:text-display-lg-mobile md:font-headline-md md:text-headline-md text-center mb-10 md:mb-16 text-gradient">
        Establish Connection
      </h2>

      <div className="max-w-2xl mx-auto">
        <form
          onSubmit={handleSubmit}
          className="glass-panel dynamic-glow rounded-2xl p-5 md:p-10 flex flex-col gap-4 md:gap-6 neon-border relative"
        >
          {/* Decorative blurs */}
          <div className="absolute -top-20 -right-20 w-48 h-48 bg-primary/10 rounded-full blur-[80px] pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-secondary/10 rounded-full blur-[80px] pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 relative z-10">
            <div>
              <label
                htmlFor="name"
                className="font-label-caps text-[10px] md:text-label-caps text-on-surface-variant mb-2 block uppercase"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className={inputClass}
                disabled={status === 'sending'}
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="font-label-caps text-[10px] md:text-label-caps text-on-surface-variant mb-2 block uppercase"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className={inputClass}
                disabled={status === 'sending'}
              />
            </div>
          </div>

          <div className="relative z-10">
            <label
              htmlFor="message"
              className="font-label-caps text-[10px] md:text-label-caps text-on-surface-variant mb-2 block uppercase"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              value={form.message}
              onChange={handleChange}
              placeholder="Your message..."
              className={`${inputClass} resize-none`}
              disabled={status === 'sending'}
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className={`relative z-10 self-start px-8 md:px-10 py-2.5 md:py-3 rounded-full font-headline-md text-[13px] md:text-body-sm glow-button mt-1 md:mt-2 transition-all duration-300 flex items-center gap-2 ${
              status === 'sending'
                ? 'bg-primary/50 text-on-primary/70 cursor-wait'
                : 'bg-primary text-on-primary hover:scale-105'
            }`}
          >
            {status === 'sending' && (
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            )}
            {status === 'sending' ? 'Transmitting...' : 'Transmit'}
          </button>

          {/* Success / Error toast */}
          {(status === 'success' || status === 'error') && (
            <div
              className={`relative z-10 mt-1 md:mt-2 px-4 md:px-5 py-3 rounded-xl text-[12px] md:text-sm font-medium border backdrop-blur-sm transition-all duration-500 animate-pulse ${
                status === 'success'
                  ? 'bg-green-500/10 border-green-500/30 text-green-400'
                  : 'bg-red-500/10 border-red-500/30 text-red-400'
              }`}
            >
              {status === 'success'
                ? '✓ Message transmitted successfully! I\'ll get back to you soon.'
                : `✗ Transmission failed: ${errorMsg || 'Unknown error'}. Please try again.`}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
