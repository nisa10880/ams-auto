import { useState, useEffect, useCallback } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'ACCUEIL', href: '#home' },
  { name: 'SERVICES', href: '#services' },
  { name: 'RÉALISATIONS', href: '#gallery' },
  { name: 'CONTACT', href: '#contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Scroll spy: detect which section is in view
      const sections = navLinks.map(l => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) {
            setActiveSection('#' + sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMenuOpen]);

  const handleNavClick = useCallback((e, href) => {
    e.preventDefault();
    setIsMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        backgroundColor: isScrolled ? 'rgba(10, 10, 10, 0.85)' : 'transparent',
        borderBottom: isScrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
        padding: isScrolled ? '0.7rem 0' : '1.5rem 0',
        backdropFilter: isScrolled ? 'blur(24px)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(24px)' : 'none',
      }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          style={{
            fontSize: '1.8rem',
            fontWeight: '800',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            fontFamily: 'var(--font-display)',
            letterSpacing: '-0.03em',
            textDecoration: 'none',
          }}
        >
          <span style={{ color: '#fff' }}>AMS</span>
          <span style={{
            color: 'var(--color-primary)',
            position: 'relative',
          }}>
            AUTO
            <span style={{
              position: 'absolute',
              bottom: '-2px',
              left: 0,
              width: '100%',
              height: '2px',
              background: 'var(--color-primary)',
              borderRadius: '1px',
              opacity: 0.6,
            }} />
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="desktop-nav" style={{ display: 'none', gap: '2rem', alignItems: 'center' }}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`nav-link ${activeSection === link.href ? 'nav-link--active' : ''}`}
              style={{
                fontSize: '0.85rem',
                fontWeight: '600',
                letterSpacing: '0.08em',
                position: 'relative',
                padding: '0.4rem 0',
              }}
            >
              {link.name}
            </a>
          ))}

          {/* CTA Button */}
          <a
            href="tel:0614626298"
            className="btn-primary nav-cta"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              textDecoration: 'none',
              padding: '0.65rem 1.4rem',
              borderRadius: '999px',
              fontSize: '0.85rem',
              marginLeft: '0.5rem',
            }}
          >
            <Phone size={15} strokeWidth={2.5} />
            <span>06 14 62 62 98</span>
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <motion.button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="mobile-menu-btn"
          whileTap={{ scale: 0.9 }}
          style={{
            background: 'transparent',
            color: '#fff',
            padding: '0.5rem',
            border: 'none',
            display: 'block',
            cursor: 'pointer',
            zIndex: 110,
            position: 'relative',
          }}
          aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        >
          <AnimatePresence mode="wait">
            {isMenuOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X size={26} />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Menu size={26} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(10, 10, 10, 0.97)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '0.5rem',
              zIndex: 100,
            }}
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{
                  delay: 0.05 + i * 0.07,
                  duration: 0.35,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                style={{
                  fontSize: 'clamp(1.6rem, 5vw, 2.2rem)',
                  fontWeight: '700',
                  fontFamily: 'var(--font-display)',
                  color: activeSection === link.href ? 'var(--color-primary)' : '#fff',
                  textDecoration: 'none',
                  padding: '0.8rem 1.5rem',
                  position: 'relative',
                  letterSpacing: '0.02em',
                }}
                className="mobile-nav-link"
              >
                {activeSection === link.href && (
                  <motion.span
                    layoutId="mobile-active"
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: '3px',
                      height: '60%',
                      background: 'var(--color-primary)',
                      borderRadius: '2px',
                    }}
                  />
                )}
                {link.name}
              </motion.a>
            ))}

            <motion.a
              href="tel:0614626298"
              className="btn-primary"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{
                delay: 0.05 + navLinks.length * 0.07,
                duration: 0.35,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '1rem 2rem',
                fontSize: '1.1rem',
                marginTop: '2rem',
                textDecoration: 'none',
                borderRadius: '999px',
              }}
            >
              <Phone size={20} strokeWidth={2.5} />
              <span>Appeler maintenant</span>
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (min-width: 768px) {
          .desktop-nav { display: flex !important; }
          .mobile-menu-btn { display: none !important; }
        }

        .nav-link {
          color: rgba(255, 255, 255, 0.6);
          text-decoration: none;
          transition: color 0.3s ease;
        }
        .nav-link:hover {
          color: #fff !important;
        }
        .nav-link--active {
          color: #fff !important;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--color-primary);
          border-radius: 1px;
          transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .nav-link:hover::after,
        .nav-link--active::after {
          width: 100%;
        }

        .nav-cta {
          position: relative;
          overflow: hidden;
        }
        .nav-cta::before {
          content: '';
          position: absolute;
          inset: -1px;
          border-radius: inherit;
          padding: 1px;
          background: linear-gradient(135deg, var(--color-primary), transparent 60%);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          opacity: 0;
          transition: opacity 0.3s;
        }
        .nav-cta:hover::before {
          opacity: 1;
        }

        .mobile-nav-link {
          transition: color 0.2s ease;
        }
        .mobile-nav-link:hover {
          color: var(--color-primary) !important;
        }
      `}</style>
    </header>
  );
}
