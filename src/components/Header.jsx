import React, { useState } from 'react';
import { Container } from './Container';
import { Button } from './Button';
import LogoImage from "../assets/images/logo.png";
import { motion } from "framer-motion";

export const Logo = () => {
  return (
    <a
      href="/"
      className="flex items-center select-none"
    >
      <img
        src={LogoImage}
        alt="Chopspots"
        className="h-[51px] w-auto object-contain"
      />
    </a>
  );
};

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
   <header className="sticky top-0 z-50 w-full h-[116px] bg-background/80 backdrop-blur-xl border-b border-primaryGreen/5 flex items-center transition-all duration-300">
      <Container className="flex items-center justify-between">
        {/* Logo */}
        <Logo />

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-[48px]">
          <a
            href="#restaurants"
            className="relative group font-commissioner text-[18px] font-medium text-primaryGreen hover:text-[#016547] transition-colors duration-300 py-1"
          >
            Restaurants
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-orange scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
          </a>
          <a
            href="#menu"
            className="relative group font-commissioner text-[18px] font-medium text-primaryGreen hover:text-[#016547] transition-colors duration-300 py-1"
          >
            Menu
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-orange scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
          </a>
          <a
            href="#contact"
            className="relative group font-commissioner text-[18px] font-medium text-primaryGreen hover:text-[#016547] transition-colors duration-300 py-1"
          >
            Contact us
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-orange scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
          </a>
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Button variant="orange-border" className="w-[160px] h-[61px] font-semibold">
            Get the app
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="block md:hidden text-primaryGreen focus:outline-none"
          aria-label="Toggle menu"
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M4 6h16M4 12h16m-7 6h7"
              />
            )}
          </svg>
        </button>
      </Container>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="absolute top-[116px] left-0 w-full bg-background border-b border-primaryGreen/10 px-6 py-6 flex flex-col gap-4 md:hidden shadow-lg z-40">
          <a
            href="#restaurants"
            onClick={() => setIsOpen(false)}
            className="font-commissioner text-[18px] font-medium text-primaryGreen py-2 border-b border-primaryGreen/5"
          >
            Restaurants
          </a>
          <a
            href="#menu"
            onClick={() => setIsOpen(false)}
            className="font-commissioner text-[18px] font-medium text-primaryGreen py-2 border-b border-primaryGreen/5"
          >
            Menu
          </a>
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="font-commissioner text-[18px] font-medium text-primaryGreen py-2 border-b border-primaryGreen/5"
          >
            Contact us
          </a>
          <Button variant="orange-border" className="w-full h-[54px] mt-2 font-semibold">
            Get the app
          </Button>
        </div>
      )}
    </header>
  );
  <motion.img
    src={LogoImage}
    alt="Chopspots"
    className="h-[51px] w-auto object-contain"
    whileHover={{
        scale: 1.04,
    }}
    transition={{
        duration: 0.25,
    }}
/>
};
export default Header;
