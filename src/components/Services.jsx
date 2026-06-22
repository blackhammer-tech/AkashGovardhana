import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const services = [
  {
    number: '01',
    title: 'Creative Direction & Strategy',
    items: ['Brand Strategy', 'Campaign Orchestration', 'Performance Marketing', 'Visual Storytelling'],
  },
  {
    number: '02',
    title: 'Content & Filmmaking',
    items: ['Video Production', 'Narrative Writing', 'Ad & Trailer Creation', 'Promotional Assets'],
  },
  {
    number: '03',
    title: 'Media Operations & Management',
    items: ['Post-Production Workflows', 'Content Localization (OTT)', 'Global Team Coordination', 'Quality Control & SOPs'],
  },
  {
    number: '04',
    title: 'Digital Experiences',
    items: ['Custom Websites', 'UI/UX Design', 'Landing Pages', 'Website Redesigns'],
  },
  {
    number: '05',
    title: 'Brand Identity',
    items: ['Visual Identity Systems', 'Logo Design', 'Brand Guidelines', 'Marketing Collateral'],
  },
];

const techStack = [
  'Adobe Premiere Pro',
  'Adobe After Effects',
  'DaVinci Resolve',
  'Blender',
  'GenAI Prompting',
  'Antigravity',
  'Microsoft 365',
  'Trello',
  'Basecamp',
  'Stitch',
  'Framer',
  'Figma',
  'Photoshop',
  'Illustrator',
  'Midjourney',
  'Spline',
];

function ServiceCard({ service, index }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.6,
        delay: 0.15 + index * 0.15,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        padding: '40px 0',
        borderTop: '1px solid var(--color-border)',
        display: 'flex',
        alignItems: 'flex-start',
        transition: 'background-color 0.3s ease',
        backgroundColor: isHovered ? 'var(--color-overlay, rgba(255,255,255,0.02))' : 'transparent',
        margin: '0 -24px',
        padding: '40px 24px',
        borderRadius: isHovered ? '8px' : '0',
      }}
      className="service-card"
    >
      {/* Number */}
      <span
        style={{
          fontFamily: "var(--font-heading, 'Inter Tight', sans-serif)",
          fontSize: '0.875rem',
          color: 'var(--color-text-muted, #ababab)',
          marginRight: '32px',
          flexShrink: 0,
          paddingTop: '6px',
        }}
        className="service-number"
      >
        {service.number}
      </span>

      {/* Title */}
      <h3
        style={{
          fontFamily: "var(--font-heading, 'Inter Tight', sans-serif)",
          fontSize: 'clamp(1.5rem, 3vw, 2rem)',
          fontWeight: 700,
          color: 'var(--color-text)',
          margin: 0,
          flex: '1 1 auto',
          minWidth: 0,
        }}
        className="service-title"
      >
        {service.title}
      </h3>

      {/* Items */}
      <ul
        style={{
          listStyle: 'none',
          margin: 0,
          padding: 0,
          textAlign: 'right',
          flexShrink: 0,
        }}
        className="service-items"
      >
        {service.items.map((item) => (
          <li
            key={item}
            style={{
              fontFamily: "var(--font-ui, 'Switzer', sans-serif)",
              fontSize: '0.9375rem',
              color: 'var(--color-text-muted)',
              lineHeight: 2,
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function Services() {
  return (
    <section
      id="services"
      style={{
        padding: '120px 64px',
        backgroundColor: 'var(--color-bg)',
        color: 'var(--color-text)',
        borderTop: '1px solid var(--color-border)',
      }}
    >
      {/* Section Label */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
        <div
          style={{
            width: '32px',
            height: '1px',
            backgroundColor: 'var(--color-text-muted)',
          }}
        />
        <span
          style={{
            fontFamily: "var(--font-ui, 'Switzer', sans-serif)",
            fontSize: '0.75rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--color-text-muted)',
          }}
        >
          Services
        </span>
      </div>

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{
          fontFamily: "var(--font-heading, 'Inter Tight', sans-serif)",
          fontSize: 'clamp(2rem, 4vw, 3.5rem)',
          fontWeight: 700,
          lineHeight: 1.1,
          margin: '16px 0 0 0',
          color: 'var(--color-text)',
        }}
      >
        What I Do
      </motion.h2>



      {/* Service Cards */}
      <div style={{ marginTop: '64px' }}>
        {services.map((service, index) => (
          <ServiceCard
            key={service.number}
            service={service}
            index={index}
          />
        ))}
        {/* Bottom border for last card */}
        <div style={{ borderTop: '1px solid var(--color-border)' }} />
      </div>

      {/* Tech Stack Pills */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          marginTop: '64px',
          justifyContent: 'center',
        }}
      >
        {techStack.map((tech, index) => (
          <motion.span
            key={tech}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{
              duration: 0.4,
              delay: index * 0.08,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            style={{
              fontFamily: "var(--font-ui, 'Switzer', sans-serif)",
              fontSize: '0.8125rem',
              color: 'var(--color-text-muted)',
              border: '1px solid var(--color-border)',
              borderRadius: '9999px',
              padding: '8px 20px',
              whiteSpace: 'nowrap',
            }}
          >
            {tech}
          </motion.span>
        ))}
      </div>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 768px) {
          #services {
            padding: 48px 24px !important;
          }
          .service-card {
            flex-direction: column !important;
            gap: 8px !important;
            margin: 0 !important;
            padding: 32px 0 !important;
          }
          .service-number {
            margin-right: 0 !important;
            margin-bottom: 4px !important;
            padding-top: 0 !important;
          }
          .service-items {
            text-align: left !important;
            margin-top: 16px !important;
          }
        }
      `}</style>
    </section>
  );
}

export default Services;
