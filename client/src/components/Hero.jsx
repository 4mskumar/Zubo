import React, { useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";
import { AvatarCircles } from "./magicui/avatar-circles";

import Autoplay from "embla-carousel-autoplay";
import BelowHero from "./BelowHero";
import { TextAnimate } from "./magicui/text-animate";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger)

const Hero = () => {
  const avatars = [
    {
      imageUrl:
        "https://i.pinimg.com/1200x/98/d1/47/98d147dbac4c8545ae7330c92d9ca113.jpg",
    },
    {
      imageUrl:
        "https://i.pinimg.com/736x/35/e3/03/35e303c92c3408fccb3dbd130e5c60f4.jpg",
    },
    {
      imageUrl:
        "https://i.pinimg.com/736x/be/75/2e/be752e245d5bebc93a9246e983a7acee.jpg",
    },
    {
      imageUrl:
        "https://i.pinimg.com/736x/7e/12/df/7e12df53c7b31030a5bb89b621dca30e.jpg",
    },
    {
      imageUrl:
        "https://i.pinimg.com/736x/60/83/e3/6083e3226f92d3f176fc20741796d2a9.jpg",
    },
    {
      imageUrl:
        "https://i.pinimg.com/736x/a9/5f/98/a95f98460dca73126d6e23100eed52c6.jpg",
    },
    {
      imageUrl:
        "https://i.pinimg.com/736x/e2/97/ff/e297ffa815a21eeb8006649cb104b47d.jpg",
    },
    {
      imageUrl:
        "https://i.pinimg.com/736x/5b/5c/54/5b5c54ac2d34e21b45d7ea5600f6066a.jpg",
    },
  ];

  const testimonials = [
    {
      name: "Ananya Sharma",
      image: "https://i.pravatar.cc/100?img=11",
      message:
        "Zubo lets me talk to strangers and express freely. It’s thrilling and oddly comforting.",
    },
    {
      name: "Ritik Verma",
      image: "https://i.pravatar.cc/100?img=12",
      message:
        "I met some amazing minds through Zubo. Truly the unknown can be magical.",
    },
    {
      name: "Atif Iqbal",
      image: "https://i.pravatar.cc/100?img=13",
      message:
        "No usernames, no filters — just real, honest chats. Zubo is unique.",
    },
    {
      name: "Aditya Kumar",
      image:
        "https://i.pinimg.com/736x/e2/97/ff/e297ffa815a21eeb8006649cb104b47d.jpg",
      message: "Zubo is amazing. Helped me a lot.",
    },
    {
      name: "Karan Arora",
      image:
        "https://i.pinimg.com/736x/7e/12/df/7e12df53c7b31030a5bb89b621dca30e.jpg",
      message:
        "The idea of this application is so simple but so so so effective. Loved ittttt!",
    },
  ];

  useEffect(() => {
    const tl = gsap.timeline();
  
    tl.fromTo("#subtext", {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: "power2.out"
    }, {
      opacity: 1,
      y: 0,
      delay: 1,
      duration: 0.8,
      ease: "power2.out"

    }, '-=0.5').
    fromTo("#cta", {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: "power2.out"
    }, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power2.out"

    } , '-=0.5').
    fromTo("#avatar", {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: "power2.out"
    }, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power2.out"

    })


  }, []);


  

  return (
    <div className="w-full bg-zinc-900 h-full">
  <div className="flex flex-col px-4 pb-10 gap-6 mt-20 justify-center items-center text-center">
    {/* Tagline */}
    <h1 className="border-[2px] border-green-500 bg-green-300/30 text-white font-medium tracking-tight text-sm sm:text-base md:text-xl lowercase px-4 py-2 rounded-full">
      Break The Ice. Meet The Unknown
    </h1>

    {/* Main animated heading */}
    <h1>
      <TextAnimate
        animation="slideUp"
        startOnView={true}
        by="line"
        as="p"
        className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl leading-tight sm:leading-[4rem] lg:leading-[5rem] text-center text-white font-semibold lowercase tracking-tight"
      >
        {`Start Conversations Beyond \nYour Circle`}
      </TextAnimate>
    </h1>

    {/* Subtext */}
    <p
      id="subtext"
      className="text-sm sm:text-base mt-2 tracking-tight text-zinc-400 font-normal text-center lg:w-1/3 sm:w-4/5 md:w-2/3"
    >
      Zubo lets you chat with anyone, anywhere. No limits, no awkward intros—just pure,
      unfiltered conversations with strangers & friends alike.
    </p>

    {/* CTA Button */}
    <a id="cta" className="mt-8" href="/login">
      <Button
        className="cursor-pointer text-sm sm:text-base font-semibold tracking-tight hover:bg-white/50 border-none transition-all duration-200 lowercase"
        variant="outline"
      >
        Start Chatting Now with
      </Button>
    </a>

    {/* Avatar */}
    <div id="avatar">
      <AvatarCircles className="mt-2" numPeople={49} avatarUrls={avatars} />
    </div>
  </div>

  {/* BelowHero component */}
  {
    window.innerWidth >1000 && (
    <div className="imageDiv">
      <BelowHero />
    </div>

    )
  }

  {/* Testimonials Section */}
  <div className="bg-zinc-900 pt-10 flex flex-col items-center w-full h-full relative px-4">
    <TextAnimate
      animation="slideUp"
      className="text-white text-center w-full sm:w-4/5 md:w-2/3 text-2xl sm:text-4xl md:text-6xl font-semibold tracking-tight mb-6"
      startOnView={true}
      by="word"
    >
      Don’t trust us? Know what our users have to say
    </TextAnimate>

    <div className="w-full max-w-7xl mx-auto py-8">
      <Carousel
        plugins={[
          Autoplay({
            delay: 4000,
          }),
        ]}
      >
        <CarouselContent>
          {testimonials.map((t, i) => (
            <CarouselItem
              key={i}
              className="basis-full sm:basis-1/2 lg:basis-1/3 px-2 sm:px-4 mb-4"
            >
              <div className="bg-zinc-800 rounded-xl p-5 sm:p-6 text-white shadow-md h-full flex flex-col items-start justify-start">
                <div className="flex items-center gap-4 mb-3">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover"
                  />
                  <p className="text-base sm:text-lg font-semibold">
                    {t.name}
                  </p>
                </div>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  “{t.message}”
                </p>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  </div>
</div>
  );
};

export default Hero;
