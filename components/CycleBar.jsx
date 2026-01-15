import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './CycleBar.module.css';

const moments = [
  {
    id: 'matin',
    time: '08:00',
    title: 'Immunité',
    desc: "Le premier geste de la journée. Un bouclier vital qui renforce vos défenses naturelles dès le réveil.",
    color: '#FFD700', // Gold
  },
  {
    id: 'midi',
    time: '13:00',
    title: 'Focus',
    desc: "Gardez le cap. Éliminez le brouillard mental et ciblez votre attention pour une productivité maximale.",
    color: '#FF7F50', // Coral
  },
  {
    id: 'soir',
    time: '21:00',
    title: 'Sommeil',
    desc: "Déconnectez en douceur. La lune se lève sur une nuit réparatrice pour une régénération complète.",
    color: '#6A5ACD', // Slate Blue
  }
];

export default function CycleBar() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = moments[activeIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % moments.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className={styles.cycleExperience}>
      <div className={styles.mainLayout}>

        {/* LEFT COLUMN: Explicit Icons Only */}
        <div className={styles.visualCol}>
          <div className={styles.iconStage}>

            <AnimatePresence mode="wait">

              {/* IMMUNITY: Shield */}
              {activeIndex === 0 && (
                <motion.div
                  key="immunity"
                  className={styles.shieldContainer}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.div
                    className={styles.shieldCore}
                    animate={{
                      boxShadow: [`0 0 30px ${current.color}`, `0 0 60px ${current.color}`, `0 0 30px ${current.color}`],
                      scale: [1, 1.05, 1]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <span style={{ fontSize: '4rem' }}>🛡️</span>
                  </motion.div>

                  {/* Radiating Protection Waves */}
                  {[1, 2, 3].map(i => (
                    <motion.div
                      key={`pulse-${i}`}
                      className={styles.shieldPulse}
                      style={{ width: '120px', height: '120px' }}
                      animate={{
                        width: ['120px', '250px'],
                        height: ['120px', '250px'],
                        opacity: [0.6, 0],
                        borderWidth: ['3px', '0px']
                      }}
                      transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.8, ease: "easeOut" }}
                    />
                  ))}
                </motion.div>
              )}

              {/* FOCUS: Target */}
              {activeIndex === 1 && (
                <motion.div
                  key="focus"
                  className={styles.focusContainer}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <motion.div className={styles.focusCore} />

                  {/* Crosshairs */}
                  <motion.div
                    className={styles.focusCrosshair}
                    style={{ width: '250px', height: '1px' }}
                    initial={{ width: '0px' }}
                    animate={{ width: '250px' }}
                    transition={{ duration: 0.5 }}
                  />
                  <motion.div
                    className={styles.focusCrosshair}
                    style={{ width: '1px', height: '250px' }}
                    initial={{ height: '0px' }}
                    animate={{ height: '250px' }}
                    transition={{ duration: 0.5 }}
                  />

                  {/* Rings locking in */}
                  {[1, 2, 3].map(i => (
                    <motion.div
                      key={`ring-${i}`}
                      className={styles.focusRing}
                      initial={{ width: '280px', height: '280px', opacity: 0 }}
                      animate={{
                        width: ['300px', '50px'],
                        height: ['300px', '50px'],
                        borderColor: ['#FF7F50', '#FF4500'],
                        opacity: [0, 1, 0]
                      }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.6, ease: "anticipate" }}
                    />
                  ))}
                </motion.div>
              )}

              {/* SLEEP: Moon + Zzz */}
              {activeIndex === 2 && (
                <motion.div
                  key="sleep"
                  className={styles.sleepContainer}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <motion.div
                    className={styles.moon}
                    animate={{
                      rotate: [-15, -5, -15],
                      y: [0, -15, 0]
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  />

                  {/* Floating Zzz's */}
                  {[1, 2, 3].map(i => (
                    <motion.div
                      key={`zzz-${i}`}
                      className={styles.zzzText}
                      style={{
                        fontSize: `${1.5 + i * 0.5}rem`,
                        left: `${50 + i * 30}px`,
                        top: `${70 - i * 50}px`
                      }}
                      initial={{ opacity: 0, y: 0, x: 0 }}
                      animate={{
                        opacity: [0, 1, 0],
                        y: 10,
                        x: 30
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: i * 1,
                        ease: "easeOut"
                      }}
                    >
                      Z
                    </motion.div>
                  ))}
                </motion.div>
              )}

            </AnimatePresence>

          </div>
        </div>

        {/* RIGHT COLUMN: Content */}
        <div className={styles.contentCol}>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <span className={styles.titleHighlight}>Le Cycleidéal</span>
            <h2 className={styles.sectionTitle}>
              <span style={{ color: current.color, transition: 'color 0.5s' }}>{current.title}</span>
            </h2>
          </motion.div>

          {/* Simplified Product Card */}
          <div className={styles.detailCard}>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
              >
                <div className={styles.cardHeader}>
                  <span className={styles.productBadge} style={{ color: current.color, background: `${current.color}15` }}>
                    {current.time}
                  </span>
                </div>

                <p className={styles.productDesc}>
                  {current.desc}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Simple Active Bar */}
            <div className={styles.progressContainer}>
              <motion.div
                className={styles.progressBar}
                style={{ background: current.color }}
                key={activeIndex}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 5, ease: "linear" }}
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
