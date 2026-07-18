import React from 'react';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { DownloadSection } from '../components/DownloadSection';
import { FeatureCard } from '../components/FeatureCard';
import { VendorCard } from '../components/VendorCard';
import { Footer } from '../components/Footer';
import { Container } from '../components/Container';
import { motion, useReducedMotion } from 'framer-motion';

export const Home = () => {
  const shouldReduceMotion = useReducedMotion();

  const titleVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const gridContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col w-full overflow-x-hidden">
      {/* 1. Header */}
      <Header />

      {/* 2. Hero Section */}
      <main className="flex-grow">
        <Hero />

        {/* 3. Download Section (Orange Background) */}
        <div id="download">
          <DownloadSection />
        </div>

        {/* 4. How to Use Section (Dark Green Background) */}
        <section id="menu" className="w-full bg-[#014A34] py-[100px] relative overflow-hidden">
          
          {/* Subtle background abstract shapes */}
          <div className="absolute left-0 bottom-0 pointer-events-none opacity-5">
            <svg width="389" height="450" viewBox="0 0 389 450" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
              <rect x="-100" y="50" width="389" height="450" rx="30" stroke="currentColor" strokeWidth="4" />
            </svg>
          </div>

          <Container className="flex flex-col items-center">
            {/* Heading and Underline */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={titleVariants}
              className="flex flex-col items-center mb-[80px] text-center select-none"
            >
              <h2 className="font-hkGrotesk text-[36px] md:text-[48px] font-bold text-white mb-2 leading-none">
                How to use chopspots
              </h2>
              <div className="w-[200px] sm:w-[333px] h-[11px] bg-orange rounded-full" />
            </motion.div>

            {/* Alternating Feature Rows */}
            <div className="flex flex-col gap-[100px] w-full">
              <FeatureCard
                number={1}
                tagline="Pick a vendor now"
                title="We are providing a list of top vendors around you, letting you rate their services to serve you better."
                cardTitle="Pick vendor"
                cardDesc="Select from list of curated food vendors"
              />
              <FeatureCard
                number={2}
                tagline="Pick a food now"
                title="We are providing you a list of the food items available at your vendor’s store."
                cardTitle="Pick a food"
                cardDesc="Select from list of available food at your vendors’"
                isReversed={true}
              />
              <FeatureCard
                number={3}
                tagline="Place an order now"
                title="We are providing multiply payment methods on our platform, helping avoid save the stress of cash payment."
                cardTitle="Place order"
                cardDesc="Select how you want to pay"
              />
            </div>
          </Container>
        </section>

        {/* 5. Food Vendors Section */}
        <section id="restaurants" className="w-full py-[100px] bg-background">
          <Container className="flex flex-col items-center">
            
            {/* Heading and Underline */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={titleVariants}
              className="flex flex-col items-center mb-6 text-center select-none"
            >
              <h2 className="font-hkGrotesk text-[36px] md:text-[48px] font-bold text-primaryGreen mb-2 leading-none">
                Food vendors
              </h2>
              <div className="w-[180px] sm:w-[230px] h-[11px] bg-orange rounded-full" />
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={titleVariants}
              className="font-hkGrotesk text-[20px] md:text-[24px] lg:text-[36px] font-medium text-primaryGreen/80 text-center mb-[80px] max-w-[712px] leading-[28px] md:leading-[44px]"
            >
              Here are some of the food vendors currently <br className="hidden md:inline" /> available on our mobile app
            </motion.p>

            {/* Vendors Grid (Staggered load) */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={gridContainerVariants}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[15px] justify-items-center w-full max-w-[1245px]"
            >
              <VendorCard name="Chief N Baker" iconType="chef" />
              <VendorCard name="Yums Delivery" iconType="delivery" />
              <VendorCard name="Stone Castle" iconType="castle" />
              <VendorCard name="Bee’s Icecream" iconType="icecream" />
              <VendorCard name="Hasinnah" iconType="bowl" />
              <VendorCard name="Emekus" iconType="utensils" />
            </motion.div>

          </Container>
        </section>
      </main>

      {/* 6. Footer */}
      <Footer />
    </div>
  );
};
export default Home;
