import { motion } from 'framer-motion';

export default function ProductSection() {
  return (
    <section className="product-section">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="product-content"
      >
        <h2>Le Cycle Complet</h2>
        <p className="product-description">
          Un pack 3-en-1 pour couvrir tes besoins sur 24h. Pas de vente à l'unité.
        </p>
        <div className="product-bundle">
          <div className="bundle-item">
            <div className="bundle-icon" style={{ color: 'var(--primary-yellow)' }}>☀️</div>
            <h3>Matin</h3>
            <p>Énergie et vitalité</p>
          </div>
          <div className="bundle-item">
            <div className="bundle-icon" style={{ color: 'var(--primary-purple)' }}>🧠</div>
            <h3>Midi</h3>
            <p>Focus et concentration</p>
          </div>
          <div className="bundle-item">
            <div className="bundle-icon" style={{ color: 'var(--primary-night)' }}>🌙</div>
            <h3>Soir</h3>
            <p>Sommeil réparateur</p>
          </div>
        </div>
        <motion.button
          className="cta-button"
          whileHover={{ backgroundColor: 'var(--text-main)', color: 'var(--bg-creme)' }}
          whileTap={{ scale: 0.95 }}
        >
          Découvrir le pack
        </motion.button>
      </motion.div>
    </section>
  );
}

