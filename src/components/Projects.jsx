import React, { useLayoutEffect } from "react";
import { ArrowUpRight } from "lucide-react";

import skymart from "../assets/projects/skymart.png";
import productivity from "../assets/projects/productivity.png";
import reduxTodo from "../assets/projects/redux-todo.png";
import gsap, { Elastic } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
 useLayoutEffect(() => {
    const pj = gsap.context(() => {

        let tl = gsap.timeline({
            scrollTrigger: {
                trigger: "#projects",
                start: "top 75%",
                toggleActions: "play none none reverse",
            }
        });

        tl.fromTo(
            ".project-title",
            {
                y: 100,
                scale: 0.8,
                opacity: 0,
            },
            {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 1,
                ease: "power3.out",
            },
            "-=0.5"
        )

        .from(
            ".project-para",
            {
                xPercent: 100,
                opacity: 0,
                duration: 0.8,
                ease: "power3.out",
            }
        )

        .from(
            ".main-proj",
            {
                yPercent: 100,
                opacity: 0,
                duration: 0.6,
                ease: "power1.out",
            },
            "-=1"
        )

        .fromTo(
            "#Skymart",
            {
                y: 80,
                scale: 0.8,
                opacity: 0,
            },
            {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 0.7,
                ease: "power3.out",
            },
            "-=1"
        )
        .from(".dashboard",{
            xPercent:-120,
            opacity:1,
            duration:0.6,
            ease:"back.out"
        },"-=0.7").from(".task-manager",{
             xPercent:+120,
            opacity:1,
            duration:0.6,
            ease:"back.out"
        });

    });

    return () => pj.revert();
}, []);
    return (
        <section
            id="projects"
            className="border-t border-white/10 bg-[#080808] py-32 text-white"
        >

            <div className="mx-auto max-w-7xl px-6">


                {/* ================= HEADER ================= */}

                <div className="mb-20">

                    <p
                        className="project-label mb-6 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500"
                    >
                        02 / Selected Work
                    </p>

                    <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">

                        <h2
                            className="project-title max-w-4xl text-5xl font-medium leading-[0.95] tracking-[-0.045em] sm:text-6xl md:text-7xl lg:text-8xl"
                        >
                            Projects I've built
                            <br />

                            <span className="text-zinc-500">
                                while learning.
                            </span>
                        </h2>


                        <p
                            className="project-intro max-w-sm text-base leading-7 text-zinc-500 project-para"
                        >
                            A collection of real-world projects where
                            I've explored React, APIs, Redux and modern
                            responsive interfaces.
                        </p>

                    </div>

                </div>


                {/* ================================================= */}
                {/* FEATURED PROJECT - SKYMART */}
                {/* ================================================= */}

                <article className="project-card group">


                    {/* Screenshot */}

                    <div className="relative overflow-hidden rounded-4xl border border-white/10 bg-[#111] main-proj">

                        {/* Glow */}

                        <div className="pointer-events-none absolute -inset-10 bg-violet-500/10 opacity-0 blur-[100px] transition-opacity duration-700 group-hover:opacity-100" />


                        {/* Image */}

                        <div className="relative aspect-video overflow-hidden">

                            <img
                                src={skymart}
                                alt="SkyMart e-commerce project"
                                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                            />


                            {/* Overlay */}

                            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent opacity-60" />


                            {/* View button */}

                            <a
                                href="https://skymart-lilac.vercel.app/"
                                target="_blank"
                                rel="noreferrer"
                                className="absolute right-6 top-6 flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white opacity-0 backdrop-blur-md transition-all duration-500 group-hover:opacity-100"
                            >
                                <ArrowUpRight size={22} />
                            </a>

                        </div>

                    </div>


                    {/* Project information */}

                    <div className="mt-8 flex flex-col justify-between gap-8 md:flex-row">

                        <div id="Skymart">

                            <div className="mb-4 flex items-center gap-3">

                                <span className="text-xs text-zinc-600">
                                    01
                                </span>

                                <span className="h-px w-8 bg-zinc-700" />

                                <span className="text-xs uppercase tracking-[0.15em] text-zinc-500">
                                    Featured Project
                                </span>

                            </div>


                            <h3 className="text-4xl font-medium tracking-tight sm:text-5xl" >
                                SkyMart
                            </h3>


                            <p className="mt-4 max-w-xl text-base leading-7 text-zinc-500">
                                A modern e-commerce application with
                                product browsing, search, categories,
                                product details and shopping interactions.
                            </p>

                        </div>


                        {/* Technologies */}

                        <div className="flex flex-wrap content-start gap-2 md:max-w-xs md:justify-end">

                            <span className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-zinc-400">
                                React
                            </span>

                            <span className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-zinc-400">
                                JavaScript
                            </span>

                            <span className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-zinc-400">
                                Tailwind
                            </span>

                            <span className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-zinc-400">
                                API
                            </span>

                        </div>

                    </div>


                    {/* Live project */}

                    <a
                        href="https://skymart-lilac.vercel.app/"
                        target="_blank"
                        rel="noreferrer"
                        className="mt-7 flex w-fit items-center gap-3 text-sm font-medium text-zinc-300 transition-colors hover:text-violet-400"
                    >

                        View live project

                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                            <ArrowUpRight size={17} />
                        </span>

                    </a>

                </article>


                {/* ================================================= */}
                {/* OTHER PROJECTS */}
                {/* ================================================= */}

                <div className="mt-28 grid gap-16 md:grid-cols-2">


                    {/* ================= PRODUCTIVITY ================= */}

                    <article className="project-small group">


                        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#111] dashboard">

                            <div className="aspect-16/10 overflow-hidden">

                                <img
                                    src={productivity}
                                    alt="Productivity Dashboard project"
                                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                                />

                            </div>


                            {/* Hover overlay */}

                            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 backdrop-blur-[2px] transition-opacity duration-500 group-hover:opacity-100">

                                <a
                                    href="https://productivity-dashboard-tau-six.vercel.app/"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-black"
                                >
                                    <ArrowUpRight size={22} />
                                </a>

                            </div>

                        </div>


                        <div className="mt-6 flex items-start justify-between gap-5">

                            <div>

                                <div className="mb-2 text-xs text-zinc-600">
                                    02
                                </div>

                                <h3 className="text-2xl font-medium">
                                    Productivity Dashboard
                                </h3>

                                <p className="mt-2 max-w-md text-sm leading-6 text-zinc-500">
                                    A productivity dashboard featuring
                                    daily goals, Pomodoro timer, todo list
                                    and hourly planning.
                                </p>

                            </div>


                            <a
                                href="https://productivity-dashboard-tau-six.vercel.app/"
                                target="_blank"
                                rel="noreferrer"
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:border-violet-500/50 group-hover:text-violet-400"
                            >
                                <ArrowUpRight size={18} />
                            </a>

                        </div>


                        <div className="mt-4 flex flex-wrap gap-2 ">

                            <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-500">
                                React
                            </span>

                            <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-500">
                                JavaScript
                            </span>

                            <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-500">
                                CSS
                            </span>

                        </div>

                    </article>


                    {/* ================= REDUX TODO ================= */}

                    <article className="project-small group">


                        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#111] task-manager">

                            <div className="aspect--16/10 overflow-hidden">

                                <img
                                    src={reduxTodo}
                                    alt="Task Manager Redux project"
                                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                                />

                            </div>


                            {/* Hover overlay */}

                            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 backdrop-blur-[2px] transition-opacity duration-500 group-hover:opacity-100">

                                <a
                                    href="https://redux-todo-tau-three.vercel.app/"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-black"
                                >
                                    <ArrowUpRight size={22} />
                                </a>

                            </div>

                        </div>


                        <div className="mt-6 flex items-start justify-between gap-5">

                            <div>

                                <div className="mb-2 text-xs text-zinc-600">
                                    03
                                </div>

                                <h3 className="text-2xl font-medium">
                                    Task Manager Redux
                                </h3>

                                <p className="mt-2 max-w-md text-sm leading-6 text-zinc-500">
                                    A task management application built
                                    to practice Redux state management
                                    and React architecture.
                                </p>

                            </div>


                            <a
                                href="https://redux-todo-tau-three.vercel.app/"
                                target="_blank"
                                rel="noreferrer"
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:border-violet-500/50 group-hover:text-violet-400"
                            >
                                <ArrowUpRight size={18} />
                            </a>

                        </div>


                        <div className="mt-4 flex flex-wrap gap-2">

                            <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-500">
                                React
                            </span>

                            <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-500">
                                Redux
                            </span>

                            <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-500">
                                JavaScript
                            </span>

                        </div>

                    </article>

                </div>


                {/* ================= FOOTER ================= */}

                <div className="mt-28 flex items-center justify-between border-t border-white/10 pt-6">

                    <span className="text-xs uppercase tracking-[0.2em] text-zinc-600">
                        More projects coming
                    </span>

                    <span className="text-xs tracking-[0.2em] text-zinc-600">
                        03 / 04
                    </span>

                </div>

            </div>

        </section>
    );
};

export default Projects;