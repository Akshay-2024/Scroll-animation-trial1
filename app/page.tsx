import React from 'react';
import CanvasAnimation from '@/components/CanvasAnimation';
import OurStory from '@/components/OurStory';
import WeddingEvents from '@/components/WeddingEvents';
import Countdown from '@/components/Countdown';
import Gallery from '@/components/Gallery';
import Family from '@/components/Family';
import Venue from '@/components/Venue';
import RSVP from '@/components/RSVP';

export default function Home() {
  return (
    <main className="w-full h-full">
      {/* 1. Cinematic Scroll-driven Canvas Hero */}
      <CanvasAnimation />

      {/* 2. The Couple's Story */}
      <OurStory />

      {/* 3. Waiting for the Big Day (Countdown) */}
      <Countdown />

      {/* 4. Wedding Events Timeline */}
      <WeddingEvents />

      {/* 5. Gallery / Moments */}
      <Gallery />

      {/* 6. Families */}
      <Family />

      {/* 7. Venue & Map */}
      <Venue />

      {/* 8. RSVP Form */}
      <RSVP />
    </main>
  );
}
