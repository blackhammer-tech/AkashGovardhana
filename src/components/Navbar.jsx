import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNav = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const styles = {
    nav: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      height: 'var(--nav-height, 72px)',
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 32px',
      transition: 'background 0.4s ease, border-color 0.4s ease, backdrop-filter 0.4s ease',
      background: scrolled ? 'rgba(10,10,10,0.85)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--color-border, #2f2f2f)' : '1px solid transparent',
    },
    logo: {
      fontFamily: "var(--font-heading, 'Inter Tight'), sans-serif",
      fontWeight: 700,
      fontSize: '1.25rem',
      letterSpacing: '-0.02em',
      color: 'var(--color-text, #ffffff)',
      textDecoration: 'none',
      cursor: 'pointer',
    },
    desktopLinks: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    linkWrapper: {
      position: 'relative',
      padding: '4px 0',
      cursor: 'pointer',
    },
    link: {
      fontFamily: "var(--font-ui, 'Switzer'), sans-serif",
      fontWeight: 500,
      fontSize: '0.875rem',
      letterSpacing: '0.02em',
      textTransform: 'uppercase',
      color: 'var(--color-text-muted, #ababab)',
      textDecoration: 'none',
      transition: 'color 300ms ease',
      background: 'none',
      border: 'none',
      padding: 0,
      cursor: 'pointer',
    },
    dot: {
      color: 'var(--color-text-muted, #ababab)',
      opacity: 0.4,
      fontSize: '0.75rem',
      userSelect: 'none',
      padding: '0 6px',
    },
    right: {
      display: 'flex',
      alignItems: 'center',
      gap: '24px',
    },
    badge: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      border: '1px solid var(--color-border, #2f2f2f)',
      borderRadius: '9999px',
      padding: '6px 14px',
      fontSize: '0.75rem',
      fontFamily: "var(--font-ui, 'Switzer'), sans-serif",
      color: 'var(--color-text-muted, #ababab)',
      whiteSpace: 'nowrap',
    },
    greenDot: {
      width: 8,
      height: 8,
      borderRadius: '50%',
      backgroundColor: '#22c55e',
      flexShrink: 0,
    },
    hamburger: {
      display: 'none',
      flexDirection: 'column',
      justifyContent: 'center',
      gap: '5px',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: '4px',
      zIndex: 250,
    },
    hamburgerLine: {
      width: 24,
      height: 1.5,
      backgroundColor: 'var(--color-text, #ffffff)',
      borderRadius: 2,
      transition: 'transform 0.3s ease, opacity 0.3s ease',
    },
    overlay: {
      position: 'fixed',
      inset: 0,
      zIndex: 200,
      background: 'var(--color-bg, #0a0a0a)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '32px',
    },
    mobileLink: {
      fontFamily: "var(--font-heading, 'Inter Tight'), sans-serif",
      fontWeight: 600,
      fontSize: '2rem',
      letterSpacing: '-0.01em',
      color: 'var(--color-text, #ffffff)',
      textDecoration: 'none',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      textTransform: 'uppercase',
    },
  };

  const pulseKeyframes = `
    @keyframes pulse-green {
      0%, 100% { box-shadow: 0 0 0 0 rgba(34,197,94,0.5); }
      50% { box-shadow: 0 0 0 5px rgba(34,197,94,0); }
    }
    @media (max-width: 809px) {
      .kima-nav-desktop { display: none !important; }
      .kima-nav-badge { display: none !important; }
      .kima-nav-hamburger { display: flex !important; }
    }
    .kima-nav-link-wrap::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 1px;
      background: var(--color-text, #ffffff);
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 300ms ease;
    }
    .kima-nav-link-wrap:hover::after {
      transform: scaleX(1);
    }
    .kima-nav-link-wrap:hover .kima-nav-link {
      color: var(--color-text, #ffffff) !important;
    }
    @media (max-width: 809px) {
      .kima-navbar { padding: 0 20px !important; }
    }
  `;

  return (
    <>
      <style>{pulseKeyframes}</style>
      <motion.nav
        className="kima-navbar"
        style={styles.nav}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {/* Logo */}
        <a
          href="#"
          style={styles.logo}
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          Akash Govardhana
        </a>

        {/* Right cluster */}
        <div style={styles.right}>
          {/* Desktop nav links */}
          <div className="kima-nav-desktop" style={styles.desktopLinks}>
            {navLinks.map((link, i) => (
              <React.Fragment key={link.label}>
                {i > 0 && <span style={styles.dot}>·</span>}
                <span className="kima-nav-link-wrap" style={styles.linkWrapper}>
                  <button
                    className="kima-nav-link"
                    style={styles.link}
                    onClick={() => handleNav(link.href.replace('#', ''))}
                  >
                    {link.label}
                  </button>
                </span>
              </React.Fragment>
            ))}
          </div>

          {/* Available badge */}
          <div className="kima-nav-badge" style={styles.badge}>
            <span
              style={{
                ...styles.greenDot,
                animation: 'pulse-green 2s ease-in-out infinite',
              }}
            />
            <span>Available for work</span>
          </div>

          {/* Hamburger */}
          <button
            className="kima-nav-hamburger"
            style={styles.hamburger}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <span
              style={{
                ...styles.hamburgerLine,
                transform: menuOpen ? 'rotate(45deg) translateY(3.25px)' : 'none',
              }}
            />
            <span
              style={{
                ...styles.hamburgerLine,
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              style={{
                ...styles.hamburgerLine,
                transform: menuOpen ? 'rotate(-45deg) translateY(-3.25px)' : 'none',
              }}
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            style={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.label}
                style={styles.mobileLink}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
                onClick={() => handleNav(link.href.replace('#', ''))}
              >
                {link.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
