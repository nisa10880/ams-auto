import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Star, User, Quote } from 'lucide-react';

export default function Reviews() {
  const reviews = [
    {
      name: "Jean-Marc D.",
      rating: 5,
      text: "Honnêtement ? Le meilleur garage du coin. J'avais un bruit bizarre sur ma Golf, ils ont trouvé direct. Pas d'arnaque, prix clair.",
      date: "Il y a 2 semaines"
    },
    {
      name: "Sophie Laurent",
      rating: 5,
      text: "Accueil au top ! J'ai fait un lavage complet + polish, ma voiture est ressortie comme neuve. L'équipe est super sympa.",
      date: "Il y a 1 mois"
    },
    {
      name: "Karim B.",
      rating: 5,
      text: "Enfin des mécanos sérieux. Ils te montrent la pièce changée, ils t'expliquent tout. Je recommande les yeux fermés.",
      date: "Il y a 3 mois"
    },
    {
      name: "Alexandre P.",
      rating: 5,
      text: "Ouvert le dimanche, ça m'a sauvé la vie pour une batterie à plat avant un départ en vacances. Merci les gars !",
      date: "Il y a 4 mois"
    }
  ];

  return (
    <section id="reviews" style={{ padding: '8rem 0', position: 'relative', overflow: 'hidden' }}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '5rem' }}
        >
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <Star fill="#E63946" stroke="none" size={24} />
            <Star fill="#E63946" stroke="none" size={24} />
            <Star fill="#E63946" stroke="none" size={24} />
            <Star fill="#E63946" stroke="none" size={24} />
            <Star fill="#E63946" stroke="none" size={24} />
          </div>
          <h2 className="section-title" style={{ marginBottom: '1rem' }}>Ils nous font confiance</h2>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem', fontSize: '1.2rem', color: 'var(--color-text-muted)' }}>
            <span>Note moyenne de <strong>5.0/5</strong> sur</span>
            <span style={{ fontWeight: 'bold' }}>
              <span style={{ color: '#4285F4' }}>G</span>
              <span style={{ color: '#EA4335' }}>o</span>
              <span style={{ color: '#FBBC05' }}>o</span>
              <span style={{ color: '#4285F4' }}>g</span>
              <span style={{ color: '#34A853' }}>l</span>
              <span style={{ color: '#EA4335' }}>e</span>
            </span>
          </div>
        </motion.div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '2rem' 
        }}>
          {reviews.map((review, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-panel"
              style={{
                borderRadius: '16px',
                padding: '2rem',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem'
              }}
            >
              <Quote size={40} style={{ position: 'absolute', top: '1rem', right: '1rem', opacity: 0.1, color: '#fff' }} />
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: '50%', 
                  background: 'linear-gradient(135deg, #333, #111)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff'
                }}>
                  <User size={20} />
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: '1rem' }}>{review.name}</h4>
                  <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{review.date}</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 2 }}>
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={14} fill="#E63946" stroke="none" />
                ))}
              </div>

              <p style={{ fontStyle: 'italic', color: '#ddd', lineHeight: '1.6' }}>
                "{review.text}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
