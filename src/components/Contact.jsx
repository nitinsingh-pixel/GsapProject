import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { Mail, Send, ArrowUpRight } from "lucide-react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
    const formRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {

          

            gsap.set("#contactLabel", {
                opacity: 0,
                y: 30,
            });

            gsap.set("#contactTitle", {
                opacity: 0,
                y: 70,
            });

            gsap.set("#contactDescription", {
                opacity: 0,
                y: 30,
            });

            gsap.set(".contactItem", {
                opacity: 0,
                x: -40,
            });

            gsap.set("#contactForm", {
                opacity: 0,
                x: 60,
                scale: 0.96,
            });


         

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: "#contact",
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                    invalidateOnRefresh: true,
                },
            });


            tl.to("#contactLabel", {
                opacity: 1,
                y: 0,
                duration: 0.5,
                ease: "power3.out",
            })

            .to(
                "#contactTitle",
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: "power4.out",
                },
                "-=0.25"
            )

            .to(
                "#contactDescription",
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.6,
                    ease: "power3.out",
                },
                "-=0.35"
            )

            .to(
                ".contactItem",
                {
                    opacity: 1,
                    x: 0,
                    duration: 0.6,
                    stagger: 0.15,
                    ease: "power3.out",
                },
                "-=0.25"
            )

            .to(
                "#contactForm",
                {
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    duration: 0.8,
                    ease: "power3.out",
                },
                "-=0.45"
            );

        });

        return () => ctx.revert();
    }, []);



    const handleSubmit = (e) => {
        e.preventDefault();

        const form = e.currentTarget;

        const name = form.name.value;
        const email = form.email.value;
        const message = form.message.value;

        const subject = encodeURIComponent(
            `Portfolio Contact - ${name}`
        );

        const body = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        );

        window.location.href =
            `mailto:ns5766609@gmail.com?subject=${subject}&body=${body}`;
    };


    return (
        <section
            id="contact"
            className="relative overflow-hidden border-t border-white/10 bg-[#080808] py-32 text-white"
        >

            {/* =========================
                BACKGROUND GLOW
            ========================= */}

            <div
                className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl"
            />

            <div
                className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-violet-600/5 blur-3xl"
            />


            {/* =========================
                CONTAINER
            ========================= */}

            <div className="relative mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-16">


                {/* =========================
                    HEADER
                ========================= */}

                <div className="mb-20">

                    <p
                        id="contactLabel"
                        className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500"
                    >
                        04 / Contact
                    </p>


                    <h2
                        id="contactTitle"
                        className="max-w-4xl text-5xl font-semibold leading-none tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
                    >
                        Let's build
                        <br />

                        <span className="text-zinc-500">
                            something great.
                        </span>
                    </h2>


                    <p
                        id="contactDescription"
                        className="mt-8 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg"
                    >
                        Have a project in mind, want to work together, or
                        simply want to say hello? Send me a message and
                        let's talk.
                    </p>

                </div>


                {/* =========================
                    MAIN CONTENT
                ========================= */}

                <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">


                    {/* =========================
                        LEFT SIDE
                    ========================= */}

                    <div className="flex flex-col justify-between">

                        <div>


                            {/* =========================
                                EMAIL
                            ========================= */}

                            <a
                                href="mailto:ns5766609@gmail.com"
                                className="contactItem group mb-8 block border-b border-white/10 pb-8"
                            >

                                <div className="mb-3 flex items-center gap-3 text-zinc-500">

                                    <Mail size={17} />

                                    <span className="text-xs uppercase tracking-[0.2em]">
                                        Email
                                    </span>

                                </div>


                                <div className="flex items-center justify-between">

                                    <span className="text-xl text-zinc-200 transition-colors duration-300 group-hover:text-violet-400 sm:text-2xl">
                                        ns5766609@gmail.com
                                    </span>


                                    <ArrowUpRight
                                        size={22}
                                        className="text-zinc-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-400"
                                    />

                                </div>

                            </a>


                            {/* =========================
                                LINKEDIN
                            ========================= */}

                            <a
                                href="https://www.linkedin.com/in/nitin-singh-95b483372/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="contactItem group mb-8 block border-b border-white/10 pb-8"
                            >

                                <div className="mb-3 flex items-center gap-3 text-zinc-500">

                                    <span className="flex h-5 w-5 items-center justify-center rounded bg-zinc-800 text-xs font-bold text-zinc-300">
                                        in
                                    </span>

                                    <span className="text-xs uppercase tracking-[0.2em]">
                                        LinkedIn
                                    </span>

                                </div>


                                <div className="flex items-center justify-between">

                                    <span className="text-xl text-zinc-200 transition-colors duration-300 group-hover:text-violet-400 sm:text-2xl">
                                        Connect with me
                                    </span>


                                    <ArrowUpRight
                                        size={22}
                                        className="text-zinc-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-400"
                                    />

                                </div>

                            </a>


                            {/* =========================
                                GITHUB
                            ========================= */}

                            <a
                                href="https://github.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="contactItem group block border-b border-white/10 pb-8"
                            >

                                <div className="mb-3 flex items-center gap-3 text-zinc-500">

                                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-zinc-800 text-[10px] font-bold text-zinc-300">
                                        GH
                                    </span>

                                    <span className="text-xs uppercase tracking-[0.2em]">
                                        GitHub
                                    </span>

                                </div>


                                <div className="flex items-center justify-between">

                                    <span className="text-xl text-zinc-200 transition-colors duration-300 group-hover:text-violet-400 sm:text-2xl">
                                        View my projects
                                    </span>


                                    <ArrowUpRight
                                        size={22}
                                        className="text-zinc-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-400"
                                    />

                                </div>

                            </a>

                        </div>


                        {/* =========================
                            AVAILABILITY
                        ========================= */}

                        <div className="mt-16 hidden lg:block">

                            <p className="text-xs uppercase tracking-[0.2em] text-zinc-600">
                                Available for freelance & full-time
                            </p>


                            <div className="mt-4 flex items-center gap-3">

                                <span className="relative flex h-2.5 w-2.5">

                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-60" />

                                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-violet-500" />

                                </span>


                                <span className="text-sm text-zinc-400">
                                    Currently available
                                </span>

                            </div>

                        </div>

                    </div>


                    {/* =========================
                        RIGHT FORM
                    ========================= */}

                    <div
                        id="contactForm"
                        className="rounded-3xl border border-white/10 bg-white/2.5 p-6 sm:p-8 md:p-10"
                    >

                        <div className="mb-8">

                            <p className="text-xs uppercase tracking-[0.2em] text-zinc-600">
                                Send a message
                            </p>


                            <h3 className="mt-3 text-2xl font-medium text-white sm:text-3xl">
                                Tell me about your project.
                            </h3>

                        </div>


                        <form
                            ref={formRef}
                            onSubmit={handleSubmit}
                            className="space-y-6"
                        >


                            {/* NAME */}

                            <div>

                                <label
                                    htmlFor="name"
                                    className="mb-2 block text-xs uppercase tracking-[0.15em] text-zinc-500"
                                >
                                    Your name
                                </label>


                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    required
                                    placeholder="John Doe"
                                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-white outline-none placeholder:text-zinc-600 transition-colors duration-300 focus:border-violet-500"
                                />

                            </div>


                            {/* EMAIL */}

                            <div>

                                <label
                                    htmlFor="email"
                                    className="mb-2 block text-xs uppercase tracking-[0.15em] text-zinc-500"
                                >
                                    Your email
                                </label>


                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    required
                                    placeholder="john@example.com"
                                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-white outline-none placeholder:text-zinc-600 transition-colors duration-300 focus:border-violet-500"
                                />

                            </div>


                            {/* MESSAGE */}

                            <div>

                                <label
                                    htmlFor="message"
                                    className="mb-2 block text-xs uppercase tracking-[0.15em] text-zinc-500"
                                >
                                    Message
                                </label>


                                <textarea
                                    id="message"
                                    name="message"
                                    required
                                    rows="6"
                                    placeholder="Tell me about your project..."
                                    className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-white outline-none placeholder:text-zinc-600 transition-colors duration-300 focus:border-violet-500"
                                />

                            </div>


                            {/* SUBMIT */}

                            <button
                                type="submit"
                                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-semibold text-black transition-all duration-300 hover:bg-violet-500 hover:text-white"
                            >

                                Send Message

                                <Send
                                    size={18}
                                    className="transition-transform duration-300 group-hover:translate-x-1"
                                />

                            </button>

                        </form>


                        <p className="mt-5 text-center text-xs leading-5 text-zinc-600">
                            Your email app will open with the message
                            addressed to me.
                        </p>

                    </div>

                </div>


                {/* =========================
                    FOOTER
                ========================= */}

                <div className="mt-28 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">

                    <span className="text-xs uppercase tracking-[0.2em] text-zinc-600">
                        Let's create something meaningful.
                    </span>


                    <span className="text-xs tracking-[0.2em] text-zinc-600">
                        04 / 04
                    </span>

                </div>

            </div>

        </section>
    );
};

export default Contact;