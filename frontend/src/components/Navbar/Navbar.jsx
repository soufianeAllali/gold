import { AnimatePresence, motion } from 'framer-motion';
import { CalendarDays, Gem, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { navItems } from '../../data/siteData';
import { scrollToSection } from '../../utils/scrollToSection';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const goTo = (id) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Navigation principale">
        <button className="brand" onClick={() => goTo('accueil')} aria-label="Retour à l'accueil">
          <span className="brand-mark">V</span>
          <span>
            Maison Vitchi
            <small>Diamants naturels</small>
          </span>
        </button>

        <div className="nav-links">
          {navItems.map((item) => (
            <button key={item.id} onClick={() => goTo(item.id)}>
              {item.label}
            </button>
          ))}
        </div>

        <button className="nav-cta" onClick={() => goTo('contact')}>
          <CalendarDays size={17} />
          Rendez-vous privé
        </button>

        <button
          className="menu-button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.24 }}
          >
            {navItems.map((item) => (
              <button key={item.id} onClick={() => goTo(item.id)}>
                {item.label}
              </button>
            ))}
            <button className="mobile-reserve" onClick={() => goTo('contact')}>
              <Gem size={17} />
              Demander une sélection privée
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
