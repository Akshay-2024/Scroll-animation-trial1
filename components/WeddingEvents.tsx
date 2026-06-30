'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock } from 'lucide-react';

const events = [
  {
    title: "Mehendi & Sangeet",
    date: "December 10, 2026",
    time: "6:00 PM Onwards",
    location: "The Royal Gardens, Udaipur",
    description: "Join us for an evening of music, dance, and colorful mehendi celebrations as we kick off the wedding festivities.",
  },
  {
    title: "Haldi Ceremony",
    date: "December 11, 2026",
    time: "10:00 AM",
    location: "Courtyard, Taj Lake Palace",
    description: "A traditional haldi ceremony filled with joy, laughter, and the vibrant colors of yellow.",
  },
  {
    title: "Wedding Ceremony",
    date: "December 12, 2026",
    time: "4:00 PM",
    location: "The Grand Darbar Hall",
    description: "The auspicious moment when two souls become one. Witness the sacred rituals and blessings.",
  },
  {
    title: "Grand Reception",
    date: "December 13, 2026",
    time: "7:30 PM",
    location: "Crystal Ballroom",
    description: "Celebrate our union with a grand feast, music, and an unforgettable evening.",
  }
];

export default function WeddingEvents() {
  return (
    <section className="relative py-24 md:py-32 bg-royal-purple-light">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-24"
        >
          <h2 className="text-4xl md:text-6xl font-cormorant text-gradient-gold mb-4">Wedding Events</h2>
          <p className="text-ivory/70 font-inter text-lg">Join us in the celebrations</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {events.map((event, index) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="glass-panel-gold rounded-2xl p-8 relative overflow-hidden group"
            >
              {/* Decorative corner accents */}
              <div className="absolute top-0 left-0 w-16 h-16 border-t border-l border-gold/40 rounded-tl-2xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute bottom-0 right-0 w-16 h-16 border-b border-r border-gold/40 rounded-br-2xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
              
              <h3 className="text-3xl font-playfair text-gold-light mb-6 group-hover:text-gold transition-colors">{event.title}</h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex items-center text-ivory/90 font-poppins">
                  <Calendar className="w-5 h-5 mr-4 text-gold" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center text-ivory/90 font-poppins">
                  <Clock className="w-5 h-5 mr-4 text-gold" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center text-ivory/90 font-poppins">
                  <MapPin className="w-5 h-5 mr-4 text-gold" />
                  <span>{event.location}</span>
                </div>
              </div>

              <p className="text-ivory/70 font-inter font-light leading-relaxed">
                {event.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
