'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function Family() {
  return (
    <section className="py-24 md:py-32 bg-royal-purple">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-cormorant text-gradient-gold mb-4">With the Blessings of</h2>
          <div className="w-16 h-[1px] bg-gold-dark mx-auto mt-6"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-playfair text-rose-pink uppercase tracking-widest mb-8">Bride's Family</h3>
            <div className="space-y-2">
              <p className="text-xl font-cormorant text-ivory">Mr. Ramesh Sharma</p>
              <p className="text-sm font-inter text-gold-light/80 italic">&</p>
              <p className="text-xl font-cormorant text-ivory">Mrs. Sunita Sharma</p>
            </div>
            <p className="text-sm font-poppins text-ivory/50 uppercase tracking-widest pt-4">Parents</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-playfair text-rose-pink uppercase tracking-widest mb-8">Groom's Family</h3>
            <div className="space-y-2">
              <p className="text-xl font-cormorant text-ivory">Mr. Tariq Khan</p>
              <p className="text-sm font-inter text-gold-light/80 italic">&</p>
              <p className="text-xl font-cormorant text-ivory">Mrs. Zoya Khan</p>
            </div>
            <p className="text-sm font-poppins text-ivory/50 uppercase tracking-widest pt-4">Parents</p>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
