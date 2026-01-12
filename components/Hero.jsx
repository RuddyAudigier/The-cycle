import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="hero">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="hero-content"
      >
        {/* Intègre ici ton modèle 3D de la "Station Cycle" */}
        <img src="/station-cycle-3d.png" alt="Station Cycle 3D" className="hero-image" />
        <h1>Optimisez votre rythme.</h1>
        <p className="subtitle">Le système nutritionnel complet pour vos 24 heures.</p>
      </motion.div>
    </section>
  );
}

