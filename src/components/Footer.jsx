const socialLinks = [
  { icon: 'hub', label: 'GitHub', href: 'https://github.com/rishi01811' },
  { icon: 'person', label: 'LinkedIn', href: 'https://www.linkedin.com/in/rishikesh-narapasetty-44020b347/' },
  { icon: 'mail', label: 'Email', href: 'mailto:rishinarapasetty@gmail.com' },
];

export default function Footer() {
  return (
    <footer className="w-full flex flex-col md:flex-row justify-between items-center max-w-[1280px] mx-auto py-12 px-6 mt-24 border-t border-white/5 bg-surface-container-lowest/80 backdrop-blur-xl shadow-[0_-20px_50px_rgba(237,177,255,0.1)] rounded-t-3xl reveal">
      {/* Logo */}
      <div className="font-headline-md text-headline-md text-primary mb-6 md:mb-0">
        RISHI.DEV
      </div>

      {/* Social icons */}
      <div className="flex gap-6 mb-6 md:mb-0">
        {socialLinks.map((s) => (
          <a
            key={s.label}
            href={s.href}
            className="text-on-surface-variant hover:text-secondary hover:translate-y-[-4px] hover:shadow-secondary/20 transition-all duration-300 flex flex-col items-center gap-1 group"
          >
            <span className="material-symbols-outlined group-hover:text-secondary group-hover:drop-shadow-[0_0_8px_rgba(237,177,255,0.8)]">
              {s.icon}
            </span>
            <span className="font-label-caps text-[10px] uppercase">
              {s.label}
            </span>
          </a>
        ))}
      </div>

      {/* Copyright */}
      <div className="font-body-sm text-body-sm text-on-surface-variant text-center md:text-right">
        © 2026 Rishikesh. Built for the future.
      </div>
    </footer>
  );
}
