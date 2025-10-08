'use client';

import React from 'react';
import { motion } from 'framer-motion';

/**
 * Interactive Button Component - MANDATORY for all clickable elements
 * Provides required hover, tap, and accessibility features
 */
const InteractiveButton = ({ 
  children, 
  onClick, 
  variant = 'primary',
  size = 'default',
  disabled = false,
  ariaLabel,
  className = '',
  ...props 
}) => {
  const baseClasses = 'btn-primary font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variants = {
    primary: 'bg-websk-blue hover:bg-websk-blue-dark text-white focus:ring-websk-blue',
    secondary: 'bg-websk-orange hover:bg-orange-600 text-white focus:ring-websk-orange',
    outline: 'border-2 border-websk-blue text-websk-blue hover:bg-websk-blue hover:text-white focus:ring-websk-blue'
  };

  const sizes = {
    small: 'px-4 py-2 text-sm',
    default: 'px-6 py-3 text-base',
    large: 'px-8 py-4 text-lg'
  };

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.03 }}
      whileTap={{ scale: disabled ? 1 : 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      {...props}
    >
      {children}
      {ariaLabel && <span className="sr-only">{ariaLabel}</span>}
    </motion.button>
  );
};

export default InteractiveButton;