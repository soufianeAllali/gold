import { motion } from 'framer-motion';
import { ArrowRight, CalendarDays, Gem, ShieldCheck } from 'lucide-react';
import { scrollToSection } from '../../utils/scrollToSection';

export default function Hero() {
  return (
    <section id="accueil" className="hero">
      <div className="hero-background" aria-hidden="true" />
      <div className="hero-overlay" aria-hidden="true" />

      <div className="hero-content">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 42 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        >
          <span className="eyebrow">
            <Gem size={17} />
            Joaillerie de luxe à Casablanca
          </span>
          <h1>Diamants naturels, or précieux, émotions éternelles.</h1>
          <p>
            Maison Vitchi réimagine la bijouterie marocaine avec une expérience plus intime, plus
            lumineuse et plus exigeante. Des bagues, colliers, bracelets et boucles d'oreilles choisis
            pour célébrer les moments qui ne se répètent pas.
          </p>

          <div className="hero-actions">
            <button className="primary-button" onClick={() => scrollToSection('bijoux')}>
              Découvrir les bijoux
              <ArrowRight size={18} />
            </button>
            <button className="secondary-button" onClick={() => scrollToSection('contact')}>
              Réserver un conseil privé
              <CalendarDays size={18} />
            </button>
          </div>
        </motion.div>

        <motion.aside
          className="hero-card"
          initial={{ opacity: 0, x: 42 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
        >
          <span>Maison de confiance</span>
          <strong>50 ans d'expertise</strong>
          <p>
            Diamants certifiés, or 18 carats, emballage prestige et accompagnement personnalisé avant
            chaque achat.
          </p>
          <div className="hero-card-proof">
            <ShieldCheck size={19} />
            Certificat d'authenticité sur chaque pièce
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
