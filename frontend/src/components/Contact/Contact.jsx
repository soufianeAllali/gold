import { motion } from 'framer-motion';
import { Clock, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { contactDetails, whatsappUrl } from '../../data/siteData';
import SectionTitle from '../SectionTitle/SectionTitle';

export default function Contact() {
  return (
    <section id="contact" className="section-shell contact-section">
      <SectionTitle
        eyebrow="Contact"
        title="Réservez une sélection privée."
        text="Écrivez-nous pour découvrir les disponibilités, recevoir des photos détaillées ou réserver une pièce avant votre visite en boutique."
      />

      <div className="contact-grid">
        <motion.form
          className="contact-form"
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <label>
            Nom complet
            <input type="text" placeholder="Votre nom" />
          </label>
          <label>
            Téléphone
            <input type="tel" placeholder="+212 ..." />
          </label>
          <label>
            Pièce recherchée
            <select defaultValue="">
              <option value="" disabled>
                Choisir une catégorie
              </option>
              <option>Bague diamant</option>
              <option>Collier précieux</option>
              <option>Bracelet en or</option>
              <option>Boucles d'oreilles</option>
              <option>Cadeau sur mesure</option>
            </select>
          </label>
          <label>
            Message
            <textarea rows="5" placeholder="Décrivez l'occasion, le budget ou le style souhaité." />
          </label>
          <button className="primary-button" type="submit">
            Envoyer la demande
            <Send size={18} />
          </button>
        </motion.form>

        <motion.aside
          className="contact-panel"
          initial={{ opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <div className="contact-info-card">
            <h3>Maison Vitchi</h3>
            <p>
              Conseil privé, achat en boutique et sélection personnalisée de bijoux en or et diamants
              naturels.
            </p>
            <a href={`tel:${contactDetails.phone.replace(/\s/g, '')}`}>
              <Phone size={19} />
              {contactDetails.phone}
            </a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer">
              <MessageCircle size={19} />
              Écrire sur WhatsApp
            </a>
            <a href={contactDetails.mapsUrl} target="_blank" rel="noreferrer">
              <MapPin size={19} />
              {contactDetails.address}
            </a>
            <a href="#horaires" onClick={(event) => event.preventDefault()}>
              <Clock size={19} />
              Lundi - samedi, 10:30 - 19:30
            </a>
          </div>

          <div className="map-card" aria-label="Carte Google Maps">
            <iframe
              title="Localisation Maison Vitchi"
              src="https://maps.google.com/maps?q=Rue%20Ibnou%20Al%20Arif%20Casablanca%2020250&t=&z=15&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
