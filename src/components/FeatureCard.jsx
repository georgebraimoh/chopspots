import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const FeatureCard = ({
  number,
  tagline,
  title,
  cardTitle,
  cardDesc,
  isReversed = false,
}) => {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  const renderIllustration = () => {
    const baseClass = "w-[120px] h-[120px]";
    if (number === 1) {
      return (
        <svg width="150" height="150" viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-secondaryGreen">
          <rect x="20" y="20" width="110" height="110" rx="12" fill="#E8FFF9" stroke="currentColor" strokeWidth="3" />
          <circle cx="50" cy="55" r="16" fill="#F4631E" />
          <rect x="76" y="44" width="44" height="8" rx="4" fill="currentColor" />
          <rect x="76" y="58" width="30" height="8" rx="4" fill="currentColor" opacity="0.6" />
          <rect x="36" y="88" width="78" height="8" rx="4" fill="currentColor" />
          <rect x="36" y="102" width="58" height="8" rx="4" fill="currentColor" opacity="0.6" />
        </svg>
      );
    } else if (number === 2) {
      return (
        <svg width="150" height="150" viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-orange">
          <circle cx="75" cy="75" r="55" fill="#FFF0E8" stroke="currentColor" strokeWidth="3" />
          <path d="M45 75C45 91.5685 58.4315 105 75 105C91.5685 105 105 91.5685 105 75" stroke="#014A34" strokeWidth="6" strokeLinecap="round" />
          <circle cx="60" cy="65" r="6" fill="#016547" />
          <circle cx="90" cy="65" r="6" fill="#016547" />
          <path d="M40 50L55 60M110 50L95 60" stroke="#014A34" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    } else {
      return (
        <svg width="150" height="150" viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primaryGreen">
          <rect x="25" y="35" width="100" height="80" rx="10" fill="#F0F2FD" stroke="currentColor" strokeWidth="3" />
          <circle cx="50" cy="65" r="12" fill="#F4631E" />
          <rect x="72" y="55" width="40" height="6" rx="3" fill="currentColor" />
          <rect x="72" y="67" width="24" height="6" rx="3" fill="currentColor" opacity="0.6" />
          <path d="M25 90H125" stroke="currentColor" strokeWidth="3" />
          <circle cx="105" cy="100" r="4" fill="currentColor" />
        </svg>
      );
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      variants={containerVariants}
      className={`flex flex-col lg:flex-row items-center justify-between gap-12 w-full max-w-[1053px] mx-auto ${
        isReversed ? 'lg:flex-row-reverse' : ''
      }`}
    >
      {/* Information Side */}
      <div className="flex flex-col max-w-[528px] w-full text-white select-none">
        {/* Tagline */}
        <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
          <svg
            width="17"
            height="18"
            viewBox="0 0 17 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-orange"
          >
            <path
              d="M8.5 1V17M8.5 17L1 9.5M8.5 17L16 9.5"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-hkGrotesk text-[24px] font-medium text-orange">
            {tagline}
          </span>
        </motion.div>

        {/* Title / Description */}
        <motion.h3 variants={itemVariants} className="font-hkGrotesk text-[26px] md:text-[32px] font-bold leading-normal md:leading-[44px]">
          {title}
        </motion.h3>
      </div>

      {/* Card Box Side */}
      <motion.div
        variants={itemVariants}
        className="relative w-[355px] h-[355px] flex-shrink-0"
      >
        {/* Orange background border decoration */}
        <div className="absolute top-[20px] left-[20px] w-[281px] h-[246px] border-2 border-orange rounded-[20px] pointer-events-none z-0" />
        
        {/* Main Card */}
        <div className="absolute inset-0 bg-card rounded-[20px] shadow-lg flex flex-col justify-between overflow-hidden border border-lightGray z-10">
          {/* Top Illustration Area */}
          <div className="flex-grow flex items-center justify-center p-6 bg-white">
            {renderIllustration()}
          </div>

          {/* Bottom Sub-box */}
          <div className="h-[111px] bg-lightGray px-6 py-4 flex flex-col justify-center items-start select-none">
            <span className="font-hkGrotesk text-[14px] sm:text-[16px] font-medium text-primaryGreen/60 mb-1 leading-tight">
              {cardDesc}
            </span>
            <h4 className="font-hkGrotesk text-[28px] sm:text-[36px] font-bold text-primaryGreen leading-none">
              {cardTitle}
            </h4>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
export default FeatureCard;
