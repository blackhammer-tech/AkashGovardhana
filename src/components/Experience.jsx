import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const experiences = [
  {
    role: 'Founder & Creative Director',
    company: 'Krama',
    period: '2026 — Present',
    desc: 'Directing comprehensive brand ecosystems, digital experiences, and high-end media production.',
  },
  {
    role: 'Project Manager',
    company: 'Adapt',
    period: '2025',
    desc: 'Spearheaded the development and execution of a leading AI localization product.',
  },
  {
    role: 'Subject Matter Expert & Project Lead',
    company: 'Deluxe Media Inc.',
    period: '2021 — 2025',
    desc: 'Oversaw global localization workflows, quality control, and team coordination for flagship OTT platforms.',
  },
  {
    role: 'Sales & Marketing Analyst',
    company: 'Leidenschaft Industries',
    period: '2020',
    desc: 'Analyzed B2B sales data to generate actionable insights and enhance marketing campaign performance.',
  },
  {
    role: 'F&B Inventory Supervisor',
    company: 'Wilderness Resorts',
    period: '2019',
    desc: 'Oversaw inventory and supply logistics to ensure seamless, high-volume operations during peak seasons.',
  },
];



const entryVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: (i) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1], delay: i * 0.1 },
  }),
};



function ExperienceEntry({ entry, index }) {
  return (
    <motion.div
      custom={index}
      variants={entryVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'flex-start',
        padding: '32px 0',
        borderTop: '1px solid var(--color-border)',
        gap: '24px',
      }}
      className="experience-entry"
    >
      <div style={{ flex: '0 0 40%', minWidth: 0 }}>
        <h3
          style={{
            fontFamily: "'Inter Tight', sans-serif",
            fontWeight: 700,
            fontSize: '1.25rem',
            color: 'var(--color-text)',
            margin: 0,
            lineHeight: 1.3,
          }}
        >
          {entry.role}
        </h3>
        <p
          style={{
            fontFamily: "'Switzer', sans-serif",
            fontSize: '0.9375rem',
            color: 'var(--color-text-muted)',
            margin: '4px 0 0 0',
          }}
        >
          {entry.company}
        </p>
      </div>
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '0.9375rem',
          color: 'var(--color-text-muted)',
          maxWidth: '400px',
          margin: 0,
          lineHeight: 1.6,
          flex: '1 1 auto',
        }}
        className="experience-desc"
      >
        {entry.desc}
      </p>
      <span
        style={{
          fontFamily: "'Switzer', sans-serif",
          fontSize: '0.875rem',
          color: 'var(--color-text-muted, #888)',
          whiteSpace: 'nowrap',
          flexShrink: 0,
          marginLeft: 'auto',
        }}
        className="experience-period"
      >
        {entry.period}
      </span>
    </motion.div>
  );
}



function Experience() {
  const sectionRef = useRef(null);

  const sectionStyle = {
    padding: '120px 64px',
    borderTop: '1px solid var(--color-border)',
  };

  const labelContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  };

  const labelLineStyle = {
    width: '24px',
    height: '1px',
    background: 'var(--color-text-muted)',
  };

  const labelStyle = {
    fontFamily: "'Switzer', sans-serif",
    fontSize: '0.75rem',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: 'var(--color-text-muted)',
    margin: 0,
  };

  const headingStyle = {
    fontFamily: "'Inter Tight', sans-serif",
    fontSize: 'clamp(2.5rem, 5vw, 4rem)',
    fontWeight: 700,
    color: 'var(--color-text)',
    marginTop: '16px',
    marginBottom: 0,
    lineHeight: 1.1,
  };



  return (
    <section id="experience" style={sectionStyle} ref={sectionRef}>
      <div style={labelContainerStyle}>
        <div style={labelLineStyle} />
        <p style={labelStyle}>Experience</p>
      </div>
      <h2 style={headingStyle}>Where I've Worked</h2>

      <div style={{ marginTop: '64px' }}>
        {experiences.map((entry, i) => (
          <ExperienceEntry key={entry.company} entry={entry} index={i} />
        ))}
      </div>



      <style>{`
        @media (max-width: 768px) {
          #experience {
            padding: 80px 20px !important;
          }
          .experience-entry {
            flex-direction: column-reverse !important;
            gap: 8px !important;
          }
          .experience-period {
            order: 3 !important;
            font-size: 0.8125rem !important;
            color: var(--color-text-muted) !important;
          }
          .experience-desc {
            max-width: 100% !important;
          }
        }
      `}</style>
    </section>
  );
}

export default Experience;
