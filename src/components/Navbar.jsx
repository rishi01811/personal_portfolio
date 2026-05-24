import { useState, useEffect } from 'react';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const links = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNav = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center w-full pt-3 md:pt-4 px-4">
      <nav className="flex items-center gap-4 md:gap-8 mx-auto max-w-fit px-5 md:px-8 py-2.5 md:py-2 rounded-full bg-surface/40 backdrop-blur-[20px] border border-white/10 shadow-[0px_20px_50px_rgba(0,210,255,0.15)] transition-all duration-300">
        {/* Logo */}
        <div className="font-headline-md text-[20px] md:text-headline-md font-bold text-primary tracking-tighter">
          RISHI.DEV
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex gap-6 items-center">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => handleNav(e, l.href)}
              className="text-on-surface-variant font-label-caps text-label-caps hover:text-primary transition-colors duration-300 hover:scale-105 hover:bg-white/5 active:scale-95 px-2 rounded-sm"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Resume button (desktop) */}
        <button className="hidden md:block ml-8 px-6 py-2 bg-primary/10 text-primary border border-primary/30 rounded-full font-label-caps text-label-caps hover:bg-primary/20 transition-all glow-button">
          Resume
        </button>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-primary p-1 -mr-1"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined text-[28px]">
            {mobileOpen ? 'close' : 'menu'}
          </span>
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`md:hidden fixed inset-0 top-0 z-40 bg-background/98 backdrop-blur-xl flex flex-col items-center justify-center gap-8 transition-all duration-300 ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        {links.map((l, i) => (
          <a
            key={l.href}
            href={l.href}
            onClick={(e) => handleNav(e, l.href)}
            className="text-on-surface font-headline-md text-2xl hover:text-primary transition-all duration-300"
            style={{
              transitionDelay: mobileOpen ? `${i * 50}ms` : '0ms',
              transform: mobileOpen ? 'translateY(0)' : 'translateY(20px)',
              opacity: mobileOpen ? 1 : 0,
            }}
          >
            {l.label}
          </a>
        ))}
        <button
          className="mt-4 px-8 py-3 bg-primary/10 text-primary border border-primary/30 rounded-full font-label-caps text-label-caps glow-button"
          style={{
            transitionDelay: mobileOpen ? `${links.length * 50}ms` : '0ms',
            transform: mobileOpen ? 'translateY(0)' : 'translateY(20px)',
            opacity: mobileOpen ? 1 : 0,
            transition: 'all 0.3s ease',
          }}
        >
          Resume
        </button>
      </div>
    </header>
  );
}
