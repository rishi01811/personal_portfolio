import { useEffect, useRef } from 'react';

const skills = [
  { icon: 'code', label: 'C / C++', accent: 'primary' },
  { icon: 'code', label: 'Java', accent: 'secondary' },
  { icon: 'code', label: 'Python', accent: 'primary' },
  { icon: 'javascript', label: 'JavaScript', accent: 'secondary' },
  { icon: 'html', label: 'HTML / CSS', accent: 'primary' },
  { icon: 'local_fire_department', label: 'Firebase', accent: 'secondary' },
  { icon: 'cloud', label: 'REST APIs', accent: 'primary' },
  { icon: 'bar_chart', label: 'Chart.js', accent: 'secondary' },
  { icon: 'database', label: 'MySQL', accent: 'primary' },
  { icon: 'database', label: 'PostgreSQL', accent: 'secondary' },
  { icon: 'psychology', label: 'TensorFlow', accent: 'primary' },
  { icon: 'model_training', label: 'Scikit-learn', accent: 'secondary' },
  { icon: 'visibility', label: 'OpenCV', accent: 'primary' },
  { icon: 'hub', label: 'Streamlit', accent: 'secondary' },
  { icon: 'terminal', label: 'Git / GitHub', accent: 'primary' },
  { icon: 'deployed_code', label: 'Vercel', accent: 'secondary' },
];

export default function Skills() {
  const gridRef = useRef(null);

  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll('.dynamic-glow');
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
    <section id="skills" className="py-16 md:py-32 relative reveal">
      <h2 className="font-display-lg-mobile text-[28px] sm:text-display-lg-mobile md:font-headline-md md:text-headline-md text-center mb-10 md:mb-16 text-gradient">
        Tech Stack
      </h2>

      <div className="perspective-container" ref={gridRef}>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-4 gap-3 md:gap-6">
          {skills.map((s) => {
            const colorClass =
              s.accent === 'primary'
                ? 'text-primary/70 group-hover:text-primary'
                : 'text-secondary/70 group-hover:text-secondary';
            const labelColor =
              s.accent === 'primary'
                ? 'group-hover:text-primary'
                : 'group-hover:text-secondary';

            return (
              <div
                key={s.label}
                className="glass-panel dynamic-glow rounded-xl p-4 md:p-6 flex flex-col items-center justify-center cursor-pointer group"
              >
                <span
                  className={`material-symbols-outlined text-2xl md:text-4xl ${colorClass} transition-colors`}
                >
                  {s.icon}
                </span>
                <span
                  className={`font-label-caps text-[9px] md:text-label-caps text-on-surface mt-2 md:mt-4 ${labelColor} transition-colors text-center leading-tight`}
                >
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
