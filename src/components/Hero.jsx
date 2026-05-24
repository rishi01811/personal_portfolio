import { useEffect, useRef, useState } from 'react';

const titles = ['Full Stack Developer', 'ML Engineer', 'Data Enthusiast'];

export default function Hero() {
  const cardRef = useRef(null);
  const [titleIndex, setTitleIndex] = useState(0);

  /* Cycle subtitles */
  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((i) => (i + 1) % titles.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  /* 3-D tilt + glow tracking (desktop only) */
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    // Disable tilt on touch devices
    if ('ontouchstart' in window) return;

    const handleMove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotateX = ((y - cy) / cy) * -10;
      const rotateY = ((x - cx) / cx) * 10;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    };

    const handleLeave = () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    };

    card.addEventListener('mousemove', handleMove);
    card.addEventListener('mouseleave', handleLeave);
    return () => {
      card.removeEventListener('mousemove', handleMove);
      card.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <section
      id="home"
      className="min-h-[100svh] flex items-center justify-center pt-24 md:pt-32 pb-16 md:pb-24 px-2 relative reveal"
    >
      <div className="perspective-container w-full max-w-4xl mx-auto z-10">
        <div
          ref={cardRef}
          className="tilt-card glass-panel dynamic-glow rounded-2xl md:rounded-3xl p-5 md:p-8 flex flex-col md:flex-row items-center gap-8 md:gap-12 relative overflow-hidden"
        >
          {/* Inner glows */}
          <div className="absolute -top-32 -left-32 w-64 h-64 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-secondary/20 rounded-full blur-[100px] pointer-events-none" />

          {/* Profile image */}
          <div className="w-full md:w-1/2 relative">
            <div className="aspect-square max-w-[280px] md:max-w-none mx-auto rounded-2xl overflow-hidden border border-white/10 relative group">
              <img
                alt="Rishi — Profile"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBThDuIYmOtY72cMiohTGHW-qsnY8JGgOwzHtiPsoRhwoBbVYs5ekUBMStTUEW9rj4ddDQNI55dp2m2i2CuW53IpOTNCioc5atYolm2xJrbP_-cwGW7omL7y9CaeDAN4c--hSRq1C98TKwoQFLVxgWkmnL_8rkQhbeNjhuxw_l9MEAS5z_QqApuau6Z5kLyljwHMiZsw4WuRUUtPxTkFtEfd4zbzVvIKv9wYENZ85JLkZawnsaGv5PREP55z9tjGjxQNJE-_MH8HRQ"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent pointer-events-none" />
            </div>
          </div>

          {/* Text content */}
          <div className="w-full md:w-1/2 flex flex-col gap-4 md:gap-6 text-center md:text-left relative z-10">
            <h1 className="font-display-lg-mobile text-[28px] sm:text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-surface leading-tight">
              Hi, I'm <span className="text-gradient">Rishikesh</span>
            </h1>

            <div className="h-10 md:h-12 overflow-hidden flex items-center justify-center md:justify-start">
              <p
                key={titleIndex}
                className="font-headline-md text-[20px] md:text-headline-md text-primary/80 typing-effect"
              >
                {titles[titleIndex]}
              </p>
            </div>

            <p className="font-body-lg text-[15px] md:text-body-lg text-on-surface-variant max-w-lg mx-auto md:mx-0 leading-relaxed">
              B.Tech CSE student at Dr. M.G.R. Educational and Research Institute, Chennai.
              Building production-ready SaaS platforms, training deep learning models,
              and crafting data-driven applications that solve real problems.
            </p>

            <div className="flex flex-wrap gap-3 md:gap-4 justify-center md:justify-start mt-2 md:mt-4">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 md:px-8 py-2.5 md:py-3 bg-primary text-on-primary rounded-full font-headline-md text-[13px] md:text-body-sm glow-button"
              >
                View Projects
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 md:px-8 py-2.5 md:py-3 glass-panel text-on-surface rounded-full font-headline-md text-[13px] md:text-body-sm border border-white/20 hover:bg-white/5 transition-colors"
              >
                Contact Me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
