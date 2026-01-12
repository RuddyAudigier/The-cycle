import { useState } from 'react';
import { motion } from 'framer-motion';

export default function CycleBar() {
  const [activeCycle, setActiveCycle] = useState(null);

  const cycles = [
    { id: 'morning', color: 'var(--primary-yellow)', icon: '☀️', title: 'Matin', description: 'Énergie' },
    { id: 'midday', color: 'var(--primary-purple)', icon: '🧠', title: 'Midi', description: 'Focus' },
    { id: 'night', color: 'var(--primary-night)', icon: '🌙', title: 'Soir', description: 'Sommeil' },
  ];

  return (
    <div className="cycle-bar">
      {cycles.map((cycle) => (
        <motion.div
          key={cycle.id}
          className="cycle-item"
          style={{ backgroundColor: cycle.color }}
          onHoverStart={() => setActiveCycle(cycle.id)}
          onHoverEnd={() => setActiveCycle(null)}
          whileHover={{ scale: 1.05 }}
        >
          <span>{cycle.icon}</span>
          {activeCycle === cycle.id && (
            <motion.div
              className="cycle-tooltip"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <h3>{cycle.title}</h3>
              <p>{cycle.description}</p>
            </motion.div>
          )}
        </motion.div>
      ))}
    </div>
  );
}

