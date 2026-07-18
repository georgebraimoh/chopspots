import React from 'react';
import { Container } from './Container';
import { motion, useReducedMotion } from 'framer-motion';
import Logo from "../assets/images/logo.png";
import PlayStoreBadge from "../assets/images/playstore.png";


export const Footer = () => {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      variants={containerVariants}
      className="w-full bg-[#014A34] text-white pt-[100px] pb-[60px] border-t border-[#016547]/20"
    >
      <Container className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-[40px] items-start">
        {/* Logo and Info */}
        <div className="flex flex-col gap-6">
         <a href="/" className="inline-block">
  <img
    src={Logo}
    alt="Chopspots"
    className="h-[50px] w-auto object-contain"
  />
</a>

<p className="font-hkGrotesk text-[16px] text-[#F5FFFC]/70 max-w-[280px]">
  Your favorite local vendors, coming directly to a desk near you.
</p>

<a
  href="https://play.google.com"
  target="_blank"
  rel="noopener noreferrer"
>
  <motion.img
    src={PlayStoreBadge}
    alt="Get it on Google Play"
    whileHover={
      shouldReduceMotion
        ? {}
        : {
            scale: 1.05,
            y: -2,
          }
    }
    whileTap={
      shouldReduceMotion
        ? {}
        : {
            scale: 0.97,
          }
    }
    transition={{
      type: "spring",
      stiffness: 400,
      damping: 20,
    }}
    className="w-[180px] h-auto object-contain cursor-pointer"
  />
</a>
        </div>

        {/* Column 1: Services */}
        <div className="flex flex-col gap-6">
          <h4 className="font-hkGrotesk text-[24px] font-bold text-white leading-none">
            Services
          </h4>
          <div className="flex flex-col gap-4">
            <a
              href="#about"
              className="font-hkGrotesk text-[18px] font-medium text-[#F5FFFC]/80 hover:text-orange transition-colors"
            >
              About us
            </a>
          </div>
        </div>

        {/* Column 2: Company */}
        <div className="flex flex-col gap-6">
          <h4 className="font-hkGrotesk text-[24px] font-bold text-white leading-none">
            Company
          </h4>
          <div className="flex flex-col gap-4">
            <a
              href="#privacy"
              className="font-hkGrotesk text-[18px] font-medium text-[#F5FFFC]/80 hover:text-orange transition-colors"
            >
              Privacy and policy
            </a>
            <a
              href="#terms"
              className="font-hkGrotesk text-[18px] font-medium text-[#F5FFFC]/80 hover:text-orange transition-colors"
            >
              Terms of use
            </a>
          </div>
        </div>

        {/* Column 3: Contact */}
        <div className="flex flex-col gap-6">
          <h4 className="font-hkGrotesk text-[24px] font-bold text-white leading-none">
            Contact us
          </h4>
          <div className="flex flex-col gap-4">
            <a
              href="#vendors-info"
              className="font-hkGrotesk text-[18px] font-medium text-[#F5FFFC]/80 hover:text-orange transition-colors"
            >
              Vendors
            </a>
            <a
              href="#courier-info"
              className="font-hkGrotesk text-[18px] font-medium text-[#F5FFFC]/80 hover:text-orange transition-colors"
            >
              Courier
            </a>
            <a
              href="mailto:chopspotsofficial@gmail.com"
              className="font-hkGrotesk text-[18px] font-medium text-[#F5FFFC]/80 hover:text-orange transition-colors break-words"
            >
              chopspotsofficial@gmail.com
            </a>
            <a
              href="tel:+2348123456789"
              className="font-hkGrotesk text-[18px] font-medium text-[#F5FFFC]/80 hover:text-orange transition-colors"
            >
              +234 81 2345 6789
            </a>
          </div>
        </div>
      </Container>

      {/* Copyright Divider & Content */}
      <Container className="mt-[80px] pt-8 border-t border-[#F5FFFC]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-[6px] text-[#F5FFFC]/60 font-hkGrotesk text-[18px]">
          <span className="text-[24px] leading-none">©</span>
          <span>2021 chopspots</span>
        </div>
        <div className="flex items-center gap-6">
          <span className="font-hkGrotesk text-[14px] text-[#F5FFFC]/40">
           Built with React by George Braimoh
          </span>
        </div>
      </Container>
    </motion.footer>
  );
};
export default Footer;
