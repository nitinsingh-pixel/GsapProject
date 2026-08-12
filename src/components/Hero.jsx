import gsap from "gsap";
import { Send } from "lucide-react";
import { useLayoutEffect } from "react";

const Hero = () => {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.8 });

      tl.from("#availability", {
        opacity: 0,
        yPercent: -100,
        ease: "back.out",
        duration: 0.8,
      })
        .from(
          "#heroIntro",
          {
            yPercent: 30,
            duration: 0.4,
            opacity: 0,
            ease: "back.out",
          },
          "-=0.5",
        )
        .from(".title", {
          yPercent: 30,
          opacity: 0,
          ease: "back.out",
          duration: 0.8,
          stagger: {
            each: 0.2,
            from: "start",
          },
        })
        .from(
          "#heroDescription",
          {
            y: 30,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.5",
        )
        .fromTo(
          ".heroBtn",
          {
            opacity: 0,
            scale: 0.9,
          },
          {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=0.2",
        )
        .from(
          "#heroPhoto",
          {
            opacity: 0,
            x: 80,
            scale: 0.92,
            duration: 1,
            ease: "elastic.out",
          },
          "-=0.6",
        )
        .from(
          "#photoLabel",
          {
            opacity: 0,
            y: 20,
            duration: 0.5,
            ease: "power3.out",
          },
          "-=0.5",
        )
        .from(
          "#scrollIndicator",
          {
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.3",
        );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden bg-[#080808] px-6 pt-32 text-white sm:px-10 lg:px-16"
    >
      {/* Background Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Violet Glow - Right */}
      <div className="pointer-events-none absolute -right-40 top-1/4 h-125 w-125 rounded-full bg-violet-600/10 blur-[140px]" />

      {/* Violet Glow - Photo */}
      <div className="pointer-events-none absolute right-[10%] top-[25%] hidden h-112.5 w-87.5 rounded-full bg-violet-600/20 blur-[120px] lg:block" />

      {/* Main Container */}
      <div className="relative mx-auto w-full max-w-7xl">
        {/* Main Grid */}
        <div className="grid min-h-[calc(100vh-8rem)] items-center gap-12 lg:grid-cols-[1.15fr_0.65fr] lg:gap-16">
          {/* ================= LEFT CONTENT ================= */}

          <div className="max-w-6xl">
            {/* Availability */}
            <div
              id="availability"
              className="mb-8 flex w-fit items-center gap-3 rounded-full border border-white/10 bg-white/3 px-4 py-2 backdrop-blur-sm"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-60" />

                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-violet-500" />
              </span>

              <span className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-400">
                Available for work
              </span>
            </div>

            {/* Intro */}
            <p
              id="heroIntro"
              className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-zinc-500"
            >
              Full Stack Developer · India
            </p>

            {/* Main Heading */}
            <h1
              id="heroTitle"
              className="max-w-6xl text-[clamp(4rem,8vw,8rem)] font-semibold leading-[0.86] tracking-[-0.07em]"
            >
              <span className="title block">Building</span>

              <span className="title block">
                <span className="text-zinc-500">digital</span> experiences
              </span>

              <span className="relative inline-block text-violet-500">
                <span className="title">that matter.</span>

                <span className="absolute -right-5 top-0 h-3 w-3 rounded-full bg-violet-500 shadow-[0_0_30px_rgba(139,92,246,0.8)]" />
              </span>
            </h1>

            {/* Bottom Content */}
            <div className="mt-12 flex flex-col gap-8">
              {/* Description */}
              <p
                id="heroDescription"
                className="max-w-xl text-base leading-7 text-zinc-400 sm:text-lg"
              >
                I design and build fast, modern web applications with a focus on
                clean interfaces, thoughtful interactions, and scalable
                technology.
              </p>

              {/* Buttons */}
              <div
                id="heroButtons"
                className="flex flex-wrap items-center gap-3"
              >
                <a
                  href="#projects"
                  className="heroBtn group flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition-all duration-300 hover:bg-violet-500 hover:text-white"
                >
                  View my work
                  <span className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                    <Send size={20} />
                  </span>
                </a>

                <a
                  href="#contact"
                  className="heroBtn rounded-full border border-white/10 bg-white/3 px-6 py-3.5 text-sm font-medium text-zinc-300 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.07] hover:text-white"
                >
                  Let's talk
                </a>
              </div>
            </div>
          </div>

          {/* ================= RIGHT PHOTO ================= */}

          <div className="relative mx-auto w-full max-w-107.5 lg:ml-auto">
            {/* Outer Glow */}
            <div className="absolute -inset-4 rounded-4xl bg-violet-600/10 blur-2xl" />

            {/* Photo Container */}
            <div
              id="heroPhoto"
              className="group relative aspect-4/5 overflow-hidden rounded-4xl border border-white/10 bg-zinc-900 shadow-2xl"
            >
              {/* Image */}
              <img
                src="/hero-photo.jpg"
                alt="Nitin - Full Stack Developer"
                className="h-full w-full scale-[1.15] object-cover objecty-[50%_35%] brightness-[0.92] contrast-[1.1] saturate-[0.95]"
              />

              {/* Dark Gradient */}
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-transparent" />

              {/* Violet Gradient */}
              <div className="absolute inset-0 bg-linear-to-br from-violet-500/10 via-transparent to-transparent" />

              {/* Photo Border */}
              <div className="pointer-events-none absolute inset-3 rounded-3xl border border-white/10" />

              {/* Bottom Text */}
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
                    Developer
                  </p>

                  <p className="mt-1 text-xl font-medium text-white">
                    Nitin Singh
                  </p>
                </div>

                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/30 text-lg backdrop-blur-md">
                  ↗
                </span>
              </div>
            </div>

            {/* Floating Label */}
            <div
              id="photoLabel"
              className="absolute -bottom-5 -left-5 hidden rounded-full border border-white/10 bg-[#101010]/90 px-4 py-2.5 backdrop-blur-md sm:block"
            >
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-violet-500 shadow-[0_0_15px_rgba(139,92,246,0.8)]" />

                <span className="text-xs uppercase tracking-[0.15em] text-zinc-400">
                  Available
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div
          id="scrollIndicator"
          className="flex items-center justify-between border-t border-white/8 py-5"
        >
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-zinc-600">
            <span>Scroll to explore</span>

            <span className="h-px w-10 bg-zinc-700" />

            <span>↓</span>
          </div>

          <div className="hidden text-xs tracking-[0.2em] text-zinc-600 sm:block">
            01 / 04
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
