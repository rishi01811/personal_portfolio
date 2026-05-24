import { useEffect, useRef } from 'react';

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('.dynamic-glow');
    if (!cards) return;

    const handleMove = (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    };

    cards.forEach((c) => c.addEventListener('mousemove', handleMove));
    return () => cards.forEach((c) => c.removeEventListener('mousemove', handleMove));
  }, []);

  return (
    <section id="about" className="py-16 md:py-32 relative reveal" ref={sectionRef}>
      <h2 className="font-display-lg-mobile text-[28px] sm:text-display-lg-mobile md:font-headline-md md:text-headline-md text-center mb-10 md:mb-16 text-gradient">
        System Diagnostics
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
        {/* Main bio card */}
        <div className="md:col-span-8 glass-panel dynamic-glow rounded-2xl p-5 md:p-8 relative neon-border">
          <h3 className="font-headline-md text-[20px] md:text-[24px] text-on-surface mb-3 md:mb-4">
            About Me
          </h3>
          <p className="font-body-lg text-[15px] md:text-body-lg text-on-surface-variant leading-relaxed mb-3 md:mb-4">
            I'm Narapasetty Rishikesh, a B.Tech Computer Science student at
            Dr. M.G.R. Educational and Research Institute, Chennai (2022–2026)
            with a CGPA of 7.5/10. I'm passionate about building full-stack
            web applications and applying machine learning to solve real-world
            problems.
          </p>
          <p className="font-body-lg text-[15px] md:text-body-lg text-on-surface-variant leading-relaxed">
            From deploying production SaaS platforms with Firebase to training
            CNN classifiers with 95% accuracy, I thrive at the intersection of
            software engineering and data science. I'm open to relocation and
            remote opportunities.
          </p>
        </div>

        {/* Stat cards */}
        <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-1 gap-4 md:gap-6">
          <div className="glass-panel dynamic-glow rounded-2xl p-5 md:p-6 flex flex-col items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors" />
            <span className="font-display-lg text-[36px] md:text-[48px] text-primary font-bold relative z-10">
              3+
            </span>
            <span className="font-label-caps text-[10px] md:text-label-caps text-on-surface-variant mt-1 md:mt-2 uppercase relative z-10 text-center">
              Projects Deployed
            </span>
          </div>
          <div className="glass-panel dynamic-glow rounded-2xl p-5 md:p-6 flex flex-col items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-secondary/5 group-hover:bg-secondary/10 transition-colors" />
            <span className="font-display-lg text-[36px] md:text-[48px] text-secondary font-bold relative z-10">
              7.5
            </span>
            <span className="font-label-caps text-[10px] md:text-label-caps text-on-surface-variant mt-1 md:mt-2 uppercase relative z-10 text-center">
              CGPA / 10
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
