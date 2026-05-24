import { useEffect, useRef } from 'react';

const projects = [
  {
    title: 'EduFlow — Student Management SaaS',
    description:
      'A production-ready SaaS platform serving 10 active users with real-time data sync powered by Firestore. Features role-based access via Firebase Auth, 4+ interactive analytics dashboards with Chart.js, and CSV bulk-import handling up to 1,000 records per upload — cutting manual reporting time by ~70%.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Firebase Auth', 'Firestore', 'Chart.js', 'Vercel'],
    tagAccent: 'primary',
    overlayColor: 'bg-primary/20',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuASgNGhG1MRio4e49qygb5TUjzOjo2VJ8FV8gWmUUN3A5wT9UXBCyMV3WxjH5bumBfRqrolqmNhhl4OyvMUtMJ5cS9WG4sAtOuUkY3qSZqZsLsLEp4CV6ZLG2hYaLHmZ23QFv_-ZGowZpaKvFqXohApFtc_C7I0t-sDMSQ0d-YFlzRpo2pevZiROEaBiIBEMIbInYQl2huYYZ3d0QYWO34udB0s8XbXa2j2cKKysQUu1nZAJJ4CWA26sV1ukKnny7bcUd9SaDe88hk',
    linkColor: 'text-primary',
    liveLink: 'https://eduflow-student-management.vercel.app/',
    githubLink: 'https://github.com/rishi01811',
  },
  {
    title: 'Multiple Disease Prediction System',
    description:
      'A modular ML application predicting risk for 3 diseases (diabetes, heart disease, Parkinson\'s) with 91% accuracy on held-out test sets. Features end-to-end data pipelines with input validation and optimised SQL queries with indexed lookups, cutting read latency from ~150ms to ~50ms.',
    tags: ['Python', 'Scikit-learn', 'SQL', 'Streamlit', 'Pandas'],
    tagAccent: 'secondary',
    overlayColor: 'bg-secondary/20',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD0zH8J4NG9SlKlMdM6EYytupKSVx7So8-plLfR8BBFzGwHR_9kAamfDvuCbRzdXxhesTBfAlYP-8qYpbrzyTjrt3nxFHaUCuSY-tgRFombuNI7o1tcc3nf_rWN6fb1rNxjNoojMSK8DhitRh546RrKr0isivOsUHXCxFNktUll2yPTgjpzOPnihueJkdsOwF6sAGDYbra-oaj6UjFQdazjU8Os3vbheHVY9qC4hGTK-tmSciv0p_5MhusoqsA83ig6KYfKeUq0Cdo',
    linkColor: 'text-secondary',
    liveLink: null,
    githubLink: 'https://github.com/rishi01811',
  },
  {
    title: 'Medicinal Plant Identification — Deep Learning',
    description:
      'Trained a CNN image classifier on 6,500+ images achieving 95% validation accuracy for multi-class medicinal plant identification. Built scalable preprocessing pipelines with augmentation (rotation, flip, zoom) reducing overfitting by ~12%, and reduced training time by ~28% through hyperparameter tuning.',
    tags: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'CNN'],
    tagAccent: 'primary',
    overlayColor: 'bg-primary/20',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD0zH8J4NG9SlKlMdM6EYytupKSVx7So8-plLfR8BBFzGwHR_9kAamfDvuCbRzdXxhesTBfAlYP-8qYpbrzyTjrt3nxFHaUCuSY-tgRFombuNI7o1tcc3nf_rWN6fb1rNxjNoojMSK8DhitRh546RrKr0isivOsUHXCxFNktUll2yPTgjpzOPnihueJkdsOwF6sAGDYbra-oaj6UjFQdazjU8Os3vbheHVY9qC4hGTK-tmSciv0p_5MhusoqsA83ig6KYfKeUq0Cdo',
    linkColor: 'text-primary',
    liveLink: 'https://medi-rnk.vercel.app/',
    githubLink: 'https://github.com/rishi01811',
  },
];

export default function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    // Disable tilt on touch devices
    if ('ontouchstart' in window) return;

    const cards = sectionRef.current?.querySelectorAll('.tilt-card');
    if (!cards) return;

    const handleMove = (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotateX = ((y - cy) / cy) * -6;
      const rotateY = ((x - cx) / cx) * 6;
      e.currentTarget.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
      e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
    };

    const handleLeave = (e) => {
      e.currentTarget.style.transform =
        'perspective(1000px) rotateX(0) rotateY(0)';
    };

    cards.forEach((c) => {
      c.addEventListener('mousemove', handleMove);
      c.addEventListener('mouseleave', handleLeave);
    });
    return () =>
      cards.forEach((c) => {
        c.removeEventListener('mousemove', handleMove);
        c.removeEventListener('mouseleave', handleLeave);
      });
  }, []);

  return (
    <section id="projects" className="py-16 md:py-32 relative reveal" ref={sectionRef}>
      <h2 className="font-display-lg-mobile text-[28px] sm:text-display-lg-mobile md:font-headline-md md:text-headline-md text-center mb-10 md:mb-16 text-gradient">
        Projects
      </h2>

      <div className="perspective-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
          {projects.map((p) => (
            <div
              key={p.title}
              className="tilt-card glass-panel dynamic-glow rounded-2xl overflow-hidden neon-border group relative"
            >
              {/* Image */}
              <div className="h-48 md:h-64 overflow-hidden relative">
                <div
                  className={`absolute inset-0 ${p.overlayColor} mix-blend-overlay z-10`}
                />
                <img
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src={p.image}
                />
              </div>

              {/* Content */}
              <div className="p-5 md:p-8 relative z-10">
                <h3 className="font-headline-md text-[18px] md:text-[24px] text-on-surface mb-2 md:mb-3 leading-snug">
                  {p.title}
                </h3>
                <p className="font-body-sm text-[13px] md:text-body-sm text-on-surface-variant mb-4 md:mb-6 line-clamp-4 md:line-clamp-none">
                  {p.description}
                </p>

                <div className="flex gap-1.5 md:gap-2 flex-wrap mb-4 md:mb-6">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className={`px-2 md:px-3 py-0.5 md:py-1 rounded-full border border-${p.tagAccent}/30 text-${p.tagAccent} font-label-caps text-[9px] md:text-[10px]`}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 items-center">
                  {p.liveLink && (
                    <a
                      href={p.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center ${p.linkColor} font-label-caps text-[11px] md:text-label-caps hover:text-${p.tagAccent === 'primary' ? 'secondary' : 'primary'} transition-colors`}
                    >
                      Live Demo{' '}
                      <span className="material-symbols-outlined ml-1 text-sm">
                        open_in_new
                      </span>
                    </a>
                  )}
                  {p.githubLink && (
                    <a
                      href={p.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-on-surface-variant font-label-caps text-[11px] md:text-label-caps hover:text-primary transition-colors"
                    >
                      GitHub{' '}
                      <span className="material-symbols-outlined ml-1 text-sm">
                        code
                      </span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
