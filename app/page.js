'use client';
import React, { use } from 'react';
import Hero from '@/components/Hero';
import { useEffect } from 'react';
import About from '@/components/About';
import Services from '@/components/Services';
import Footer from '@/components/Footer';

export default function Home() {
  useEffect(() => {
    let scroll;
    (async () => {
      const LocomotiveScroll = (await import('locomotive-scroll')).default;
      const container = document.querySelector('[data-scroll-container]');
      if (!container) return;
      scroll = new LocomotiveScroll({
        el: container,
        smooth: true,
      });
    })();

    return () => {
      if (scroll) {
        try {
          scroll.destroy();
        } catch {}
      }
    };
  }, []);
         

  return (
    <main data-scroll-container className="min-h-screen ">
      <Hero  />
      <About />
      <Services />
      <Footer />
    </main>
  );
}
