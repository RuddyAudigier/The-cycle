import { motion } from 'framer-motion';

export default function SocialProof() {
  const logos = [
    { name: 'Forbes' },
    { name: 'TechCrunch' },
    { name: 'Vogue' },
    { name: 'GQ' }
  ];

  const testimonials = [
    {
      quote: "Une révolution dans ma routine quotidienne. Je me sens plus en phase avec mon corps.",
      author: "Marie L."
    },
    {
      quote: "Enfin un produit qui respecte mon rythme naturel. Les résultats sont là.",
      author: "Thomas R."
    }
  ];

  return (
    <section className="social-proof">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>Vu dans</h2>
          <div className="logo-grid">
            {logos.map((logo, index) => (
              <motion.div
                key={index}
                className="logo-text"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                style={{
                  fontFamily: index % 2 === 0 ? 'Georgia, serif' : 'Inter, sans-serif'
                }}
              >
                {logo.name.toUpperCase()}
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="testimonials"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial">
              <p>"{testimonial.quote}"</p>
              <cite>— {testimonial.author}</cite>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
