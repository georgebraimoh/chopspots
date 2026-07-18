import React from 'react';
import { Container } from './Container';
import { motion, useReducedMotion } from 'framer-motion';
import PhoneImage from "../assets/images/phone.png";
import PlayStoreBadge from "../assets/images/playstore2.svg";

export const GooglePlayButton = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
  <motion.a
    href="https://play.google.com"
    target="_blank"
    rel="noopener noreferrer"
    whileHover={
        shouldReduceMotion
            ? {}
            : {
                  scale: 1.03,
                  y: -2
              }
    }
    whileTap={
        shouldReduceMotion
            ? {}
            : {
                  scale: 0.97
              }
    }
    transition={{
        type: "spring",
        stiffness: 400,
        damping: 20
    }}
    className="block w-[195px]"
>
    <img
        src={PlayStoreBadge}
        alt="Google Play"
        className="w-full h-auto object-contain"
    />
</motion.a>
  );
};

export const DownloadSection = () => {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const mockupsVariants = {
    hidden: { opacity: 0, scale: shouldReduceMotion ? 1 : 0.95, y: shouldReduceMotion ? 0 : 40 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="relative w-full h-auto lg:h-[652px] bg-orange overflow-hidden flex items-center py-16 lg:py-0">
      
      {/* Decorative background logo strokes */}
      <div className="absolute right-0 top-0 bottom-0 w-full lg:w-[60%] pointer-events-none opacity-20 hidden lg:block z-0">
        <svg
          width="867"
          height="899"
          viewBox="0 0 867 899"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute right-[-100px] top-[-100px]"
        >
          <rect
            x="100"
            y="150"
            width="510"
            height="288"
            rx="20"
            stroke="white"
            strokeWidth="2"
          />
          <circle cx="350" cy="500" r="180" stroke="white" strokeWidth="4" />
          <circle cx="500" cy="300" r="110" stroke="white" strokeWidth="2" />
        </svg>
      </div>

      <Container className="relative z-10 w-full">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Left Column (Content) */}
          <div className="flex flex-col lg:col-span-6 select-none text-white">
            <motion.h2 variants={itemVariants} className="font-hkGrotesk text-[36px] md:text-[48px] font-bold leading-tight mb-4 max-w-[398px]">
              Yet to get the app?
            </motion.h2>
            <motion.p variants={itemVariants} className="font-hkGrotesk text-[20px] md:text-[25px] font-normal leading-[32px] md:leading-[38px] mb-8 max-w-[356px] opacity-90">
              Get the chopspots app today on Google Play Store. Sign up and experience simplicity.
            </motion.p>
            <motion.div variants={itemVariants}>
              <GooglePlayButton />
            </motion.div>
          </div>

          {/* Right Column (Mobile Mockups) */}
         {/* Right Column (Mobile Mockups) */}
<motion.div
  variants={mockupsVariants}
  className="lg:col-span-6 flex justify-center lg:justify-end relative w-full h-[350px] sm:h-[450px] lg:h-[652px]"
>
  <div className="relative w-full flex items-center justify-center">
    <motion.img
      src={PhoneImage}
      alt="Chopspots App Preview"
      className="w-[170px] sm:w-[250px] lg:w-[370px] xl:w-[350px] h-auto object-contain drop-shadow-2xl"
      animate={
        shouldReduceMotion
          ? {}
          : {
              y: [0, -10, 0],
            }
      }
      transition={{
        duration: 6,
        repeat: Infinity,
        repeatType: "mirror",
        ease: "easeInOut",
      }}
    />
  </div>
</motion.div>
        </motion.div>
      </Container>
    </section>
  );
};
export default DownloadSection;
