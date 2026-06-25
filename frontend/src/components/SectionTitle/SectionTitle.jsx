import { motion } from 'framer-motion';

export default function SectionTitle({ eyebrow, title, text, centered = false }) {
  return (
    <motion.div
      className={`section-title ${centered ? 'section-title--centered' : ''}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </motion.div>
  );
}
