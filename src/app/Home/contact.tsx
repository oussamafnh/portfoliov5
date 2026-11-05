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

function ArrowIcon({ className = "" }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <path d="M7 17 17 7" />
            <path d="M8 7h9v9" />
        </svg>
    );
}

function FlyArrow({ className = "h-3.5 w-3.5" }: { className?: string }) {
    const ease = "transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]";
    return (
        <span className={`relative block flex-shrink-0 overflow-hidden ${className}`}>
            <ArrowIcon
                className={`absolute inset-0 h-full w-full ${ease} group-hover:-translate-y-full group-hover:translate-x-full group-active:-translate-y-full group-active:translate-x-full`}
            />
            <ArrowIcon
                className={`absolute inset-0 h-full w-full -translate-x-full translate-y-full ${ease} group-hover:translate-x-0 group-hover:translate-y-0 group-active:translate-x-0 group-active:translate-y-0`}
            />
        </span>
    );
}

type LinkItem = { kicker: string; label: string; href: string; external: boolean };

function LinkLabel({ item }: { item: LinkItem }) {
    if (!item.external) return <>{item.label}</>;
    return (
        <span className="inline-flex items-center gap-2">
            <span className="bg-[linear-gradient(var(--blush),var(--blush))] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-[length:100%_1px] group-active:bg-[length:100%_1px]">
                {item.label}
            </span>
            <FlyArrow className="h-3.5 w-3.5" />
        </span>
    );
}

const links: LinkItem[] = [
    { kicker: "Email", label: "oussamafannah4@gmail.com", href: "mailto:oussamafannah4@gmail.com", external: false },
    { kicker: "Phone", label: "+212 687 953 709", href: "tel:+212687953709", external: false },
    { kicker: "LinkedIn", label: "Click here", href: "https://linkedin.com/in/oussama-fannah", external: true },
    { kicker: "GitHub", label: "Click here", href: "https://github.com/oussama-fannah", external: true },
];

type FormState = { name: string; email: string; message: string };

function InlineField({
    id,
    type,
    placeholder,
    value,
    onChange,
    focused,
    setFocused,
}: {
    id: string;
    type: string;
    placeholder: string;
    value: string;
    onChange: (v: string) => void;
    focused: string | null;
    setFocused: (v: string | null) => void;
}) {
    const chars = Math.max(value.length, placeholder.length, 6);
    return (
        <span className="relative inline-block max-w-full align-baseline">
            <input
                id={id}
                name={id}
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onFocus={() => setFocused(id)}
                onBlur={() => setFocused(null)}
                required
                size={1}
                style={{ width: `${chars + 1}ch` }}
                className="max-w-full bg-transparent pb-0.5 font-normal text-[var(--main)] outline-none placeholder:text-[var(--foreground)]/15"
            />
            <span className="absolute bottom-0 left-0 right-0 h-px bg-[var(--foreground)]/15" />
            <motion.span
                className="absolute bottom-0 left-0 h-px bg-[var(--blush)]"
                animate={{ width: focused === id ? "100%" : "0%" }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            />
        </span>
    );
}

export default function Contact() {
    const [focused, setFocused] = useState<string | null>(null);
    const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
    const [state, handleSubmit] = useForm("mrgwbejg");
    const sent = state.succeeded;

    useEffect(() => {
        if (sent) setForm({ name: "", email: "", message: "" });
    }, [sent]);

    const headRef = useRef<HTMLDivElement>(null);
    const headInView = useInView(headRef, { once: false, margin: "0px 0px -100px 0px" });

    return (
        <section
            id="contact"
            className="relative flex flex-col bg-[var(--background)]"
            style={{ minHeight: "100vh" }}
        >
            <div className="mx-auto flex w-[88%] flex-1 flex-col pb-24 pt-20 lg:w-[78%] lg:pb-16 lg:pt-32">
                <div ref={headRef} className="max-w-[80%] overflow-hidden pb-2 lg:max-w-none">
                    <motion.h2
                        className="font-light leading-[1.05] tracking-tight text-[var(--foreground)] text-[clamp(36px,11vw,48px)] lg:text-[clamp(48px,6.4vw,96px)]"
                        initial={{ y: "105%" }}
                        animate={headInView ? { y: 0 } : { y: "105%" }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    >
                        Let&apos;s build something{" "}
                        <span className="text-[var(--main)]">together.</span>
                    </motion.h2>
                </div>

                <div className="flex flex-1 items-start py-10 lg:items-center lg:py-20">
                    <div className="grid w-full grid-cols-1 gap-12 lg:grid-cols-[70fr_30fr] lg:gap-0">
                        <div className="lg:pr-16">
                            <RevealOnScroll delay={0.1}>
                                <form onSubmit={handleSubmit} className="flex flex-col gap-8 lg:gap-10">
                                    <p className="text-[17px] font-light leading-[1.7] tracking-tight text-[var(--foreground)]/80 lg:text-[clamp(20px,2vw,28px)] lg:leading-[1.6]">
                                        Hi, I&apos;m{" "}
                                        <InlineField
                                            id="name"
                                            type="text"
                                            placeholder="your name"
                                            value={form.name}
                                            onChange={(v) => setForm({ ...form, name: v })}
                                            focused={focused}
                                            setFocused={setFocused}
                                        />
                                        . You can reach me at{" "}
                                        <InlineField
                                            id="email"
                                            type="email"
                                            placeholder="you@email.com"
                                            value={form.email}
                                            onChange={(v) => setForm({ ...form, email: v })}
                                            focused={focused}
                                            setFocused={setFocused}
                                        />
                                        . I&apos;d like to talk about
                                    </p>

                                    <div className="relative">
                                        <textarea
                                            id="message"
                                            name="message"
                                            placeholder="a project, an idea, a hello..."
                                            rows={3}
                                            value={form.message}
                                            onChange={(e) => setForm({ ...form, message: e.target.value })}
                                            onFocus={() => setFocused("message")}
                                            onBlur={() => setFocused(null)}
                                            required
                                            className="w-full resize-none bg-transparent pb-3 text-[15px] font-light text-[var(--foreground)] outline-none placeholder:text-[var(--foreground)]/20 lg:text-[18px]"
                                        />
                                        <div className="absolute bottom-0 left-0 right-0 h-px bg-[var(--foreground)]/15" />
                                        <motion.div
                                            className="absolute bottom-0 left-0 h-px bg-[var(--blush)]"
                                            animate={{ width: focused === "message" ? "100%" : "0%" }}
                                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                                        />
                                    </div>

                                    <div className="flex items-center justify-between gap-4">
                                        <motion.span
                                            className="font-mono text-[11px] tracking-wide text-[var(--main)]"
                                            animate={{ opacity: sent ? 1 : 0, x: sent ? 0 : -8 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            Thanks. Talk soon.
                                        </motion.span>
                                        <button
                                            type="submit"
                                            disabled={state.submitting}
                                            className="group inline-flex h-12 items-center gap-3 rounded-full bg-[var(--foreground)] pl-6 pr-2 text-[13px] font-medium text-[var(--background)] transition-colors duration-300 hover:bg-[var(--blush)] hover:text-[#131313] disabled:opacity-60"
                                        >
                                            {sent ? "Sent" : state.submitting ? "Sending" : "Send message"}
                                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--background)] text-[var(--foreground)] transition-transform duration-300 group-hover:rotate-45">
                                                <ArrowIcon className="h-4 w-4" />
                                            </span>
                                        </button>
                                    </div>
                                </form>
                            </RevealOnScroll>
                        </div>

                        <div className="lg:border-l lg:border-[var(--foreground)]/10 lg:pl-16">
                            <RevealOnScroll delay={0.2}>
                                <div className="hidden flex-col lg:flex">
                                    {links.map((item, i) => (
                                        <a
                                            key={item.href}
                                            href={item.href}
                                            {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                            className={`group flex flex-col gap-1 py-4 ${i === 0 ? "lg:pt-0" : ""} ${i < links.length - 1 ? "border-b border-[var(--foreground)]/10" : ""}`}
                                        >
                                            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--foreground)]/35">
                                                {item.kicker}
                                            </span>
                                            <span className="truncate text-[15px] font-light text-[var(--foreground)]/75 transition-colors duration-300 group-hover:text-[var(--main)] group-active:text-[var(--main)]">
                                                <LinkLabel item={item} />
                                            </span>
                                        </a>
                                    ))}
                                </div>

                                <div className="flex flex-col gap-4 lg:hidden">
                                    {links.map((item) => (
                                        <a
                                            key={item.href}
                                            href={item.href}
                                            {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                            className="group flex items-baseline gap-3"
                                        >
                                            <span className="w-16 flex-shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--foreground)]/35">
                                                {item.kicker}
                                            </span>
                                            <span className="min-w-0 break-all text-[15px] font-light text-[var(--foreground)]/80 transition-colors duration-300 group-active:text-[var(--main)]">
                                                <LinkLabel item={item} />
                                            </span>
                                        </a>
                                    ))}
                                </div>
                            </RevealOnScroll>
                        </div>
                    </div>
                </div>

                <div className="hidden justify-center md:flex">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--foreground)]/25">
                        Oussama Fannah &copy; 2026
                    </span>
                </div>
            </div>
        </section>
    );
}