import React, { useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const projects = [
  { title: 'KSTDC Corporate Film', category: 'Director', year: '2021', image: '/images/KSTDC.png', video: '/videos/2021-04-07_KSTDC_Final-Edit.mp4' },
  { title: 'Purvanakara - The Sparkle Of Togetherness', category: 'Associate Director', year: '2024', image: '/images/Purvanakara.png', video: '/videos/The sparkle of togetherness-(1072p24).mp4' },
  { title: 'Gufha Restaurant - TVC', category: 'Producer', year: '2024', image: '/images/Gufha.png', video: '/videos/Gufha Restaurant TV Commercial-(1080p25).mp4' },
  { title: 'Kyndryl India - Diversity & Inclusion', category: 'Director', year: '2023', image: '/images/KENDRYL.png', video: '/videos/Kyndryl India on Diversity & Inclusion-(1080p25).mp4' },
  { title: 'Reva University TVC', category: 'Director', year: '2019', image: '/images/REVA.png', video: '/videos/REVA UNIVERSITY TV Commercial (TVC)-(1080p25).mp4' },
];

function ProjectCard({ project, index, onClick }) {
  const isFirst = index === 0;
  const [hovered, setHovered] = React.useState(false);

  const cardStyle = {
    position: 'relative',
    overflow: 'hidden',
    borderRadius: '16px',
    cursor: 'pointer',
    gridColumn: isFirst ? '1 / -1' : undefined,
    height: isFirst ? '500px' : '420px',
    transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
    transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  };

  const isPurvanakara = project.title.includes('Purvanakara');
  const isKyndryl = project.title.includes('Kyndryl');
  
  let baseScale = 1;
  let hoverScale = 1.05;
  
  if (isPurvanakara) {
    baseScale = 1.15;
    hoverScale = 1.2;
  } else if (isKyndryl) {
    baseScale = 1.1;
    hoverScale = 1.15;
  }

  const imageStyle = {
    objectFit: 'cover',
    width: '100%',
    height: '100%',
    display: 'block',
    transform: hovered ? `scale(${hoverScale})` : `scale(${baseScale})`,
    transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
  };

  const overlayStyle = {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    background: hovered
      ? 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 60%, transparent 100%)'
      : 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)',
    padding: '32px',
    transition: 'background 0.4s ease',
  };

  const titleStyle = {
    fontFamily: "'Inter Tight', sans-serif",
    fontSize: isFirst ? '2rem' : '1.5rem',
    fontWeight: 700,
    color: '#fff',
    margin: 0,
    lineHeight: 1.2,
  };

  const metaStyle = {
    fontFamily: "'Switzer', sans-serif",
    fontSize: '0.8125rem',
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: '8px',
  };

  const arrowStyle = {
    position: 'absolute',
    top: '24px',
    right: '24px',
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    background: 'rgba(255, 255, 255, 0.15)',
    backdropFilter: 'blur(8px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    fontSize: '1.125rem',
    opacity: hovered ? 1 : 0,
    transform: hovered ? 'translate(0, 0)' : 'translate(-8px, 8px)',
    transition: 'opacity 0.3s ease, transform 0.3s ease',
  };

  return (
    <motion.div
      initial={{ y: 40, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      style={cardStyle}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img src={project.image} alt={project.title} style={imageStyle} />
      <div style={arrowStyle}>→</div>
      <div style={overlayStyle}>
        <h3 style={titleStyle}>{project.title}</h3>
        <p style={metaStyle}>
          {project.category} · {project.year}
        </p>
      </div>
    </motion.div>
  );
}

function VideoModal({ project, onClose }) {
  if (!project) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.9)',
        backdropFilter: 'blur(10px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
      }}
      onClick={onClose}
    >
      <button
        onClick={onClose}
        style={{
          position: 'absolute',
          top: '32px',
          right: '32px',
          background: 'rgba(255, 255, 255, 0.1)',
          border: 'none',
          color: '#fff',
          fontFamily: "'Inter Tight', sans-serif",
          fontSize: '1rem',
          padding: '12px 24px',
          borderRadius: '99px',
          cursor: 'pointer',
          zIndex: 10000,
          backdropFilter: 'blur(4px)',
          transition: 'background 0.3s ease',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)')}
        onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)')}
      >
        Close
      </button>

      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        style={{
          width: '100%',
          maxWidth: '1200px',
          aspectRatio: '16/9',
          background: '#000',
          borderRadius: '16px',
          overflow: 'hidden',
          boxShadow: '0 24px 64px rgba(0, 0, 0, 0.5)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <video
          src={project.video}
          controls
          autoPlay
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
      </motion.div>
    </motion.div>
  );
}

function Projects() {
  const [activeProject, setActiveProject] = React.useState(null);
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

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '24px',
    marginTop: '64px',
  };

  const mobileBreak = typeof window !== 'undefined' && window.innerWidth <= 768;

  const responsiveGridStyle = {
    ...gridStyle,
    ...(mobileBreak
      ? { gridTemplateColumns: '1fr' }
      : {}),
  };

  const responsiveSectionStyle = {
    ...sectionStyle,
    ...(mobileBreak ? { padding: '80px 20px' } : {}),
  };

  return (
    <section id="work" style={responsiveSectionStyle}>
      <div style={labelContainerStyle}>
        <div style={labelLineStyle} />
        <p style={labelStyle}>Selected Work</p>
      </div>
      <h2 style={headingStyle}>Featured Projects</h2>
      <div
        style={responsiveGridStyle}
      >
        {projects.map((project, i) => {
          const cardOverrides = mobileBreak
            ? { gridColumn: undefined, height: '300px' }
            : {};
          return (
            <ProjectCard key={project.title} project={project} index={mobileBreak ? -1 : i} onClick={() => setActiveProject(project)} />
          );
        })}
      </div>

      <AnimatePresence>
        {activeProject && (
          <VideoModal project={activeProject} onClose={() => setActiveProject(null)} />
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          #work {
            padding: 80px 20px !important;
          }
          #work > div:last-child {
            grid-template-columns: 1fr !important;
          }
          #work > div:last-child > div {
            grid-column: 1 / -1 !important;
            height: 300px !important;
          }
        }
      `}</style>
    </section>
  );
}

export default Projects;
