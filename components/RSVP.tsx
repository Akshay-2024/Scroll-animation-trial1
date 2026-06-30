'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function RSVP() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => setSubmitted(true), 1000);
  };

  return (
    <section className="relative py-24 md:py-32 bg-burgundy-light overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-[80px]"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-royal-purple/30 rounded-full blur-[80px]"></div>

      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="glass-panel-gold rounded-3xl p-8 md:p-12 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-cormorant text-gradient-gold mb-4">RSVP</h2>
          <p className="text-ivory/80 font-poppins mb-10">Please let us know if you can make it.</p>

          {submitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-12"
            >
              <h3 className="text-2xl font-playfair text-gold mb-2">Thank You!</h3>
              <p className="text-ivory/90 font-inter">Your RSVP has been received.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 text-left">
              <div>
                <label htmlFor="name" className="block text-ivory/80 font-poppins text-sm mb-2">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  required
                  className="w-full bg-black/20 border border-gold/30 rounded-lg px-4 py-3 text-ivory focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
                  placeholder="Enter your name"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-ivory/80 font-poppins text-sm mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    required
                    className="w-full bg-black/20 border border-gold/30 rounded-lg px-4 py-3 text-ivory focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
                    placeholder="Enter your phone"
                  />
                </div>
                <div>
                  <label htmlFor="guests" className="block text-ivory/80 font-poppins text-sm mb-2">Number of Guests</label>
                  <select 
                    id="guests"
                    className="w-full bg-black/20 border border-gold/30 rounded-lg px-4 py-3 text-ivory focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
                  >
                    <option value="1">1 Person</option>
                    <option value="2">2 People</option>
                    <option value="3">3 People</option>
                    <option value="4">4 People</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-ivory/80 font-poppins text-sm mb-2">Will you attend?</label>
                <div className="flex gap-4">
                  <label className="flex items-center cursor-pointer">
                    <input type="radio" name="attendance" value="yes" defaultChecked className="mr-2 accent-gold" />
                    <span className="text-ivory font-inter text-sm">Joyfully Accept</span>
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input type="radio" name="attendance" value="no" className="mr-2 accent-gold" />
                    <span className="text-ivory font-inter text-sm">Regretfully Decline</span>
                  </label>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-ivory/80 font-poppins text-sm mb-2">Message for the Couple (Optional)</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full bg-black/20 border border-gold/30 rounded-lg px-4 py-3 text-ivory focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors resize-none"
                  placeholder="Leave a message..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full py-4 rounded-lg bg-gradient-to-r from-gold-dark via-gold to-gold-dark text-royal-purple font-poppins font-semibold text-lg uppercase tracking-widest hover:shadow-[0_0_20px_rgba(212,175,55,0.5)] transition-shadow"
              >
                Send RSVP
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
