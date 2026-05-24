const experiences = [
  {
    role: 'B.Tech in Computer Science & Engineering',
    company: 'Dr. M.G.R. Educational and Research Institute, Chennai',
    period: '2022 — 2026',
    description:
      'Pursuing a Bachelor of Technology in Computer Science and Engineering with a CGPA of 7.5/10. Focused on full-stack development, machine learning, and data analytics.',
    tags: ['CGPA: 7.5', 'Full Stack', 'ML/AI'],
  },
  {
    role: 'Cisco Networking Essentials',
    company: 'Cisco Networking Academy',
    period: 'Certification',
    description:
      'Completed Cisco Networking Essentials covering network fundamentals, protocols, and security best practices.',
    tags: ['Networking', 'Cisco', 'Security'],
  },
  {
    role: 'SQL & PostgreSQL Fundamentals',
    company: 'Udemy',
    period: 'Certification',
    description:
      'Mastered SQL querying, joins, aggregations, indexing, and query optimisation with PostgreSQL.',
    tags: ['SQL', 'PostgreSQL', 'Database'],
  },
  {
    role: 'GenAI Powered Data Analytics Job Simulation',
    company: 'Tata / Forage',
    period: 'Certification',
    description:
      'Completed a virtual job simulation focused on leveraging Generative AI for data analytics workflows and business insights.',
    tags: ['GenAI', 'Data Analytics', 'Tata'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-16 md:py-32 relative reveal">
      <h2 className="font-display-lg-mobile text-[28px] sm:text-display-lg-mobile md:font-headline-md md:text-headline-md text-center mb-10 md:mb-16 text-gradient">
        Education & Certifications
      </h2>

      <div className="relative max-w-3xl mx-auto">
        {/* Vertical timeline line */}
        <div className="absolute left-[18px] md:left-1/2 md:-translate-x-px top-0 bottom-0 timeline-line" />

        {experiences.map((exp, i) => {
          const isLeft = i % 2 === 0;
          return (
            <div
              key={exp.role}
              className={`relative flex items-start mb-10 md:mb-16 last:mb-0 ${
                isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline node */}
              <div className="absolute left-[18px] md:left-1/2 -translate-x-1/2 w-3 h-3 md:w-4 md:h-4 rounded-full bg-primary timeline-node z-10 mt-2" />

              {/* Content card */}
              <div
                className={`ml-10 md:ml-0 md:w-[45%] glass-panel dynamic-glow rounded-2xl p-4 md:p-6 neon-border ${
                  isLeft ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                }`}
              >
                <span className="font-label-caps text-[10px] md:text-label-caps text-primary/70 mb-1 block">
                  {exp.period}
                </span>
                <h3 className="font-headline-md text-[16px] md:text-[20px] text-on-surface mb-1 leading-snug">
                  {exp.role}
                </h3>
                <span className="font-body-sm text-[12px] md:text-body-sm text-secondary mb-2 md:mb-3 block">
                  {exp.company}
                </span>
                <p className="font-body-sm text-[13px] md:text-body-sm text-on-surface-variant mb-3 md:mb-4">
                  {exp.description}
                </p>
                <div className="flex gap-1.5 md:gap-2 flex-wrap">
                  {exp.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2 md:px-3 py-0.5 md:py-1 rounded-full border border-primary/30 text-primary font-label-caps text-[9px] md:text-[10px]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
