import React from 'react';
import { motion } from 'framer-motion';

const headingWords = 'From raw concepts to polished final assets, I ensure your brand is seen exactly as you intend.'.split(' ');

const Hero = () => {
  const styles = {
    section: {
      display: 'flex',
      minHeight: 'calc(100vh - var(--nav-height, 72px))',
      width: '100%',
      overflow: 'hidden',
    },
    left: {
      width: '50%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: '64px',
      position: 'relative',
    },
    right: {
      width: '50%',
      position: 'relative',
      background: 'var(--color-surface, #121212)',
      overflow: 'hidden',
    },
    captionRow: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
    },
    captionLine: {
      width: 40,
      height: 1,
      backgroundColor: 'var(--color-border, #2f2f2f)',
      flexShrink: 0,
    },
    captionText: {
      fontFamily: "var(--font-ui, 'Switzer'), sans-serif",
      fontSize: '0.75rem',
      fontWeight: 500,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      color: 'var(--color-text-muted, #ababab)',
    },
    heading: {
      fontFamily: "var(--font-heading, 'Inter Tight'), sans-serif",
      fontSize: 'clamp(3rem, 5vw, 5.5rem)',
      fontWeight: 700,
      lineHeight: 1.05,
      letterSpacing: '-0.03em',
      color: 'var(--color-text, #ffffff)',
      marginTop: 24,
      display: 'flex',
      flexWrap: 'wrap',
      gap: '0 0.3em',
    },
    description: {
      fontFamily: "var(--font-body, 'Inter'), sans-serif",
      fontSize: '1.125rem',
      lineHeight: 1.6,
      color: 'var(--color-text-muted, #ababab)',
      maxWidth: 500,
      marginTop: 24,
    },
    ctaRow: {
      display: 'flex',
      alignItems: 'center',
      gap: '28px',
      marginTop: 40,
    },
    primaryBtn: {
      background: 'var(--color-text, #ffffff)',
      color: 'var(--color-bg, #0a0a0a)',
      padding: '14px 32px',
      borderRadius: '9999px',
      fontFamily: "var(--font-ui, 'Switzer'), sans-serif",
      fontWeight: 500,
      fontSize: '0.875rem',
      border: 'none',
      cursor: 'pointer',
      textDecoration: 'none',
      display: 'inline-block',
      letterSpacing: '0.01em',
    },
    textLink: {
      fontFamily: "var(--font-ui, 'Switzer'), sans-serif",
      fontWeight: 500,
      fontSize: '0.875rem',
      color: 'var(--color-text-muted, #ababab)',
      textDecoration: 'none',
      cursor: 'pointer',
      background: 'none',
      border: 'none',
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      transition: 'color 300ms ease',
    },

    image: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      filter: 'grayscale(20%)',
      transition: 'filter 0.6s ease',
      display: 'block',
    },
    imageOverlay: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: '20%',
      background: 'linear-gradient(to bottom, transparent, var(--color-bg, #0a0a0a))',
      pointerEvents: 'none',
    },
  };

  const mobileStyles = `
    @media (max-width: 809px) {
      .kima-hero-section {
        flex-direction: column !important;
        min-height: auto !important;
      }
      .kima-hero-left {
        width: 100% !important;
        padding: 24px !important;
        min-height: calc(100vh - var(--nav-height, 72px) - 50vh);
      }
      .kima-hero-right {
        width: 100% !important;
        height: 50vh !important;
      }

    }
    .kima-hero-image:hover {
      filter: grayscale(0%) !important;
    }
    .kima-hero-text-link:hover {
      color: var(--color-text, #ffffff) !important;
    }
  `;

  return (
    <>
      <style>{mobileStyles}</style>
      <section className="kima-hero-section" style={styles.section}>
        {/* LEFT SIDE */}
        <div className="kima-hero-left" style={styles.left}>
          {/* Caption */}
          <div style={styles.captionRow}>
            <motion.div
              style={styles.captionLine}
              initial={{ scaleX: 0, originX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            />
            <motion.span
              style={styles.captionText}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              CREATIVE DIRECTOR
            </motion.span>
          </div>

          {/* Heading – per-word stagger */}
          <div style={styles.heading}>
            {headingWords.map((word, i) => (
              <motion.span
                key={i}
                style={{ display: 'inline-block' }}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.6,
                  delay: 0.4 + i * 0.08,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
              >
                {word}
              </motion.span>
            ))}
          </div>

          {/* Description */}
          <motion.p
            style={styles.description}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8, ease: 'easeOut' }}
          >
            Translating brand vision into actionable strategy across visual identities, multimedia production, and engaging ad campaigns.
          </motion.p>

          {/* CTA row */}
          <motion.div
            style={styles.ctaRow}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.0, ease: 'easeOut' }}
          >
            <motion.button
              style={styles.primaryBtn}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() =>
                document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              View Work
            </motion.button>
            <button
              className="kima-hero-text-link"
              style={styles.textLink}
              onClick={() =>
                document
                  .getElementById('contact')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              Get in Touch <span aria-hidden="true">→</span>
            </button>
          </motion.div>


        </div>

        {/* RIGHT SIDE */}
        <motion.div
          className="kima-hero-right"
          style={styles.right}
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <img
            className="kima-hero-image"
            src="/images/portrait.jpg"
            alt="Portrait"
            style={styles.image}
          />
          <div style={styles.imageOverlay} />
        </motion.div>
      </section>
    </>
  );
};

export default Hero;
