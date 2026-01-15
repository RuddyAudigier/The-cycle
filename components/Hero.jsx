import { motion } from 'framer-motion';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.heroWithSun}>
      {/* Animated Sun Background - DO NOT MODIFY */}
      <div className={styles.sunBackground}>
        <div className={styles.sunPath}>
          <div className={styles.sun}>
            <div className={styles.sunCore} />
            <div className={styles.sunGlow} />
          </div>
        </div>
      </div>

      {/* Enhanced Conversion-Focused Content */}
      <div className="container">
        <div className={styles.heroContentWrapper}>
          {/* LEFT COLUMN - Main Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className={`gummy-badge ${styles.gummyBadge}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              ⭐ Gummies 24/7
            </motion.div>

            <h1 className={styles.title}>
              The cycle
            </h1>

            <p className={`${styles.subtitle}`}>
              <strong>3 gummies délicieux</strong> pour votre énergie, concentration et sommeil.
            </p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className={styles.benefitsContainer}
            >
              <div className={styles.benefitItem}>
                <span className={styles.benefitIcon}>⚡</span>
                <span className={styles.benefitText}>Énergie</span>
              </div>
              <div className={styles.benefitItem}>
                <span className={styles.benefitIcon}>🎯</span>
                <span className={styles.benefitText}>Focus</span>
              </div>
              <div className={styles.benefitItem}>
                <span className={styles.benefitIcon}>😴</span>
                <span className={styles.benefitText}>Sommeil</span>
              </div>
            </motion.div>

            <div className={`cta-group ${styles.ctaGroup}`}>
              <button className={`cta-button primary ${styles.ctaButton}`}>
                Commander 49€/mois
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
