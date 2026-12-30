'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function AnimatedReveal({
  children,
  delay = 0,
  y = 26,
  duration = 0.65,
  className = '',
  style,
}) {
  return (
    <motion.div
      className={className}
      style={{ willChange: 'transform, opacity', ...style }}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
