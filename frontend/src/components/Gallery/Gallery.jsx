import { motion } from 'framer-motion';
import { galleryImages } from '../../data/siteData';
import SectionTitle from '../SectionTitle/SectionTitle';

export default function Gallery() {
  return (
    <section id="galerie" className="section-shell">
      <SectionTitle
        eyebrow="Galerie"
        title="La beauté de l'or dans chaque détail."
        text="Une mise en scène sobre, profonde et lumineuse pour révéler la matière, le sertissage et l'élégance des silhouettes."
      />

      <div className="gallery-grid">
        {galleryImages.map((item, index) => (
          <motion.figure
            className={item.tall ? 'gallery-item gallery-item--tall' : 'gallery-item'}
            key={item.alt}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: index * 0.05 }}
          >
            <img src={item.image} alt={item.alt} />
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
