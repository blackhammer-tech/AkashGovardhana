import { useState } from 'react';
import { motion } from 'framer-motion';

function Footer() {
  const [backToTopHovered, setBackToTopHovered] = useState(false);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const textStyle = {
    fontFamily: 'var(--font-ui, "Switzer", sans-serif)',
    fontSize: '0.8125rem',
    color: 'var(--color-text-muted, #ababab)',
    lineHeight: 1.5,
  };

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      style={{
        padding: 'clamp(24px, 3vw, 32px) clamp(24px, 5vw, 64px)',
        borderTop: '1px solid var(--color-border, #2f2f2f)',
        background: 'var(--color-bg, #0a0a0a)',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
        }}
      >
        {/* Left — Copyright */}
        <span style={textStyle}>© 2026 Akash Govardhana</span>

        {/* Center — Tagline */}
        <span
          style={{
            ...textStyle,
            opacity: 0.6,
            textAlign: 'center',
          }}
        >
          Designed with purpose
        </span>

        {/* Right — Back to top */}
        <button
          onClick={handleScrollToTop}
          onMouseEnter={() => setBackToTopHovered(true)}
          onMouseLeave={() => setBackToTopHovered(false)}
          style={{
            ...textStyle,
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: '6px',
            padding: 0,
            color: backToTopHovered
              ? 'var(--color-text, #ffffff)'
              : 'var(--color-text-muted, #ababab)',
            transition: 'color 0.3s ease',
          }}
        >
          <span>Back to top</span>
          <span
            style={{
              display: 'inline-block',
              transform: backToTopHovered ? 'translateY(-2px)' : 'translateY(0)',
              transition: 'transform 0.3s ease',
              fontSize: '0.875rem',
            }}
          >
            ↑
          </span>
        </button>
      </div>

      {/* Mobile stacking via inline media-query workaround:
          The flex-wrap + gap handles graceful stacking. 
          Each child gets a min-width so they stack on narrow screens. */}
      <style>{`
        @media (max-width: 640px) {
          footer > div {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center;
          }
        }
      `}</style>
    </motion.footer>
  );
}

export default Footer;
