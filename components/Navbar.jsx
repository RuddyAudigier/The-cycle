import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <nav className="navbar">
      <motion.div
        className="navbar-logo"
        whileHover={{ scale: 1.05 }}
      >
        <h1>The Cycle</h1>
      </motion.div>
      <motion.div
        className="navbar-links"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <a href="#product">Le Produit</a>
        <a href="#social-proof">Preuve Sociale</a>
        <a href="#contact">Contact</a>
      </motion.div>
    </nav>
  );
}

