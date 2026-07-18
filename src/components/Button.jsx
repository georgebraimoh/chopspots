import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const Button = ({
  variant = 'orange',
  className = '',
  children,
  ...props
}) => {
  const shouldReduceMotion = useReducedMotion();

  const baseStyle = 'font-commissioner text-[18px] transition-colors focus:outline-none flex items-center justify-center';
  
  let variantStyle = '';
  if (variant === 'orange') {
    variantStyle = 'bg-orange text-white rounded-[4px] shadow-sm hover:bg-orange/95';
  } else if (variant === 'orange-border') {
    variantStyle = 'bg-orange text-white border border-black rounded-[4px] shadow-sm hover:bg-orange/95';
  } else if (variant === 'outline') {
    variantStyle = 'border border-primaryGreen text-primaryGreen rounded-[4px] hover:bg-primaryGreen/5';
  }

  // Animation configuration
  const hoverAnimation = shouldReduceMotion
    ? {}
    : {
        scale: 1.03,
        boxShadow: variant === 'orange' || variant === 'orange-border'
          ? '0 10px 20px -5px rgba(244, 99, 30, 0.4), 0 4px 6px -2px rgba(244, 99, 30, 0.2)'
          : '0 10px 15px -3px rgba(1, 74, 52, 0.1), 0 4px 6px -2px rgba(1, 74, 52, 0.05)'
      };

  return (
    <motion.button
      whileHover={hoverAnimation}
      whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      className={`${baseStyle} ${variantStyle} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};
export default Button;
