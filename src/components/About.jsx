import React, { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const About = () => {
  useLayoutEffect(() => {
    const abt = gsap.context(() => {
      const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#about",
        start: "top 75%",
        toggleActions: "play none none reverse",
      },
    });

      // Section label
      tl.from(".about-label", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
      })

        .from(
          ".left1",
          {
            y: 80,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
          },
          "-=0.25",
        )

        // Description
        .from(
          ".about-content",
          {
            y: 40,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.4",
        )

        // Stats
        .from(
          ".about-stat",
          {
            y: 30,
            opacity: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=0.25",
        );
    });

    return () => abt.revert();
  }, []);

  return (
    <section
      id="about"
      className="border-t border-white/10 bg-[#080808] py-32 text-white"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mb-20">
          <p className="about-label text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
            01 / About
          </p>
        </div>

        {/* Main Content */}
        <div className="grid gap-16 md:grid-cols-[1.4fr_0.6fr] md:gap-24">
          {/* Main Heading */}
          <div>
            <h2 className="about-heading max-w-5xl text-5xl font-medium leading-[0.95] tracking-[-0.045em] sm:text-6xl md:text-7xl lg:text-8xl">
              <span className="left1 block">
                I'm a developer who enjoys turning
              </span>

              <span className="left1 block text-lime-400">ideas</span>

              <span className="left1 block">into digital experiences.</span>
            </h2>
          </div>

          {/* Description */}
          <div className="about-content self-end">
            <p className="mb-6 text-base leading-7 text-zinc-400 md:text-lg">
              I'm currently pursuing BCA and building modern web applications
              using React, JavaScript and Node.js.
            </p>

            <p className="mb-8 text-base leading-7 text-zinc-400 md:text-lg">
              I enjoy learning new technologies and turning what I learn into
              real-world projects with clean and responsive interfaces.
            </p>

            {/* Location */}
            <div className="flex items-center gap-2 text-sm text-zinc-300">
              <span className="h-2 w-2 rounded-full bg-lime-400"></span>

              <span>Based in India</span>

              <span className="text-lime-400">↗</span>
            </div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-28 grid border-t border-white/10 pt-8 sm:grid-cols-3">
          {/* Stat 1 */}
          <div className="about-stat border-b border-white/10 pb-8 sm:border-b-0 sm:border-r sm:pr-8">
            <p className="mb-2 text-xs uppercase tracking-[0.15em] text-zinc-600">
              Focus
            </p>

            <p className="text-2xl font-medium text-white">Frontend</p>
          </div>

          {/* Stat 2 */}
          <div className="about-stat border-b border-white/10 py-8 sm:border-b-0 sm:px-8">
            <p className="mb-2 text-xs uppercase tracking-[0.15em] text-zinc-600">
              Stack
            </p>

            <p className="text-2xl font-medium text-white">React + Node</p>
          </div>

          {/* Stat 3 */}
          <div className="about-stat pt-8 sm:border-l sm:border-white/10 sm:pl-8">
            <p className="mb-2 text-xs uppercase tracking-[0.15em] text-zinc-600">
              Currently
            </p>

            <p className="text-2xl font-medium text-white">Building</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
