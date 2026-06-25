import { motion } from 'framer-motion';
import { Heart, ShoppingBag } from 'lucide-react';
import { products } from '../../data/siteData';
import { scrollToSection } from '../../utils/scrollToSection';
import SectionTitle from '../SectionTitle/SectionTitle';

export default function FeaturedProducts() {
  return (
    <section id="bijoux" className="section-shell">
      <SectionTitle
        eyebrow="Pièces d'exception"
        title="Bijoux précieux sélectionnés pour leur présence."
        text="Chaque création est choisie pour son équilibre entre pureté de l'or, finesse des détails et pouvoir émotionnel."
      />

      <div className="product-grid">
        {products.map((product, index) => (
          <motion.article
            className="product-card"
            key={product.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: index * 0.08 }}
            whileHover={{ y: -10 }}
          >
            <div className="product-media">
              <img src={product.image} alt={product.name} />
              <button aria-label={`Ajouter ${product.name} aux favoris`}>
                <Heart size={18} />
              </button>
            </div>
            <div className="product-body">
              <span>{product.category}</span>
              <h3>{product.name}</h3>
              <p>{product.detail}</p>
              <div className="product-bottom">
                <strong>{product.price}</strong>
                <button onClick={() => scrollToSection('contact')}>
                  <ShoppingBag size={17} />
                  Demander
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
