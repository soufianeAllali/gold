import { motion } from 'framer-motion';
import { Award, Gem } from 'lucide-react';
import { storyStats } from '../../data/siteData';
import { scrollToSection } from '../../utils/scrollToSection';

export default function BrandStory() {
  return (
    <section id="histoire" className="brand-story">
      <div className="section-shell story-grid">
        <motion.div
          className="story-media"
          initial={{ opacity: 0, x: -34 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
        >
          <img
            src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=1200&q=92"
            alt="Sélection de bagues en diamant dans un écrin de joaillerie"
          />
          <div className="story-seal">
            <Gem size={22} />
            <span>Maison de confiance</span>
          </div>
        </motion.div>

        <motion.div
          className="story-copy"
          initial={{ opacity: 0, x: 34 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
        >
          <span className="eyebrow">
            <Award size={17} />
            Notre Histoire
          </span>
          <h2>Une maison casablancaise inspirée par les grands gestes de la joaillerie.</h2>
          <p>
            Maison Vitchi accompagne les instants importants avec une vision simple: offrir des bijoux
            lumineux, sincères et durables. Chaque pièce est choisie pour son éclat, son équilibre et sa
            capacité à devenir un souvenir de famille.
          </p>
          <p>
            Dans notre boutique de Maârif, le conseil prend le temps. Nous écoutons l'occasion, le style,
            la main, le budget et le symbole recherché afin de présenter une sélection parfaitement juste.
          </p>

          <div className="story-stats">
            {storyStats.map((stat) => (
              <div key={stat.value}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>

          <button className="secondary-button" onClick={() => scrollToSection('contact')}>
            Planifier une visite privée
          </button>
        </motion.div>
      </div>
    </section>
  );
}
