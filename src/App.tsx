/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import Lenis from 'lenis';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import BackgroundSlideshow from './components/layout/BackgroundSlideshow';
import BackgroundMesh from './components/layout/BackgroundMesh';
import Hero from './components/home/Hero';
import QuickAccess from './components/home/QuickAccess';
import AboutSnippet from './components/home/AboutSnippet';
import Departments from './components/home/Departments';
import Services from './components/home/Services';
import Doctors from './components/home/Doctors';
import Emergency from './components/home/Emergency';
import Testimonials from './components/home/Testimonials';

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="bg-slate-950 min-h-screen text-white font-sans selection:bg-teal-200 selection:text-teal-900 relative overflow-x-hidden">
      {/* Global Background Elements */}
      <BackgroundSlideshow />
      <BackgroundMesh />
      <div className="fixed inset-0 bg-noise opacity-[0.03] z-0 pointer-events-none" />
      <div className="fixed inset-0 bg-grid-pattern opacity-60 z-0 pointer-events-none" />
      
      <div className="relative z-10 w-full overflow-hidden">
        <Navbar />
        <QuickAccess />
        
        <main className="pb-20 md:pb-0 relative z-20 bg-transparent flex flex-col">
          <Hero />
          <AboutSnippet />
          <Emergency />
          <Departments />
          <Services />
          <Doctors />
          <Testimonials />
        </main>
  
        <Footer />
      </div>
    </div>
  );
}
