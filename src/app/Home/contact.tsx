/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useRef, useState, useEffect } from "react";
import { useForm } from "@formspree/react";
import { motion, useInView } from "framer-motion";

function RevealOnScroll({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: false, margin: "0px 0px -60px 0px" });
    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
        >
            {children}
        </motion.div>
    );
}

const socials = [
    {
        label: "LinkedIn",
        url: "https://linkedin.com/in/oussama-fannah",
        svg: (
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
        ),
    },
    {
        label: "GitHub",
        url: "https://github.com/oussama-fannah",
        svg: (
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
        ),
    },
    {
        label: "X",
        url: "https://x.com/oussama_fn",
        svg: (
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
            </svg>
        ),
    },
];

const contacts = [
    {
        label: "oussamafannah4@gmail.com",
        href: "mailto:oussamafannah4@gmail.com",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
            </svg>
        ),
    },
    {
        label: "+212 687 953 709",
        href: "tel:+212687953709",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.42 2 2 0 0 1 3.6 1.24h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.81a16 16 0 0 0 6.29 6.29l.98-.98a2 2 0 0 1 2.1-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
        ),
    },
];

export default function Contact() {
    const [focused, setFocused] = useState<string | null>(null);
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [state, handleSubmit] = useForm("mrgwbejg");
    const sent = state.succeeded;

    useEffect(() => {
        if (state.succeeded) {
            setForm({ name: "", email: "", message: "" });
        }
    }, [state.succeeded]);

    const sectionRef = useRef<HTMLDivElement>(null);
    const mobileSectionRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(sectionRef, { once: false, margin: "0px 0px -100px 0px" });
    const mobileIsInView = useInView(mobileSectionRef, { once: false, margin: "0px 0px -100px 0px" });



    return (
        <section id="contact" className="relative bg-[var(--background)] flex flex-col" style={{ minHeight: "100vh" }}>

            {/* DESKTOP */}
            <div className="hidden lg:flex w-[78%] mx-auto items-center flex-1">
                <div className="w-full flex flex-row gap-0" ref={sectionRef}>
                    <div className="flex flex-col justify-between w-[50%] pr-20 gap-16">
                        <div className="flex flex-col gap-8">
                            <div className="flex flex-col">
                                {["LET'S BUILD", "SOMETHING"].map((word, i) => (
                                    <div key={word} className="overflow-hidden">
                                        <motion.h2
                                            className="font-black uppercase leading-[0.85] tracking-tighter"
                                            style={{ fontSize: "clamp(36px, 5.5vw, 76px)", color: i === 1 ? "var(--main)" : "var(--foreground)" }}
                                            initial={{ y: "105%" }}
                                            animate={isInView ? { y: 0 } : { y: "105%" }}
                                            transition={{ delay: 0.05 + i * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                                        >
                                            {word}
                                        </motion.h2>
                                    </div>
                                ))}
                            </div>
                            <RevealOnScroll delay={0.3}>
                                <div className="flex flex-col gap-3">
                                    {contacts.map((item) => (
                                        <motion.a
                                            key={item.href}
                                            href={item.href}
                                            className="group flex items-center gap-3 w-fit"
                                            whileHover={{ x: 6 }}
                                            transition={{ type: "spring", stiffness: 300, damping: 28 }}
                                        >
                                            <span className="text-[var(--foreground)]/35 group-hover:text-[var(--main)] transition-colors duration-200 flex-shrink-0">{item.icon}</span>
                                            <span className="font-mono text-[13px] tracking-wide text-[var(--foreground)]/60 group-hover:text-[var(--main)] transition-colors duration-200">{item.label}</span>
                                        </motion.a>
                                    ))}
                                </div>
                            </RevealOnScroll>
                        </div>
                        <RevealOnScroll delay={0.5}>
                            <div className="flex items-center gap-4">
                                {socials.map((s, i) => (
                                    <motion.a
                                        key={s.label}
                                        href={s.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={s.label}
                                        className="flex items-center justify-center w-10 h-10 rounded-full border border-[var(--foreground)]/15 text-[var(--foreground)]/40 hover:text-[var(--main)] hover:border-[var(--main)]/40 transition-colors duration-200 cursor-pointer"
                                        whileHover={{ scale: 1.12, y: -2 }}
                                        whileTap={{ scale: 0.95 }}
                                        initial={{ opacity: 0, y: 16 }}
                                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                                        transition={{ delay: 0.6 + i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                    >
                                        {s.svg}
                                    </motion.a>
                                ))}
                            </div>
                        </RevealOnScroll>
                    </div>

                    <div className="w-[50%] pl-20">
                        <RevealOnScroll delay={0.2}>
                            <form onSubmit={handleSubmit} className="flex flex-col gap-10">
                                {[
                                    { id: "name", label: "NAME", type: "text", placeholder: "Your name" },
                                    { id: "email", label: "EMAIL", type: "email", placeholder: "your@email.com" },
                                ].map((field) => (
                                    <div key={field.id} className="flex flex-col gap-2">
                                        <label htmlFor={field.id} className="font-mono text-[10px] tracking-[0.25em] transition-colors duration-200" style={{ color: focused === field.id ? "var(--main)" : "var(--foreground)", opacity: focused === field.id ? 1 : 0.35 }}>{field.label}</label>
                                        <div className="relative">
                                            <input id={field.id} type={field.type} placeholder={field.placeholder} value={form[field.id as keyof typeof form]} onChange={(e) => setForm({ ...form, [field.id]: e.target.value })} onFocus={() => setFocused(field.id)} onBlur={() => setFocused(null)} required className="w-full bg-transparent text-[var(--foreground)] placeholder-[var(--foreground)]/20 font-light pb-3 outline-none text-[15px]" />
                                            <div className="absolute bottom-0 left-0 right-0 h-px bg-[var(--foreground)]/10" />
                                            <motion.div className="absolute bottom-0 left-0 h-px bg-[var(--main)]" animate={{ width: focused === field.id ? "100%" : "0%" }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} />
                                        </div>
                                    </div>
                                ))}
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="message" className="font-mono text-[10px] tracking-[0.25em] transition-colors duration-200" style={{ color: focused === "message" ? "var(--main)" : "var(--foreground)", opacity: focused === "message" ? 1 : 0.35 }}>MESSAGE</label>
                                    <div className="relative">
                                        <textarea id="message" placeholder="Tell me about your project..." rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} onFocus={() => setFocused("message")} onBlur={() => setFocused(null)} required className="w-full bg-transparent text-[var(--foreground)] placeholder-[var(--foreground)]/20 font-light pb-3 outline-none text-[15px] resize-none" />
                                        <div className="absolute bottom-0 left-0 right-0 h-px bg-[var(--foreground)]/10" />
                                        <motion.div className="absolute bottom-0 left-0 h-px bg-[var(--main)]" animate={{ width: focused === "message" ? "100%" : "0%" }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} />
                                    </div>
                                </div>
                                <div className="flex items-center justify-between">
                                    <motion.span className="font-mono text-[11px] tracking-wide" animate={{ opacity: sent ? 1 : 0, y: sent ? 0 : 8, color: "var(--main)" }} transition={{ duration: 0.3 }}>Sent. Talk soon.</motion.span>
                                    <SendButton sent={sent} />
                                </div>
                            </form>
                        </RevealOnScroll>
                    </div>
                </div>
            </div>

            {/* MOBILE */}
            <div className="flex lg:hidden flex-col flex-1 px-6 pt-20 pb-10 gap-12" ref={mobileSectionRef}>

                <div className="flex flex-col gap-2">
                    {["LET'S BUILD", "SOMETHING"].map((word, i) => (
                        <div key={word} className="overflow-hidden">
                            <motion.h2
                                className="font-black uppercase leading-[0.82] tracking-tighter"
                                style={{ fontSize: "clamp(66px, 10vw, 60px)", color: i === 1 ? "var(--main)" : "var(--foreground)" }}
                                initial={{ y: "105%" }}
                                animate={mobileIsInView ? { y: 0 } : { y: "105%" }}
                                transition={{ delay: 0.05 + i * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                            >
                                {word}
                            </motion.h2>
                        </div>
                    ))}
                </div>

                <RevealOnScroll delay={0.3}>
                    <div className="flex flex-col gap-3 border-t border-[var(--foreground)]/8 pt-6">
                        {contacts.map((item) => (
                            <motion.a
                                key={item.href}
                                href={item.href}
                                className="group flex items-center gap-3"
                                whileHover={{ x: 4 }}
                                transition={{ type: "spring", stiffness: 300, damping: 28 }}
                            >
                                <span className="text-[var(--foreground)]/35 group-hover:text-[var(--main)] transition-colors duration-200 flex-shrink-0">{item.icon}</span>
                                <span className="font-mono text-[12px] tracking-wide text-[var(--foreground)]/55 group-hover:text-[var(--main)] transition-colors duration-200">{item.label}</span>
                            </motion.a>
                        ))}
                    </div>
                </RevealOnScroll>

                <RevealOnScroll delay={0.1}>
                    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                        {[
                            { id: "name", label: "NAME", type: "text", placeholder: "Your name" },
                            { id: "email", label: "EMAIL", type: "email", placeholder: "your@email.com" },
                        ].map((field) => (
                            <div key={field.id} className="flex flex-col gap-2">
                                <label htmlFor={`mobile-${field.id}`} className="font-mono text-[10px] tracking-[0.25em] transition-colors duration-200" style={{ color: focused === `mobile-${field.id}` ? "var(--main)" : "var(--foreground)", opacity: focused === `mobile-${field.id}` ? 1 : 0.35 }}>{field.label}</label>
                                <div className="relative">
                                    <input id={`mobile-${field.id}`} type={field.type} placeholder={field.placeholder} value={form[field.id as keyof typeof form]} onChange={(e) => setForm({ ...form, [field.id]: e.target.value })} onFocus={() => setFocused(`mobile-${field.id}`)} onBlur={() => setFocused(null)} required className="w-full bg-transparent text-[var(--foreground)] placeholder-[var(--foreground)]/20 font-light pb-3 outline-none text-[15px]" />
                                    <div className="absolute bottom-0 left-0 right-0 h-px bg-[var(--foreground)]/10" />
                                    <motion.div className="absolute bottom-0 left-0 h-px bg-[var(--main)]" animate={{ width: focused === `mobile-${field.id}` ? "100%" : "0%" }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} />
                                </div>
                            </div>
                        ))}
                        <div className="flex flex-col gap-2">
                            <label htmlFor="mobile-message" className="font-mono text-[10px] tracking-[0.25em] transition-colors duration-200" style={{ color: focused === "mobile-message" ? "var(--main)" : "var(--foreground)", opacity: focused === "mobile-message" ? 1 : 0.35 }}>MESSAGE</label>
                            <div className="relative">
                                <textarea id="mobile-message" placeholder="Tell me about your project..." rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} onFocus={() => setFocused("mobile-message")} onBlur={() => setFocused(null)} required className="w-full bg-transparent text-[var(--foreground)] placeholder-[var(--foreground)]/20 font-light pb-3 outline-none text-[15px] resize-none" />
                                <div className="absolute bottom-0 left-0 right-0 h-px bg-[var(--foreground)]/10" />
                                <motion.div className="absolute bottom-0 left-0 h-px bg-[var(--main)]" animate={{ width: focused === "mobile-message" ? "100%" : "0%" }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} />
                            </div>
                        </div>
                        <div className="flex items-center justify-between">
                            <SendButton sent={sent} />
                            <motion.span className="font-mono text-[11px] tracking-wide" animate={{ opacity: sent ? 1 : 0, y: sent ? 0 : 8, color: "var(--main)" }} transition={{ duration: 0.3 }}>Sent. Talk soon.</motion.span>
                        </div>
                    </form>
                </RevealOnScroll>

                <RevealOnScroll delay={0.5}>
                    <div className="w-full flex justify-center gap-3 pt-6">
                        {socials.map((s, i) => (
                            <motion.a
                                key={s.label}
                                href={s.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={s.label}
                                className="flex items-center justify-center w-10 h-10  text-[var(--foreground)]/40 hover:text-[var(--main)] hover:border-[var(--main)]/40 transition-colors duration-200 cursor-pointer"
                                whileHover={{ scale: 1.12, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                initial={{ opacity: 0, y: 16 }}
                                animate={mobileIsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                                transition={{ delay: 0.6 + i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                            >
                                {s.svg}
                            </motion.a>
                        ))}
                    </div>
                </RevealOnScroll>

            </div>

            <div className="hidden md:flex w-full justify-center pb-8 mt-auto">
                <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[var(--foreground)]/25">
                    Oussama Fannah &copy; 2026
                </span>
            </div>
        </section>
    );
}

function SendButton({ sent }: { sent: boolean }) {
    return (
        <>
            <style>{`
        .send-btn {
          position: relative;
          display: inline-block;
          cursor: pointer;
          outline: none;
          border: 0;
          vertical-align: middle;
          text-decoration: none;
          background: transparent;
          padding: 0;
          font-size: inherit;
          font-family: inherit;
          width: 12rem;
          height: auto;
        }
        .send-btn .circle {
          transition: all 0.45s cubic-bezier(0.65, 0, 0.076, 1);
          position: relative;
          display: block;
          margin: 0;
          width: 3rem;
          height: 3rem;
          background: var(--foreground);
          border-radius: 1.625rem;
        }
        .send-btn .circle .icon.arrow {
          transition: all 0.45s cubic-bezier(0.65, 0, 0.076, 1);
          position: absolute;
          top: 0;
          bottom: 0;
          margin: auto;
          left: 0.625rem;
          width: 1.125rem;
          height: 0.125rem;
          background: none;
        }
        .send-btn .circle .icon.arrow::before {
          position: absolute;
          content: "";
          top: -0.29rem;
          right: 0.0625rem;
          width: 0.625rem;
          height: 0.625rem;
          border-top: 0.125rem solid var(--background);
          border-right: 0.125rem solid var(--background);
          transform: rotate(45deg);
        }
        .send-btn .button-text {
          transition: all 0.45s cubic-bezier(0.65, 0, 0.076, 1);
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          margin: 0 0 0 1.4rem;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--foreground);
          font-weight: 800;
          font-size: 13px;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }
        .send-btn:hover .circle {
          width: 100%;
          background: var(--secondary);
        }
        .send-btn:hover .circle .icon.arrow {
          background: var(--background);
          transform: translate(1rem, 0);
        }
        .send-btn:hover .button-text {
          color: var(--background);
        }
      `}</style>
            <button type="submit" className="send-btn">
                <span className="circle" aria-hidden="true">
                    <span className="icon arrow" />
                </span>
                <span className="button-text">{sent ? "Sent!" : "Send"}</span>
            </button>
        </>
    );
}