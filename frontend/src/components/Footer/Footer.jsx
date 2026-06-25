import { Camera, Mail, MapPin, MessageCircle, Share2 } from 'lucide-react';
import { contactDetails, navItems, whatsappUrl } from '../../data/siteData';
import { scrollToSection } from '../../utils/scrollToSection';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <button className="brand footer-brand" onClick={() => scrollToSection('accueil')}>
            <span className="brand-mark">V</span>
            <span>
              Maison Vitchi
              <small>Joaillerie & Diamants</small>
            </span>
          </button>
          <p>
            Une maison de joaillerie contemporaine à Casablanca pour les bijoux en or, les diamants
            naturels, les cadeaux précieux et les instants qui méritent une signature rare.
          </p>
        </div>

        <div>
          <h3>Liens rapides</h3>
          {navItems.map((item) => (
            <button key={item.id} onClick={() => scrollToSection(item.id)}>
              {item.label}
            </button>
          ))}
        </div>

        <div>
          <h3>Contact</h3>
          <a href={`mailto:${contactDetails.email}`}>
            <Mail size={17} />
            {contactDetails.email}
          </a>
          <a href={whatsappUrl} target="_blank" rel="noreferrer">
            <MessageCircle size={17} />
            WhatsApp
          </a>
          <a href={contactDetails.mapsUrl} target="_blank" rel="noreferrer">
            <MapPin size={17} />
            Maarif, Casablanca
          </a>
        </div>

        <div>
          <h3>Réseaux sociaux</h3>
          <div className="social-links">
            <a href="https://www.instagram.com/bijouterie_vitchi" aria-label="Instagram">
              <Camera size={19} />
            </a>
            <a href="https://www.facebook.com" aria-label="Facebook">
              <Share2 size={19} />
            </a>
            <a href={whatsappUrl} aria-label="WhatsApp">
              <MessageCircle size={19} />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Maison Vitchi. Tous droits réservés.</span>
        <span>Diamants certifiés • Or 18 carats • Conseil privé</span>
      </div>
    </footer>
  );
}
