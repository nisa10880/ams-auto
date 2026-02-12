import { MapPin, Phone, Clock, Mail, Instagram, Facebook } from 'lucide-react';

export default function Contact() {
  return (
    <footer id="contact" style={{ 
      background: '#0a0a0a', 
      paddingTop: '6rem', 
      paddingBottom: '0', 
      borderTop: '1px solid rgba(255,255,255,0.05)',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <div className="container" style={{ marginBottom: '4rem' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '4rem',
        }}>
          {/* Info Side */}
          <div style={{ maxWidth: '600px' }}>
            <h2 style={{ 
              fontSize: '3rem', 
              marginBottom: '2rem',
              color: '#fff',
              fontFamily: 'var(--font-display)',
              textTransform: 'uppercase'
            }}>
              Nous Trouver
            </h2>
            
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', fontSize: '1.1rem' }}>
              Passez à l'atelier pour un diagnostic ou un devis gratuit.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              
              <div className="contact-row">
                <MapPin size={24} color="var(--color-primary)" />
                <div>
                  <span style={{ display: 'block', fontWeight: 'bold', color: '#fff' }}>Adresse</span>
                  <span>2 Avenue de la Concorde, 93380 Saint-Denis</span>
                </div>
              </div>

              <a href="tel:0614626298" className="contact-row link">
                <Phone size={24} color="var(--color-primary)" />
                <div>
                  <span style={{ display: 'block', fontWeight: 'bold', color: '#fff' }}>Atelier</span>
                  <span>06 14 62 62 98</span>
                </div>
              </a>
              
               <a href="tel:0644031026" className="contact-row link">
                <Phone size={24} color="var(--color-primary)" />
                <div>
                   <span style={{ display: 'block', fontWeight: 'bold', color: '#fff' }}>Bureau</span>
                   <span>06 44 03 10 26</span>
                </div>
              </a>

              <div className="contact-row">
                <Clock size={24} color="var(--color-primary)" />
                <div>
                  <span style={{ display: 'block', fontWeight: 'bold', color: '#fff' }}>Horaires</span>
                  <span>7j/7 : 10h00 - 19h00 (Fermé Vendredi 13h-15h)</span>
                </div>
              </div>

            </div>
          </div>
          
           {/* Socials / Extra */}
           <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
             <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: '#fff' }}>Réseaux</h3>
             <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--color-text)', textDecoration: 'none', fontSize: '1.2rem', padding: '1rem', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}>
               <Instagram color="#E1306C" size={28} />
               <span>Suivez nos story sur Instagram</span>
             </a>
           </div>

        </div>
      </div>

      {/* Full Width Map */}
      <div style={{ 
        width: '100%', 
        height: '450px', 
        filter: 'grayscale(100%) invert(92%) contrast(0.83)',
        borderTop: '1px solid rgba(255,255,255,0.1)'
      }}>
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2621.282845867623!2d2.355652576856565!3d48.928994771341775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66eb1bd2d6b3b%3A0xe0167bcba20de275!2sAMS%20AUTO!5e0!3m2!1sfr!2sfr!4v1707780000000!5m2!1sfr!2sfr" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      <div style={{ 
        background: '#050505',
        padding: '1.5rem 0', 
        textAlign: 'center',
        color: 'var(--color-text-muted)',
        fontSize: '0.85rem'
      }}>
        <p>&copy; {new Date().getFullYear()} AMS AUTO Saint-Denis. Tous droits réservés.</p>
      </div>
      
      <style>{`
        .contact-row {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          padding: 1rem;
          background: rgba(255,255,255,0.02);
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.05);
          transition: all 0.3s ease;
        }
        .contact-row.link:hover {
          background: rgba(255,255,255,0.05);
          border-color: var(--color-primary);
          transform: translateX(5px);
        }
        .link { text-decoration: none; color: inherit; }
      `}</style>
    </footer>
  );
}
