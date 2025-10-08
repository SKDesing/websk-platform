'use client';

import React from 'react';

/**
 * SVG Wrapper Component - MANDATORY for all SVG usage
 * Ensures consistent sizing, accessibility, and styling
 */
const SvgWrapper = ({ 
  icon: Icon, 
  label, 
  size = 48, 
  className = '',
  ...props 
}) => {
  return (
    <div 
      className={`svg-container p-2 flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      aria-label={label}
      role="img"
      {...props}
    >
      <Icon className="w-full h-full fill-current" />
      <span className="sr-only">{label}</span>
    </div>
  );
};

export default SvgWrapper;