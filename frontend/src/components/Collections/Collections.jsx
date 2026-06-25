import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { collections } from '../../data/siteData';
import SectionTitle from '../SectionTitle/SectionTitle';
import { scrollToSection } from '../../utils/scrollToSection';

export default function Collections() {
  return (
    <section id="collections" className="section-shell collections-section">
      <SectionTitle
        eyebrow="Collections"
        title="Quatre univers pour trouver la pièce juste."
        text="Bagues, colliers, bracelets et boucles d’oreilles: une sélection pensée pour offrir, célébrer et transmettre."
      />

      <div className="collection-grid">
        {collections.map((collection, index) => (
          <motion.article
            className="collection-card"
            key={collection.title}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: index * 0.08 }}
          >
            <img src={collection.image} alt={`Collection ${collection.title}`} />
            <div className="collection-content">
              <span>Collection</span>
              <h3>{collection.title}</h3>
              <p>{collection.text}</p>
              <button onClick={() => scrollToSection('contact')} aria-label={`Découvrir la collection ${collection.title}`}>
                <ArrowUpRight size={19} />
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
