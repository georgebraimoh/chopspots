import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const VendorCard = ({ name, iconType }) => {
  const shouldReduceMotion = useReducedMotion();

  const renderLogo = () => {
    const baseClass = "w-[30px] h-[30px] text-primaryGreen";
    
    switch (iconType) {
      case 'chef':
        return (
          <svg className={baseClass} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 11.5c0-2-1.34-3.5-3-3.5-1 0-1.8.5-2.3 1.3-.5-.8-1.3-1.3-2.3-1.3-1.66 0-3 1.5-3 3.5 0 .2.02.4.05.6-.82.4-1.35 1.2-1.35 2.1 0 1.24 1.1 2.3 2.45 2.3h10.3c1.35 0 2.45-1.06 2.45-2.3 0-.9-.53-1.7-1.35-2.1.03-.2.05-.4.05-.6zM7 17v2a1 1 0 001 1h8a1 1 0 001-1v-2" />
          </svg>
        );
      case 'delivery':
        return (
          <svg className={baseClass} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7.5a3 3 0 100-6 3 3 0 000 6zM12 18v-2h-3v-4.5H5.5L4 16h3.5v2h4.5zM17 19.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM7 19.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />
          </svg>
        );
      case 'castle':
        return (
          <svg className={baseClass} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M5 21V8l3-3 3 3v13M13 21V8l3-3 3 3v13M9 13h2v3H9v-3z" />
          </svg>
        );
      case 'icecream':
        return (
          <svg className={baseClass} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 2a5 5 0 00-5 5v1c0 1.5.5 2.5 1.5 3.5L12 21l3.5-9.5c1-1 1.5-2 1.5-3.5V7a5 5 0 00-5-5zM9.5 8h5" />
          </svg>
        );
      case 'bowl':
        return (
          <svg className={baseClass} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2 12h20c0 4.5-3.5 8-10 8S2 16.5 2 12zM6 8s2-3 2-4M12 8s2-3 2-4M18 8s2-3 2-4" />
          </svg>
        );
      case 'utensils':
        return (
          <svg className={baseClass} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 3v7a6 6 0 005 5.91V21h2v-5.09A6 6 0 0016 10V3M8 3v4M12 3v4M16 3v4M20 3v18" />
          </svg>
        );
      default:
        return (
          <svg className={baseClass} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        );
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <motion.div
      variants={cardVariants}
      whileHover={shouldReduceMotion ? {} : { y: -4, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="w-full sm:w-[405px] h-[144px] bg-secondaryGreen rounded-[12px] p-[24px] flex items-center gap-[24px] shadow-lg border border-primaryGreen/10 flex-shrink-0 select-none cursor-pointer"
    >
      {/* Logo square box */}
      <div className="w-[54px] h-[54px] bg-white rounded-[4px] flex items-center justify-center flex-shrink-0 shadow-md">
        {renderLogo()}
      </div>

      {/* Vendor details */}
      <div className="flex flex-col text-white">
        <h4 className="font-hkGrotesk text-[26px] sm:text-[30px] font-semibold tracking-tight leading-tight">
          {name}
        </h4>
        <span className="font-commissioner text-[14px] text-white/60 font-medium">
          Open for orders
        </span>
      </div>
    </motion.div>
  );
};
export default VendorCard;
