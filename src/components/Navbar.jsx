import React, { useLayoutEffect } from "react";
import gsap from "gsap";

const Navbar = () => {
    useLayoutEffect(()=>{
       const ctx= gsap.context(()=>{
     let tl = gsap.timeline();

     tl.from("#nav",{
        yPercent: -100,
        duration:1,
        opacity:0,
        ease:"back.out"
     }).from("#logo", {
                xPercent: -100,
                duration: 0.5,
                opacity: 0,
                ease: "back.out"
            }, "-=0.5").from(".navLink", {
                yPercent: 100,
                opacity: 0,
                ease: "back.out",
                stagger: {
                    each: 0.2,
                    from: "start"
                }
            }, "-=0.5").fromTo("#cta", {
                scale: 0.9,
                opacity: 0,

            }, {
                scale: 1,
                opacity: 1,
                duration: 0.3,
                ease: "linear"
            }, "-=0.7")
        })
        return () => ctx.revert()
    },[])

  return (
    <nav className="fixed top-0 left-0 z-50 w-full px-6 py-5" id="nav">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-black/40 px-5 py-3 backdrop-blur-md">

        {/* Logo */}
        <a
          href="#home"
          className="text-2xl font-bold tracking-tighter text-white" id="logo"
        >
          NS<span className="text-lime-400">.</span>
        </a>

        {/* Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#about"
            className="nav-link relative text-sm font-medium text-zinc-400 transition-colors duration-300 hover:text-white navLink"
          >
            About
          </a>

          <a
            href="#skills"
            className="nav-link relative text-sm font-medium  text-zinc-400  transition-colors duration-300 hover:text-white navLink"
          >
            Skills
          </a>

          <a
            href="#projects"
            className="nav-link relative text-sm font-medium text-zinc-400 transition-colors duration-300 hover:text-white navLink"
          >
            Projects
          </a>

          <a
            href="#contact"
            className="nav-link relative text-sm font-medium  text-zinc-400 transition-colors duration-300 hover:text-white navLink "
          >
            Contact
          </a>
        </div>

        {/* CTA */}
        <a
         id="cta"
          href="#contact"
          className="group flex items-center gap-2 rounded-full border border-white/15 bg-white px-4 py-2 text-sm font-medium text-black transition-all duration-300 hover:bg-lime-400"
        >
          <span>Let's talk</span>

          <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
            ↗
          </span>
        </a>
      </div>
    </nav>
  );
};

export default Navbar;