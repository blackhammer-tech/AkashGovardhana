import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { number: '8+', label: 'Years of Experience' },
  { number: '30+', label: 'Clients Worldwide' },
  { number: '100+', label: 'Projects Delivered' },
  { number: '90%', label: 'Client Satisfaction' },
];

function About() {
  return (
    <section
      id="about"
      style={{
        padding: '120px 64px',
        backgroundColor: 'var(--color-bg)',
        color: 'var(--color-text)',
      }}
    >
      {/* Section Label */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '48px' }}>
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
          About
        </span>
      </div>

      {/* Main Content - 2 Columns */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '3fr 2fr',
          gap: '64px',
          alignItems: 'start',
        }}
      >
        {/* LEFT: Bio */}
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{
              fontFamily: "var(--font-heading, 'Inter Tight', sans-serif)",
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              fontWeight: 700,
              lineHeight: 1.1,
              margin: 0,
              color: 'var(--color-text)',
            }}
          >
            I'm Akash Govardhana
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{
              fontFamily: "var(--font-body, 'Inter', sans-serif)",
              fontSize: '1.125rem',
              color: 'var(--color-text-muted)',
              lineHeight: 1.8,
              marginTop: '24px',
              marginBottom: 0,
            }}
          >
            A Bangalore-based Creative Director and founder of Krama, with 8+ years of experience shaping brand visuals and digital experiences. My foundation is built on producing high-level work for the world's largest post-production and distribution studios, giving me a unique edge in project management and large-scale media execution.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{
              fontFamily: "var(--font-body, 'Inter', sans-serif)",
              fontSize: '1.125rem',
              color: 'var(--color-text-muted)',
              lineHeight: 1.8,
              marginTop: '16px',
              marginBottom: 0,
            }}
          >
            Driven by narrative clarity and strategic thinking, I bridge the gap between creative vision and production reality. When I'm not directing brand ecosystems, I'm exploring narratives as a hobbyist filmmaker and story writer.
          </motion.p>
        </div>

        {/* RIGHT: Stats Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '16px',
          }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.6,
                delay: 0.2 + index * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              style={{
                padding: '32px',
                border: '1px solid var(--color-border)',
                borderRadius: '16px',
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-heading, 'Inter Tight', sans-serif)",
                  fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
                  fontWeight: 700,
                  color: 'var(--color-text)',
                  lineHeight: 1,
                }}
              >
                {stat.number}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-ui, 'Switzer', sans-serif)",
                  fontSize: '0.875rem',
                  color: 'var(--color-text-muted)',
                  marginTop: '8px',
                }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 768px) {
          #about {
            padding: 48px 24px !important;
          }
          #about > div:last-of-type {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </section>
  );
}

export default About;
