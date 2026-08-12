import React, { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
    const frontend = [
        "React",
        "JavaScript",
        "HTML",
        "CSS",
        "Tailwind CSS",
    ];

    const backend = [
        "Node.js",
        "Express.js",
        "MongoDB",
        "REST API",
    ];

    const tools = [
        "Git",
        "GitHub",
        "VS Code",
        "Postman",
        "Vite",
    ];

   useLayoutEffect(() => {
    const ctx = gsap.context(() => {

        
        ScrollTrigger.create({
            trigger: "#skills",
            pin: "#leftside",
            start: "top top",
            end: "bottom bottom",
        });


       
        gsap.to("#skillstitle", {
            y: -100,
            opacity: 0.3,
            scrollTrigger: {
                trigger: "#skills",
                start: "top top",
                end: "bottom bottom",
                scrub: true,
            },
        });


       
        const cards = gsap.utils.toArray(".skill-card");

        cards.forEach((card) => {

            gsap.fromTo(
                card,
                {
                    y: 100,
                    opacity: 0.5,
                    scale: 0.95,
                },
                {
                    y: 0,
                    opacity: 1,
                    scale: 1,

                    scrollTrigger: {
                        trigger: card,
                        start: "top 90%",
                        end: "top 40%",
                        scrub: true,
                    },
                }
            );

        });


        // SKILL ITEMS STAGGER
        cards.forEach((card) => {

            const items = card.querySelectorAll(".skill-item");

            gsap.fromTo(
                items,
                {
                    y: 40,
                    opacity: 0,
                },
                {
                    y: 0,
                    opacity: 1,
                    stagger: 0.12,

                    scrollTrigger: {
                        trigger: card,
                        start: "top 70%",
                        toggleActions: "play none none reverse",
                    },
                }
            );

        });

    });

    return () => {
        ctx.revert();
    };

}, []);


    return (
        <section
            id="skills"
            className="relative overflow-hidden border-t border-white/10 bg-[#080808] py-32 text-white"
        >

            <div className="mx-auto max-w-7xl px-6">

                {/* =====================================
                    MAIN GRID
                ===================================== */}

                <div className="grid gap-20 lg:grid-cols-[0.7fr_1.3fr]">


                    {/* =====================================
                        LEFT SIDE
                    ===================================== */}

                    <div
                        id="leftside"
                        className="h-fit"
                    >

                        {/* Section Heading */}

                        <div className="mb-20">

                            <p className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
                                03 / Skills
                            </p>

                            <h2
                                id="skillstitle"
                                className="max-w-4xl text-5xl font-medium leading-[0.95] tracking-[-0.045em] sm:text-6xl md:text-7xl lg:text-8xl"
                            >
                                What I
                                <br />

                                <span className="text-zinc-500">
                                    work with.
                                </span>
                            </h2>

                        </div>


                        {/* Description */}

                        <div className="max-w-sm">

                            <p className="mb-6 text-sm leading-7 text-zinc-500">
                                Technologies and tools I've been using
                                to build modern web applications.
                            </p>


                            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-zinc-600">

                                <span className="h-px w-10 bg-zinc-700" />

                                <span>
                                    Scroll to explore
                                </span>

                            </div>

                        </div>

                    </div>


                    {/* =====================================
                        RIGHT SIDE
                    ===================================== */}

                    <div className="space-y-16">


                        {/* =====================================
                            FRONTEND
                        ===================================== */}

                        <div
                            className="skill-card rounded-4xl border border-white/10 bg-white/2.5 p-8 md:p-10"
                        >

                            <div className="mb-12 flex items-start justify-between">

                                <div>

                                    <p className="mb-3 text-xs uppercase tracking-[0.2em] text-zinc-600">
                                        01
                                    </p>

                                    <h3 className="text-3xl font-medium tracking-tight md:text-4xl">
                                        Frontend
                                    </h3>

                                </div>

                                <span className="text-sm text-zinc-600">
                                    UI / UX
                                </span>

                            </div>


                            <div className="divide-y divide-white/10">

                                {frontend.map((skill, index) => (

                                    <div
                                        key={skill}
                                        className="skill-item flex items-center justify-between py-5"
                                    >

                                        <div className="flex items-center gap-5">

                                            <span className="text-xs text-zinc-700">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>

                                            <span className="text-lg text-zinc-300 md:text-xl">
                                                {skill}
                                            </span>

                                        </div>

                                        <span className="text-zinc-700">
                                            ↗
                                        </span>

                                    </div>

                                ))}

                            </div>

                        </div>


                        {/* =====================================
                            BACKEND
                        ===================================== */}

                        <div
                            className="skill-card rounded-4xl border border-white/10 bg-white/2.5 p-8 md:p-10"
                        >

                            <div className="mb-12 flex items-start justify-between">

                                <div>

                                    <p className="mb-3 text-xs uppercase tracking-[0.2em] text-zinc-600">
                                        02
                                    </p>

                                    <h3 className="text-3xl font-medium tracking-tight md:text-4xl">
                                        Backend
                                    </h3>

                                </div>

                                <span className="text-sm text-zinc-600">
                                    LOGIC / API
                                </span>

                            </div>


                            <div className="divide-y divide-white/10">

                                {backend.map((skill, index) => (

                                    <div
                                        key={skill}
                                        className="skill-item flex items-center justify-between py-5"
                                    >

                                        <div className="flex items-center gap-5">

                                            <span className="text-xs text-zinc-700">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>

                                            <span className="text-lg text-zinc-300 md:text-xl">
                                                {skill}
                                            </span>

                                        </div>

                                        <span className="text-zinc-700">
                                            ↗
                                        </span>

                                    </div>

                                ))}

                            </div>

                        </div>


                        {/* =====================================
                            TOOLS
                        ===================================== */}

                        <div
                            className="skill-card rounded-4xl border border-white/10 bg-white/2.5 p-8 md:p-10"
                        >

                            <div className="mb-12 flex items-start justify-between">

                                <div>

                                    <p className="mb-3 text-xs uppercase tracking-[0.2em] text-zinc-600">
                                        03
                                    </p>

                                    <h3 className="text-3xl font-medium tracking-tight md:text-4xl">
                                        Tools
                                    </h3>

                                </div>

                                <span className="text-sm text-zinc-600">
                                    WORKFLOW
                                </span>

                            </div>


                            <div className="divide-y divide-white/10">

                                {tools.map((skill, index) => (

                                    <div
                                        key={skill}
                                        className="skill-item flex items-center justify-between py-5"
                                    >

                                        <div className="flex items-center gap-5">

                                            <span className="text-xs text-zinc-700">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>

                                            <span className="text-lg text-zinc-300 md:text-xl">
                                                {skill}
                                            </span>

                                        </div>

                                        <span className="text-zinc-700">
                                            ↗
                                        </span>

                                    </div>

                                ))}

                            </div>

                        </div>

                    </div>

                </div>


                {/* =====================================
                    BOTTOM
                ===================================== */}

                <div className="mt-32 flex items-center justify-between border-t border-white/10 pt-6">

                    <span className="text-xs uppercase tracking-[0.2em] text-zinc-600">
                        Always learning
                    </span>

                    <span className="text-xs tracking-[0.2em] text-zinc-600">
                        03 / 04
                    </span>

                </div>

            </div>

        </section>
    );
};

export default Skills;