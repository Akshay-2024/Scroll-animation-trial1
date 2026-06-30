'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 286;

export default function CanvasAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const text1Ref = useRef<HTMLDivElement>(null); // Om & Shree Ganeshaya
  const text2Ref = useRef<HTMLDivElement>(null); // Invite text
  const text3Ref = useRef<HTMLDivElement>(null); // Names
  const coverTextRef = useRef<HTMLDivElement>(null); // Initial cover text
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    // Set canvas dimensions
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const images: HTMLImageElement[] = [];
    const sequence = { frame: 1 };

    // Preload images
    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      const num = i.toString().padStart(3, '0');
      img.src = `/frames/ezgif-frame-${num}.jpg`;
      images.push(img);
    }

    const render = () => {
      if (images[sequence.frame - 1] && images[sequence.frame - 1].complete) {
        // Draw image covering the canvas (preserve aspect ratio, crop if needed)
        const img = images[sequence.frame - 1];
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);
        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(img, 0, 0, img.width, img.height, centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
      }
    };

    if (images[0].complete) {
      render();
    } else {
      images[0].onload = render;
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        pin: true,
        scrub: 1.5, // slightly more smoothing for premium feel
        start: 'top top',
        end: '+=5000', // Long scroll duration for 286 frames
      }
    });

    // Frame sequence
    tl.to(sequence, {
      frame: FRAME_COUNT,
      snap: 'frame',
      ease: 'none',
      onUpdate: render,
      duration: 1
    }, 0);

    // Text Animations (Adjusted timings 0 to 1 based on timeline duration)
    
    // Cover text and Scroll indicator fades out immediately
    tl.to(coverTextRef.current, { opacity: 0, filter: 'blur(10px)', duration: 0.05 }, 0);
    tl.to(scrollIndicatorRef.current, { opacity: 0, duration: 0.05 }, 0);

    // 1. Ganesha text (e.g. frame 20 to 60)
    tl.fromTo(text1Ref.current, 
      { opacity: 0, y: 30, filter: 'blur(8px)' }, 
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.05, ease: 'power2.out' }, 
      0.08
    )
    .to(text1Ref.current, { opacity: 0, y: -30, filter: 'blur(8px)', duration: 0.05, ease: 'power2.in' }, 0.25);

    // 2. Invite text (e.g. frame 90 to 140)
    tl.fromTo(text2Ref.current, 
      { opacity: 0, scale: 0.95, filter: 'blur(10px)' }, 
      { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.08, ease: 'power2.out' }, 
      0.35
    )
    .to(text2Ref.current, { opacity: 0, y: -40, filter: 'blur(10px)', duration: 0.08, ease: 'power2.in' }, 0.55);

    // 3. Names text (e.g. frame 180 to end)
    tl.fromTo(text3Ref.current, 
      { opacity: 0, scale: 1.05, filter: 'blur(15px)' }, 
      { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.1, ease: 'power3.out' }, 
      0.70
    )
    // names stay until the very end, maybe slightly fade out at the very very end to transition
    .to(text3Ref.current, { opacity: 0, duration: 0.05 }, 0.98);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      render();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="canvas-container bg-black relative z-10">
      <canvas ref={canvasRef} className="w-full h-full object-cover opacity-80" />
      
      {/* Texture overlay for cinematic feel */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 pointer-events-none mix-blend-overlay"></div>
      
      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.7)_100%)] pointer-events-none"></div>

      {/* Overlays */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center p-4 z-20">
        
        {/* Initial Cover */}
        <div ref={coverTextRef} className="absolute flex flex-col items-center justify-center will-change-transform">
          <h1 className="text-4xl md:text-6xl text-ivory font-cormorant tracking-widest drop-shadow-lg mb-6">Welcome to the Wedding of</h1>
          <div className="flex items-center gap-6">
            <span className="text-5xl md:text-7xl text-gradient-gold font-playfair drop-shadow-lg">Assad</span>
            <span className="text-3xl text-rose-pink font-poppins">&</span>
            <span className="text-5xl md:text-7xl text-gradient-gold font-playfair drop-shadow-lg">Aparna</span>
          </div>
        </div>

        {/* Om & Ganesha */}
        <div ref={text1Ref} className="absolute opacity-0 flex flex-col items-center justify-center will-change-transform">
          <h1 className="text-6xl md:text-8xl text-gradient-gold font-cinzel mb-4 drop-shadow-[0_0_15px_rgba(212,175,55,0.5)]">ॐ</h1>
          <h2 className="text-3xl md:text-5xl text-ivory font-cormorant tracking-widest drop-shadow-lg">Shree Ganeshaya Namah</h2>
        </div>

        {/* Invite Text */}
        <div ref={text2Ref} className="absolute opacity-0 flex flex-col items-center justify-center space-y-6 will-change-transform">
          <p className="text-xl md:text-2xl text-gold-light font-playfair italic drop-shadow-md">Together with their families</p>
          <h2 className="text-3xl md:text-6xl text-ivory font-cormorant tracking-wider drop-shadow-xl">We joyfully invite you</h2>
          <p className="text-2xl md:text-3xl text-gold font-cinzel drop-shadow-md">To Our Wedding Celebration</p>
        </div>

        {/* Couple Names */}
        <div ref={text3Ref} className="absolute opacity-0 flex flex-col items-center justify-center space-y-8 will-change-transform">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12">
            <h1 className="text-6xl md:text-9xl text-gradient-gold font-cormorant drop-shadow-[0_0_20px_rgba(212,175,55,0.4)]">Assad</h1>
            <span className="text-4xl md:text-6xl text-rose-pink font-poppins animate-pulse">♡</span>
            <h1 className="text-6xl md:text-9xl text-gradient-gold font-cormorant drop-shadow-[0_0_20px_rgba(212,175,55,0.4)]">Aparna</h1>
          </div>
          <div className="space-y-4 pt-8">
            <p className="text-xl md:text-3xl text-ivory font-playfair tracking-[0.3em] uppercase drop-shadow-lg">Wedding Invitation</p>
            <p className="text-2xl md:text-4xl text-gold-light font-cinzel drop-shadow-lg">Save The Date</p>
            <p className="text-xl md:text-2xl text-ivory font-poppins font-light tracking-widest">December 12, 2026</p>
          </div>
        </div>

      </div>
      
      {/* Scroll indicator */}
      <div ref={scrollIndicatorRef} className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-gold-light animate-bounce z-20">
        <p className="font-poppins text-xs md:text-sm uppercase tracking-widest mb-2 opacity-80">Scroll to Continue</p>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gold-light to-transparent opacity-80"></div>
      </div>
    </div>
  );
}
