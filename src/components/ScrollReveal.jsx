import React from 'react';
import { motion } from 'framer-motion';

// Pre-defined variants for different types of reveals
const variants = {
  fadeUp: {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 20, stiffness: 100 } }
  },
  fadeLeft: {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0, transition: { type: 'spring', damping: 20, stiffness: 100 } }
  },
  fadeRight: {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0, transition: { type: 'spring', damping: 20, stiffness: 100 } }
  },
  scaleUp: {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { type: 'spring', damping: 20, stiffness: 100 } }
  },
  // Use this for a parent container that wraps multiple children 
  // children must use variants that have "hidden" and "visible" states (e.g. fadeUp)
  staggerContainer: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  }
};

export const ScrollReveal = ({ 
  children, 
  variant = 'fadeUp', 
  className = '', 
  style = {},
  delay = 0,
  once = true // If true, only animates the first time it scrolls into view
}) => {
  const selectedVariant = variants[variant] || variants.fadeUp;

  // If a delay is passed, we deeply clone the variant to add the delay to the transition
  const customVariant = delay ? {
    hidden: selectedVariant.hidden,
    visible: {
      ...selectedVariant.visible,
      transition: {
        ...selectedVariant.visible.transition,
        delay: delay
      }
    }
  } : selectedVariant;

  return (
    <motion.div
      variants={customVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-10%" }} // Triggers when element is 10% inside the viewport
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
};
