import { motion } from 'framer-motion';

export default function SocialProof() {
  const logos = [
    { name: 'Forbes', src: '/forbes-logo.png', alt: 'Forbes Logo' },
    { name: 'TechCrunch', src: '/techcrunch-logo.png', alt: 'TechCrunch Logo' },
    { name: 'Vogue', src: '/vogue-logo.png', alt: 'Vogue Logo' },
    { name: 'GQ', src: '/gq-logo.png', alt: 'GQ Logo' },
  ];

  const testimonials = [
    { quote: "Une révolution dans ma routine quotidienne.", author: "Marie L., Paris" },
    { quote: "Enfin un produit qui respecte mon rythme naturel.", author: "Thomas R., Lyon" },
  ];

  return (
    <section className="social-proof">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="logos"
      >
        <h2>Reconnu par</h2>
        <div className="logo-grid">
          {logos.map((logo, index) => (
            <motion.img
              key={index}
              src={logo.src}
              alt={logo.alt}
              whileHover={{ scale: 1.1 }}
            />
          ))}
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
        className="testimonials"
      >
        <h2>Avis clients</h2>
        {testimonials.map((testimonial, index) => (
          <div key={index} className="testimonial">
            <p>"{testimonial.quote}"</p>
            <cite>{testimonial.author}</cite>
          </div>
        ))}
      </motion.div>
    </section>
  );
}

