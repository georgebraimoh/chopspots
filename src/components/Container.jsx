import React from 'react';

export const Container = ({ children, className = '' }) => {
  return (
    <div className={`max-w-[1440px] mx-auto px-4 md:px-8 lg:px-[108px] w-full ${className}`}>
      {children}
    </div>
  );
};
