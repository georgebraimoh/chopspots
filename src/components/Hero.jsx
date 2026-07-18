import React from 'react';
import { Container } from './Container';
import { SearchBar } from './SearchBar';
import { motion, useReducedMotion } from 'framer-motion';
import PhoneImage from "../assets/images/money.png";
import LocationIcon from "../assets/images/location.svg";

export const Hero = () => {
  const shouldReduceMotion = useReducedMotion();

  // Page load animations for texts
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

  // Infinite floating animations
  const circle1Float = shouldReduceMotion
    ? {}
    : {
        y: [0, -12, 0],
        x: [0, 6, 0],
        transition: {
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        },
      };

  const circle2Float = shouldReduceMotion
    ? {}
    : {
        y: [0, 10, 0],
        x: [0, -5, 0],
        transition: {
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        },
      };

  const phoneFloat = shouldReduceMotion
    ? {}
    : {
        y: [0, -10, 0],
        transition: {
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        },
      };

  return (
    <section className="relative w-full py-12 md:py-20 lg:py-24 overflow-hidden bg-background">
      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Content Column (Page Load Animation on Text Elements) */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="flex flex-col lg:col-span-7 select-none"
        >
          {/* Location Pin */}
          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-[24px]">
           <img
  src={LocationIcon}
  alt="Location"
  className="w-6 h-[30px]"
/>
            <span className="font-commissioner text-[16px] font-normal text-[#958E8E]">
              Edo State, Nigeria
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1 variants={itemVariants} className="font-hkGrotesk text-[40px] md:text-[50px] font-bold text-primaryGreen leading-[50px] md:leading-[62px] mb-[20px] max-w-[626px]">
            We are bringing you food <br />
            from any vendor <br />
            around you
          </motion.h1>

          {/* Description */}
          <motion.p variants={itemVariants} className="font-hkGrotesk text-[20px] md:text-[24px] font-normal text-[#62847A] leading-[32px] md:leading-[38px] mb-[40px] max-w-[633px]">
            Order lunch, meals for meetings or deliveries to the office or School. Your favorite vendors coming to a desk near you.
          </motion.p>

          {/* SearchBar */}
          <motion.div variants={itemVariants}>
            <SearchBar />
          </motion.div>
        </motion.div>

        {/* Right Phone Mockup Column */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end relative w-full h-[584px]">
          
          {/* Decorative Ellipse 49 (Large behind) */}
          <motion.div
            animate={circle2Float}
            className="absolute right-[40px] top-[40px] w-[384px] h-[384px] rounded-full bg-white shadow-xl opacity-80"
          />
          
          {/* Decorative Ellipse 48 (Small behind/side) */}
          <motion.div
            animate={circle1Float}
            className="absolute left-[20px] bottom-[80px] w-[233px] h-[233px] rounded-full bg-white shadow-lg opacity-90"
          />

          {/* Phone container with infinite translateY float */}
         <motion.img
  initial={{
    opacity: 0,
    scale: shouldReduceMotion ? 1 : 0.95,
  }}
  animate={{
    opacity: 1,
    scale: 1,
    ...phoneFloat,
  }}
  transition={{
    opacity: {
      duration: 1,
      ease: "easeOut",
    },
    scale: {
      duration: 1,
      ease: "easeOut",
    },
    y: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut",
    },
  }}
  src={PhoneImage}
  alt="Chopspots Mobile App"
  className="relative z-10 w-[349px] h-[552px] object-contain drop-shadow-2xl"
/>
          
        </div>

      </Container>
    </section>
  );
};
export default Hero;
