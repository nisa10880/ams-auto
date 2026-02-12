import { Wrench, Shield, Droplets, Zap, ArrowRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Services() {
  return (
    <section id="services" style={{ padding: '8rem 0', position: 'relative' }}>
      <div className="container">
        
        {/* Improved Header Alignment */}
        <div style={{ marginBottom: '4rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <span style={{ 
            color: 'var(--color-primary)', 
            fontWeight: '600', 
            letterSpacing: '0.15em', 
            fontSize: '0.9rem',
            textTransform: 'uppercase',
            marginBottom: '0.5rem',
            display: 'block'
          }}>
            Ce qu'on fait de mieux
          </span>
          <h2 className="section-title" style={{ margin: 0 }}>Nos Expertises</h2>
        </div>
        
        <div className="bento-grid">
          
          {/* Main Feature: Mechanics with Image Background */}
          <motion.div 
            className="bento-item-large"
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            style={{
              borderRadius: '16px',
              padding: '2.5rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              position: 'relative',
              overflow: 'hidden',
              background: '#000',
              minHeight: '400px'
            }}
          >
            {/* Background Image */}
            <div style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: 'url("/ams_mechanic_engine.png")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'brightness(0.6)',
              transition: 'transform 0.5s ease'
            }} className="bento-bg" />
            
            <div style={{ position: 'relative', zIndex: 2 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ background: 'var(--color-primary)', padding: '0.8rem', borderRadius: '8px' }}>
                  <Wrench size={24} color="white" />
                </div>
                <h3 style={{ fontSize: '1.8rem', margin: 0 }}>Mécanique de Précision</h3>
              </div>
              <p style={{ color: '#E5E7EB', fontSize: '1.05rem', lineHeight: '1.6', maxWidth: '90%', marginBottom: '1.5rem' }}>
                Diagnostic complet, distribution, freinage. On va au fond du problème.
              </p>
               <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
                 {["Distribution", "Freinage", "Moteur"].map(tag => (
                   <span key={tag} style={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(255,255,255,0.2)', padding: '0.4rem 0.8rem', borderRadius: '4px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Check size={12} /> {tag}
                   </span>
                 ))}
              </div>
            </div>
          </motion.div>

          {/* Quick Service - Standard Card with Texture */}
          <motion.div 
            className="glass-panel"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            style={{ 
              borderRadius: '16px', 
              padding: '2rem', 
              display: 'flex', 
              flexDirection: 'column', 
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Abstract Tire Tread / Mech Texture */}
            <div style={{
              position: 'absolute',
              top: '-50%',
              right: '-50%',
              width: '200%',
              height: '200%',
              backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 2px, transparent 2px, transparent 10px)',
              transform: 'rotate(15deg)',
              pointerEvents: 'none'
            }} />

            <div style={{ position: 'relative', zIndex: 2 }}>
              <Zap size={32} color="var(--color-primary)" style={{ marginBottom: '1.5rem' }} />
              <h3 style={{ fontSize: '1.4rem', marginBottom: '0.8rem' }}>Service Rapide 7/7</h3>
              <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.5' }}>
                Une urgence le dimanche ? On est là. Vidange, batterie, plaquettes... 
              </p>
            </div>
          </motion.div>

          {/* Detailing with Image Background */}
          <motion.div 
            className="glass-panel"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            style={{ 
              borderRadius: '16px', 
              padding: '2rem', 
              position: 'relative', 
              overflow: 'hidden',
              minHeight: '300px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end'
            }}
          >
             <div style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: 'url("/ams_detailing_polish.png")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'brightness(0.5)',
            }} />
            
            <div style={{ position: 'relative', zIndex: 2 }}>
              <Droplets size={32} color="#fff" style={{ marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>Detailing</h3>
              <p style={{ color: '#E5E7EB' }}>Lavage vapeur & Céramique.</p>
            </div>
          </motion.div>

          {/* Glass */}
          <motion.div 
            className="bento-item-large glass-panel"
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            style={{ 
              borderRadius: '16px', 
              padding: '3rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              border: '1px solid rgba(255,255,255,0.08)'
            }}
          >
            <div style={{ maxWidth: '500px' }}>
              <Shield size={40} color="var(--color-primary)" style={{ marginBottom: '1.5rem' }} />
              <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Pare-Brise & Optiques</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem', marginBottom: '2rem', lineHeight: '1.7' }}>
                Un impact ou une fissure ? On remplace votre pare-brise dans la journée. Franchise offerte selon assurance.
              </p>
              <a href="#contact" style={{ 
                display: 'inline-flex', 
                alignItems: 'center', 
                gap: '0.5rem', 
                color: 'var(--color-text)', 
                fontWeight: '600',
                padding: '0.8rem 1.5rem',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '4px',
                transition: 'all 0.3s'
              }} className="hover-btn">
                PRENDRE RDV <ArrowRight size={18} />
              </a>
            </div>
          </motion.div>

        </div>
      </div>
      <style>{`
        .bento-item-large:hover .bento-bg { transform: scale(1.05); }
        .hover-btn:hover { background: #fff; color: #000 !important; }
      `}</style>
    </section>
  );
}
