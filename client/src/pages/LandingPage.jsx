import React, { useEffect, useRef } from 'react';
import NavBar from '../components/NavBar';
import Hero from '../components/Hero';
import gsap from 'gsap';

const LandingPage = () => {
  const navbar = useRef();

  useEffect(() => {
    gsap.fromTo(
      '#navbar',
      {
        opacity: 0,
        y: -20,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 1.2,
        ease: 'power2.out',
      }
    );
  }, []);

  return (
    <div className="w-full min-h-screen flex flex-col gap-0 bg-zinc-900">
      <div id="navbar" ref={navbar} className="z-10">
        <NavBar />
      </div>
      <div className="flex">
        <Hero />
      </div>
    </div>
  );
};

export default LandingPage;
