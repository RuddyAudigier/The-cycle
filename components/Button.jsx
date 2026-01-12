import { motion } from 'framer-motion';

export default function Button({ children }) {
  return (
    <motion.button
      className="cta-button"
      whileHover={{ backgroundColor: 'var(--text-main)', color: 'var(--bg-creme)' }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.button>
  );
}

