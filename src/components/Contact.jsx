import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';



function Contact() {
  return (
    <section
      id="contact"
      style={{
        padding: 'clamp(80px, 10vw, 160px) clamp(24px, 5vw, 64px)',
        borderTop: '1px solid var(--color-border, #2f2f2f)',
        background: 'var(--color-bg, #0a0a0a)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative rotating symbol */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: '200px',
          lineHeight: 1,
          color: 'var(--color-text, #ffffff)',
          opacity: 0.03,
          pointerEvents: 'none',
          userSelect: 'none',
          fontFamily: 'var(--font-heading, "Inter Tight", sans-serif)',
        }}
      >
        ✦
      </motion.div>

      {/* Section label */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6 }}
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '16px',
          marginBottom: '48px',
        }}
      >
        <span
          style={{
            display: 'block',
            width: '40px',
            height: '1px',
            background: 'var(--color-border, #2f2f2f)',
          }}
        />
        <span
          style={{
            fontFamily: 'var(--font-ui, "Switzer", sans-serif)',
            fontSize: '0.75rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--color-text-muted, #ababab)',
          }}
        >
          Get in Touch
        </span>
        <span
          style={{
            display: 'block',
            width: '40px',
            height: '1px',
            background: 'var(--color-border, #2f2f2f)',
          }}
        />
      </motion.div>

      {/* Large heading */}
      <div
        style={{
          textAlign: 'center',
          marginBottom: '24px',
        }}
      >
        {["Let's work", 'together'].map((word, i) => (
          <div key={i} style={{ overflow: 'hidden' }}>
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.8,
                delay: i * 0.1,
                ease: [0.215, 0.61, 0.355, 1],
              }}
              style={{
                fontFamily: 'var(--font-heading, "Inter Tight", sans-serif)',
                fontSize: 'clamp(3rem, 8vw, 6rem)',
                fontWeight: 700,
                lineHeight: 1.1,
                color: 'var(--color-text, #ffffff)',
                letterSpacing: '-0.02em',
              }}
            >
              {word}
            </motion.div>
          </div>
        ))}
      </div>



      {/* Email link */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6, delay: 0.5 }}
        style={{
          textAlign: 'center',
          marginTop: '40px',
        }}
      >
        <motion.a
          href="mailto:akashgovardhana@gmail.com"
          whileHover="hover"
          style={{
            fontFamily: 'var(--font-heading, "Inter Tight", sans-serif)',
            fontSize: 'clamp(1.25rem, 3vw, 1.75rem)',
            fontWeight: 500,
            color: 'var(--color-text, #ffffff)',
            textDecoration: 'none',
            position: 'relative',
            display: 'inline-block',
            paddingBottom: '4px',
          }}
        >
          akashgovardhana@gmail.com
          <motion.span
            variants={{
              hover: { scaleX: 1 },
            }}
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: '100%',
              height: '1px',
              background: 'var(--color-text, #ffffff)',
              transformOrigin: 'left',
              scaleX: 0,
            }}
            transition={{ duration: 0.3, ease: [0.215, 0.61, 0.355, 1] }}
          />
        </motion.a>
      </motion.div>


    </section>
  );
}

export default Contact;
