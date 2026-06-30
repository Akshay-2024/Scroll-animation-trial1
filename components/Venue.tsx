'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';

export default function Venue() {
  return (
    <section className="py-24 md:py-32 bg-royal-purple-light border-t border-gold/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-6xl font-cormorant text-gradient-gold">The Venue</h2>
            
            <div className="space-y-4">
              <h3 className="text-2xl font-playfair text-ivory">The Grand Darbar Hall</h3>
              <p className="text-lg font-inter text-ivory/80 font-light flex items-start">
                <MapPin className="w-5 h-5 text-gold mr-3 mt-1 flex-shrink-0" />
                123 Royal Palace Road, <br/>
                Udaipur, Rajasthan, 313001 <br/>
                India
              </p>
            </div>
            
            <p className="text-ivory/70 font-inter font-light leading-relaxed">
              Our wedding will take place at the historic Grand Darbar Hall, known for its exquisite architecture and royal heritage. We have arranged for valet parking and guest assistance upon arrival.
            </p>

            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 rounded-full border border-gold text-gold hover:bg-gold hover:text-royal-purple transition-colors font-poppins text-sm uppercase tracking-widest"
            >
              <Navigation className="w-4 h-4 mr-2" />
              Get Directions
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="h-[500px] w-full rounded-2xl overflow-hidden border border-gold/30 shadow-[0_0_30px_rgba(212,175,55,0.15)]"
          >
            {/* Simple static map placeholder or embed */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d14512.637372951556!2d73.67389140417482!3d24.583803282218413!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3967e56550a14411%3A0xdbd8c28455b868b0!2sCity%20Palace%2C%20Udaipur!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(100%)' }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
