import { motion } from 'framer-motion';

export default function ProductSection() {
  const products = [
    {
      id: 'morning',
      className: 'morning',
      isJournal: false,
      gummyClass: 'gummy-yellow',
      title: 'Matin',
      benefit: 'Énergie',
      description: 'Démarrez la journée avec un boost naturel de vitalité et d\'énergie durable.'
    },
    {
      id: 'midday',
      className: 'midday',
      isJournal: false,
      gummyClass: 'gummy-purple',
      title: 'Midi',
      benefit: 'Focus',
      description: 'Maintenez une concentration optimale et une clarté mentale pour vos performances.'
    },
    {
      id: 'night',
      className: 'night',
      isJournal: false,
      gummyClass: 'gummy-night',
      title: 'Soir',
      benefit: 'Sommeil',
      description: 'Préparez votre corps à une récupération profonde et un sommeil réparateur.'
    },
    {
      id: 'journal',
      className: 'journal',
      isJournal: true,
      title: '24h/24',
      benefit: 'Le Journal',
      description: 'Votre guide de réussite. Citations inspirantes, tracking d\'objectifs et analyse de progrès quotidienne.'
    }
  ];

  return (
    <section className="product-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>
            Le Starter Pack
          </h2>
          <p>
            3 formules experts + 1 guide de performance.
            <br />Tout ce dont vous avez besoin pour dominer votre journée.
          </p>
        </motion.div>

        <div className="product-grid">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              className={`product-card ${product.className}`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1
              }}
              viewport={{ once: true }}
            >
              {product.isJournal ? (
                <div className="journal-visual" />
              ) : (
                <div className={`gummy-visual ${product.gummyClass}`} />
              )}

              <h3>{product.benefit}</h3>
              <div className="label">{product.title}</div>
              <p>{product.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          style={{ textAlign: 'center' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
        >
          <p style={{
            marginBottom: '2rem',
            fontSize: '1.25rem',
            fontWeight: '700',
            color: 'var(--text)'
          }}>
            Pack Complet (Gummies + Journal Offert si commande ajd) • 49€/mois
          </p>
          <button className="cta-button primary" style={{ transform: 'scale(1.1)' }}>
            Commander Mon Pack Ultime
          </button>
        </motion.div>
      </div>
    </section>
  );
}
