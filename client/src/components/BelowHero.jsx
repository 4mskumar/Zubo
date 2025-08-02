import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { MarqueeDemo } from "./Marquee";
import { TextReveal } from "./magicui/text-reveal";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger)

const BelowHero = () => {
  const imageDiv = useRef()

  useEffect(() => {
    gsap.fromTo(imageDiv.current, {
      opacity: 0,
      y: -30
    },{
      opacity: 1,
      y: 0,
      duration: 1,
      // delay: 1,
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: imageDiv.current,
        start: 'top 60%',
        end: 'top 20%',
        // scrub: true,
        // markers: true,
      },
    })
  }, [])
  useEffect(() => {
    gsap.to("#chat", {
      yoyo: true,
      repeat: -1,
      duration: 2,
      delay: 1,
      y: 6,
      ease: "power2.inOut",
    });
    gsap.to("#text", {
      yoyo: true,
      repeat: -1,
      duration: 2.4,
      delay: 1.4,
      x: 6,
      ease: "power2.inOut",
    });
    gsap.to("#send", {
      yoyo: true,
      repeat: -1,
      duration: 2,
      delay: 0.5,
      y: 4,
      x: 3,
      ease: "power2.inOut",
    });
  }, []);

  return (
    <div  className="px-48 bg-[#1B191F] w-full h-full">
      <div ref={imageDiv}className="flex relative justify-center">
        <img className="scale-85 " src="/images/main.jpg" />
        <img
          id="chat"
          src="/images/chat.png"
          className="absolute top-14 right-[19rem] scale-85"
        />
        <img
          id="text"
          src="/images/text.png"
          className="absolute top-40 left-[21rem] scale-80"
        />
        <img
          id="send"
          src="/images/send.png"
          className="absolute bottom-20 left-1/4 scale-85"
        />
      </div>

    </div>
  );
};

export default BelowHero;
