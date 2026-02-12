import { motion } from 'framer-motion';
import { Check, Gauge, MousePointerClick, Zap, Armchair, Layers, Star, Sun, Info, Wrench } from 'lucide-react';

export default function Tarifs() {
  const basicFeatures = [
    "Nettoyage plastique intérieur",
    "Carrosserie",
    "Dépoussiérage",
    "Aspirateur",
    "Lavage jantes",
    "Nettoyage vitres"
  ];

  const premiumFeatures = [
    "Nettoyage plastique intérieur",
    "Carrosserie",
    "Dépoussiérage",
    "Aspirateur",
    "Lavage jantes",
    "Nettoyage vitres",
    "Shampooing (tapis et sièges)",
    "Traitement des taches",
    "Brillance pneu",
    "Pression des pneus"
  ];

  const alaCarteItems = [
    { name: "Shampoing siège (tissu)", price: "10€", icon: <Armchair size={18} /> },
    { name: "Les 4 tapis", price: "10€", icon: <Layers size={18} /> },
    { name: "Entretien du cuir", price: "30€ - 60€", note: "selon le véhicule", icon: <Star size={18} /> },
    { name: "Rénovation phares", price: "20€", icon: <Sun size={18} /> },
    { name: "Réparation pneu", price: "10€", icon: <Wrench size={18} /> },
    { name: "Toit intérieur", price: "15€", icon: <Layers size={18} /> },
  ];

  return (
    <section id="tarifs" style={{ padding: '6rem 0', background: 'var(--color-bg)', position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', marginBottom: '4rem' }}>
          <h2 className="section-title" style={{ textAlign: 'left', margin: 0, fontSize: '3.5rem', fontFamily: 'var(--font-display)', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--color-primary)' }}>
            TARIFS
          </h2>
           <div style={{ width: '100px', height: '6px', background: '#fff', marginTop: '0.5rem', clipPath: 'polygon(0 0, 100% 0, 90% 100%, 0% 100%)' }} />
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
          gap: '2rem',
          marginBottom: '4rem'
        }}>
          
          {/* Basic Card */}
          <PricingCard 
            title="Intérieur + extérieur" 
            label="Basic"
            price="40€" 
            features={basicFeatures}
            icon={<Gauge size={32} color="#000" />}
            accentColor="#ffc107" // Amber/Yellow
            note="10€ supplémentaires pour les véhicules très sale."
          />

          {/* Premium Card */}
          <PricingCard 
            title="Intérieur + extérieur" 
            label="Premium"
            price="70€" 
            features={premiumFeatures}
            icon={<Gauge size={32} color="#000" />}
            accentColor="var(--color-primary)" // Red
            isPremium={true}
            note="10€ supplémentaires pour les véhicules très sale."
          />

          {/* A la carte Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ 
              background: 'linear-gradient(145deg, #1a1a1a 0%, #0a0a0a 100%)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '16px',
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <div style={{ 
              position: 'absolute', 
              top: 0, 
              left: 0, 
              width: '100%', 
              height: '4px', 
              background: '#ffc107' 
            }} />
             
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
               <div style={{ 
                 background: '#ffc107', 
                 padding: '0.75rem', 
                 borderRadius: '12px',
                 color: '#000',
                 display: 'flex', alignItems: 'center', justifyContent: 'center'
               }}>
                 <MousePointerClick size={32} />
               </div>
               <div>
                 <span style={{ 
                   fontSize: '0.8rem', 
                   textTransform: 'uppercase', 
                   letterSpacing: '1px',
                   color: '#ffc107',
                   fontWeight: 'bold',
                   border: '1px solid #ffc107',
                   padding: '0.2rem 0.5rem',
                   borderRadius: '4px',
                   marginBottom: '0.25rem',
                   display: 'inline-block'
                 }}>
                   Nettoyage
                 </span>
                 <h3 style={{ fontSize: '1.75rem', margin: 0, lineHeight: 1 }}>A la carte</h3>
               </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {alaCarteItems.map((item, idx) => (
                <div key={idx} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '1rem', 
                  paddingBottom: '0.75rem',
                  borderBottom: idx !== alaCarteItems.length -1 ? '1px solid rgba(255,255,255,0.05)' : 'none'
                }}>
                  <div style={{ color: '#888' }}>{item.icon}</div>
                  <div style={{ flex: 1 }}>
                     <div style={{ fontWeight: '500' }}>{item.name}</div>
                     {item.note && <div style={{ fontSize: '0.75rem', color: '#666' }}>{item.note}</div>}
                  </div>
                  <div style={{ fontWeight: 'bold', color: '#ffc107' }}>{item.price}</div>
                </div>
              ))}
            </div>

          </motion.div>

        </div>


      </div>
      <style>{`
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.7); }
          70% { box-shadow: 0 0 0 10px rgba(255, 255, 255, 0); }
          100% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0); }
        }
      `}</style>
    </section>
  );
}

function PricingCard({ title, label, price, features, icon, accentColor, isPremium = false, note }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      style={{ 
        background: isPremium 
          ? 'linear-gradient(145deg, #2a0a0a 0%, #000 100%)' 
          : 'linear-gradient(145deg, #1a1a1a 0%, #0a0a0a 100%)',
        border: `1px solid ${isPremium ? 'var(--color-primary)' : 'rgba(255,255,255,0.1)'}`,
        borderRadius: '16px',
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
        translate: isPremium ? '0 -10px' : '0'
      }}
    >
      {isPremium && (
        <div style={{
          position: 'absolute',
          top: '20px',
          right: '-30px',
          background: 'var(--color-primary)',
          color: '#fff',
          padding: '5px 40px',
          transform: 'rotate(45deg)',
          fontSize: '0.8rem',
          fontWeight: 'bold',
          boxShadow: '0 2px 10px rgba(0,0,0,0.5)'
        }}>
          POPULAIRE
        </div>
      )}

      {/* Top Border Accent */}
      <div style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        width: '100%', 
        height: '4px', 
        background: accentColor 
      }} />

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ 
          background: accentColor, 
          padding: '0.75rem', 
          borderRadius: '12px',
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          {icon}
        </div>
        <div>
          <span style={{ 
            fontSize: '0.8rem', 
            textTransform: 'uppercase', 
            letterSpacing: '1px',
            color: accentColor,
            fontWeight: 'bold',
            border: `1px solid ${accentColor}`,
            padding: '0.2rem 0.5rem',
            borderRadius: '4px',
            marginBottom: '0.25rem',
            display: 'inline-block'
          }}>
            {label}
          </span>
          <h3 style={{ fontSize: '1.25rem', margin: 0, lineHeight: 1.2 }}>{title}</h3>
          <p style={{ fontSize: '0.75rem', color: '#666', margin: '0.25rem 0 0 0' }}>Tous types de véhicule</p>
        </div>
      </div>

      {/* Price */}
      <div style={{ 
        background: '#fff', 
        color: '#000', 
        borderRadius: '8px',
        padding: '0.5rem 1rem',
        fontSize: '2rem',
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: '2rem',
        alignSelf: 'flex-start',
        boxShadow: `0 4px 15px ${isPremium ? 'rgba(220, 38, 38, 0.4)' : 'rgba(255,255,255,0.1)'}`
      }}>
        {price}
      </div>

      {/* Features */}
      <ul style={{ 
        listStyle: 'none', 
        padding: 0, 
        margin: 0, 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '0.75rem',
        flex: 1
      }}>
        {features.map((feature, idx) => (
          <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.95rem', color: '#ddd' }}>
            <div style={{ 
              background: isPremium ? 'rgba(220, 38, 38, 0.2)' : 'rgba(255,255,255,0.1)', 
              borderRadius: '50%', 
              padding: '2px',
              marginTop: '2px'
            }}>
              <Check size={12} color={isPremium ? 'var(--color-primary)' : '#fff'} strokeWidth={3} />
            </div>
            {feature}
          </li>
        ))}
      </ul>

      {note && (
        <div style={{ 
          marginTop: '2rem', 
          padding: '0.75rem', 
          background: 'rgba(255,255,255,0.03)', 
          borderRadius: '8px',
          fontSize: '0.8rem',
          color: '#888',
          display: 'flex',
          gap: '0.5rem'
        }}>
          <Info size={16} style={{ flexShrink: 0 }} />
          {note}
        </div>
      )}
      
    </motion.div>
  );
}
