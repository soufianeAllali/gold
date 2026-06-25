import { motion } from 'framer-motion';
import { Award, Diamond, Gem, ShieldCheck, Sparkles } from 'lucide-react';
import SectionTitle from '../SectionTitle/SectionTitle';

const advantages = [
  {
    icon: Diamond,
    title: 'Diamants certifiés',
    text: 'Des pierres sélectionnées avec attention pour leur brillance, leur pureté et leur traçabilité.',
  },
  {
    icon: Gem,
    title: 'Or authentique',
    text: "Des bijoux en or 18 carats accompagnés d'une garantie et d'un certificat d'authenticité.",
  },
  {
    icon: Award,
    title: "50 ans d'expertise",
    text: "Une culture joaillière transmise par le conseil, l'oeil du détail et la connaissance des moments importants.",
  },
  {
    icon: Sparkles,
    title: 'Finitions premium',
    text: 'Polissage, proportions, sertissage et présentation: chaque détail contribue à une expérience de luxe.',
  },
  {
    icon: ShieldCheck,
    title: 'Achat en confiance',
    text: "Conseil privé, suivi WhatsApp, rendez-vous en boutique et accompagnement avant comme après l'achat.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="why-section">
      <div className="section-shell why-grid">
        <SectionTitle
          eyebrow="Pourquoi nous choisir"
          title="Une expérience d'achat aussi précieuse que le bijou."
          text="Nous réunissons la confiance d'une maison sérieuse, la chaleur d'un conseil humain et l'exigence visuelle des grandes maisons de luxe."
        />

        <div className="advantage-grid">
          {advantages.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                className="advantage-card"
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.07 }}
              >
                <div className="icon-badge">
                  <Icon size={22} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
