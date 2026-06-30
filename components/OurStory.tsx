'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function OurStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} className="relative py-24 md:py-32 overflow-hidden bg-royal-purple">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-burgundy/20 rounded-full blur-[120px]"></div>
        <div className="absolute top-[60%] -right-[10%] w-[40%] h-[40%] bg-rose-pink/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16 md:mb-24"
        >
          <h2 className="text-4xl md:text-6xl font-cormorant text-gradient-gold mb-6">Our Story</h2>
          <div className="w-24 h-[1px] bg-gold-dark mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* Image Side */}
          <motion.div 
            style={{ y, opacity }}
            className="relative h-[600px] rounded-t-full rounded-b-3xl overflow-hidden border border-gold/20 shadow-[0_0_50px_rgba(74,14,28,0.3)]"
          >
            {/* Placeholder for couple image */}
            <div className="absolute inset-0 bg-burgundy-light/40 mix-blend-multiply z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Assad and Aparna" 
              className="w-full h-full object-cover"
            />
            {/* Decorative frame overlay */}
            <div className="absolute inset-4 rounded-t-full rounded-b-2xl border border-gold/30 z-20 pointer-events-none"></div>
          </motion.div>

          {/* Text Side */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl md:text-4xl font-playfair text-ivory mb-4">How We Met</h3>
              <p className="text-lg text-ivory/80 leading-relaxed font-inter font-light">
                Our journey began not with a grand gesture, but with a quiet understanding. What started as a serendipitous meeting blossomed into a beautiful friendship, and eventually, a love story that feels like it was written in the stars.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl md:text-4xl font-playfair text-ivory mb-4">The Proposal</h3>
              <p className="text-lg text-ivory/80 leading-relaxed font-inter font-light">
                Under a canopy of stars and surrounded by the gentle glow of fairy lights, a simple question was asked. The answer was a tearful, joyful "yes." Now, we are thrilled to invite you to the next beautiful chapter of our lives.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
