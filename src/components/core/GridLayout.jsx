'use client';

import React from 'react';

/**
 * Universal Grid Layout Component - MANDATORY for all layouts
 * Ensures consistent responsive grid behavior across the application
 */
const GridLayout = ({ 
  children, 
  minItemWidth = '240px',
  gap = 'md',
  className = '',
  ...props 
}) => {
  const gapSizes = {
    xs: 'gap-1',
    sm: 'gap-2', 
    md: 'gap-4 md:gap-6',
    lg: 'gap-6 md:gap-8',
    xl: 'gap-8 md:gap-10'
  };

  return (
    <div 
      className={`grid-layout grid ${gapSizes[gap]} ${className}`}
      style={{
        gridTemplateColumns: `repeat(auto-fill, minmax(${minItemWidth}, 1fr))`,
        maxWidth: '1440px',
        margin: '0 auto',
        padding: '0 16px'
      }}
      {...props}
    >
      {children}
    </div>
  );
};

export default GridLayout;