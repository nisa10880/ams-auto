import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown, Phone } from 'lucide-react';

const stagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15, delayChildren: 0.3 }
  }
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } }
};

const scaleIn = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] } }
};

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.6]);

  return (
    <div
      ref={containerRef}
      style={{
        height: '100vh',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Background with parallax + zoom */}
      <motion.div
        style={{
          position: 'absolute',
          inset: '-10%',
          backgroundImage: 'url("/ams_workshop_wide.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center 40%',
          y: bgY,
          scale: bgScale,
        }}
      />

      {/* Cinematic overlay layers */}
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: overlayOpacity,
          background: `
            linear-gradient(135deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.6) 70%, rgba(0,0,0,0.85) 100%),
            linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.1) 50%, rgba(18,18,18,1) 100%)
          `,
        }}
      />

      {/* Subtle red ambient glow */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '60%',
          height: '40%',
          background: 'radial-gradient(ellipse, rgba(230,57,70,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Content */}
      <motion.div
        className="container"
        variants={stagger}
        initial="hidden"
        animate="show"
        style={{
          position: 'relative',
          zIndex: 10,
          textAlign: 'center',
          width: '100%',
          padding: '0 1.5rem',
        }}
      >
        {/* Top accent line */}
        <motion.div
          variants={scaleIn}
          style={{
            width: '48px',
            height: '3px',
            background: '#E63946',
            margin: '0 auto 2rem',
            transformOrigin: 'center',
          }}
        />

        {/* Title */}
        <motion.h1
          variants={fadeUp}
          style={{
            fontSize: 'clamp(3.8rem, 9vw, 8rem)',
            fontWeight: '800',
            lineHeight: '0.85',
            textTransform: 'uppercase',
            marginBottom: '1.5rem',
            letterSpacing: '-0.04em',
            color: '#fff',
          }}
        >
          AMS{' '}
          <span
            style={{
              color: '#E63946',
              display: 'inline-block',
              textShadow: '0 0 60px rgba(230,57,70,0.3)',
            }}
          >
            AUTO
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={fadeUp}
          style={{
            fontSize: 'clamp(0.95rem, 1.8vw, 1.25rem)',
            color: 'rgba(255,255,255,0.6)',
            fontWeight: '400',
            fontFamily: 'Inter, sans-serif',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginBottom: '0.75rem',
            maxWidth: '600px',
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        >
          Votre m&eacute;canique, notre passion
        </motion.p>

        {/* Location */}
        <motion.p
          variants={fadeUp}
          style={{
            fontSize: 'clamp(0.8rem, 1.2vw, 0.95rem)',
            color: 'rgba(255,255,255,0.35)',
            fontFamily: 'Inter, sans-serif',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            marginBottom: '3rem',
          }}
        >
          Saint-Denis&ensp;&middot;&ensp;93
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          <motion.a
            href="tel:+33XXXXXXXXX"
            whileHover={{ scale: 1.03, boxShadow: '0 8px 30px rgba(230,57,70,0.35)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              padding: '1rem 2.2rem',
              fontSize: '0.9rem',
              fontWeight: '600',
              fontFamily: 'var(--font-display)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.75rem',
              textDecoration: 'none',
              borderRadius: '6px',
              background: '#E63946',
              color: '#fff',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              border: 'none',
              cursor: 'pointer',
              transition: 'box-shadow 0.3s ease',
            }}
          >
            <Phone size={16} strokeWidth={2.5} />
            Prendre RDV
          </motion.a>

          <motion.a
            href="#services"
            whileHover={{ scale: 1.03, backgroundColor: 'rgba(255,255,255,0.08)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              padding: '1rem 2.2rem',
              fontSize: '0.9rem',
              fontWeight: '500',
              fontFamily: 'var(--font-display)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.75rem',
              textDecoration: 'none',
              borderRadius: '6px',
              border: '1px solid rgba(255,255,255,0.15)',
              color: 'rgba(255,255,255,0.8)',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              backdropFilter: 'blur(8px)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
          >
            D&eacute;couvrir
            <ArrowRight size={16} strokeWidth={2} />
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          left: '50%',
          x: '-50%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          cursor: 'pointer',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span
          style={{
            fontSize: '0.6rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.25)',
            fontFamily: 'Inter, sans-serif',
          }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} color="rgba(255,255,255,0.25)" />
        </motion.div>
      </motion.div>

      {/* Bottom fade */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '120px',
          background: 'linear-gradient(to bottom, transparent, #121212)',
          pointerEvents: 'none',
          zIndex: 5,
        }}
      />
    </div>
  );
}
