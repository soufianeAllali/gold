import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { testimonials } from '../../data/siteData';
import SectionTitle from '../SectionTitle/SectionTitle';

export default function Testimonials() {
  return (
    <section id="temoignages" className="section-shell">
      <SectionTitle
        eyebrow="Avis clients"
        title="La confiance se construit dans les détails."
        text="Nos clientes et clients choisissent Maison Vitchi pour la beauté des pièces, mais reviennent pour l'attention portée à chaque geste."
        centered
      />

      <div className="testimonial-grid">
        {testimonials.map((testimonial, index) => (
          <motion.article
            className="testimonial-card"
            key={testimonial.name}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
          >
            <div className="stars" aria-label="Avis cinq étoiles">
              {[...Array(5)].map((_, starIndex) => (
                <Star key={starIndex} size={16} fill="currentColor" />
              ))}
            </div>
            <p>"{testimonial.quote}"</p>
            <div>
              <strong>{testimonial.name}</strong>
              <span>{testimonial.role}</span>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
