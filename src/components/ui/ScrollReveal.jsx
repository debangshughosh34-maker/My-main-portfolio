import React from 'react';
import { motion } from 'framer-motion';

// Primary Section Scroll Reveal Wrapper
export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  duration = 0.65,
  yOffset = 30,
  scale = 0.98,
  threshold = 0.15,
  once = true
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once, amount: threshold, margin: "-60px" }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1] // Custom smooth quint cubic-bezier
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Staggered Children Container
export function StaggerContainer({
  children,
  className = '',
  staggerDelay = 0.12,
  delayChildren = 0.05,
  threshold = 0.1,
  once = true
}) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren
      }
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: threshold, margin: "-50px" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Individual Stagger Item
export function StaggerItem({
  children,
  className = '',
  yOffset = 25,
  scale = 0.97,
  duration = 0.55
}) {
  const itemVariants = {
    hidden: { opacity: 0, y: yOffset, scale },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}

// Subtle Section Title / Badge Entrance
export function SectionHeaderReveal({
  badge,
  title,
  subtitle,
  className = 'text-center max-w-3xl mx-auto mb-16'
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {badge && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-3"
        >
          {badge}
        </motion.div>
      )}
      {title}
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-cyber-muted text-sm sm:text-base font-sans mt-3"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
