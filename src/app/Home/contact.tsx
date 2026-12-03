"use client";

import { useState, useEffect } from "react";
import { useForm } from "@formspree/react";
import { motion } from "framer-motion";
import { Caveat } from "next/font/google";

const EASE = [0.16, 1, 0.3, 1] as const;
const LINE = "border-dashed border-[var(--foreground)]/25";
const hand = Caveat({ subsets: ["latin"], weight: ["500", "700"] });

function ArrowIcon({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function FlyArrow({ size = 16 }: { size?: number }) {
  const ease = "transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]";
  return (
    <span className="relative block overflow-hidden" style={{ width: size, height: size }}>
      <ArrowIcon
        size={size}
        className={`absolute inset-0 ${ease} group-hover:-translate-y-full group-hover:translate-x-full group-active:-translate-y-full group-active:translate-x-full`}
      />
      <ArrowIcon
        size={size}
        className={`absolute inset-0 -translate-x-full translate-y-full ${ease} group-hover:translate-x-0 group-hover:translate-y-0 group-active:translate-x-0 group-active:translate-y-0`}
      />
    </span>
  );
}

function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`pointer-events-none ${className}`}
    >
      <path d="M12 2c.8 5.5 3.5 8.2 10 10-6.5 1.8-9.2 4.5-10 10-.8-5.5-3.5-8.2-10-10 6.5-1.8 9.2-4.5 10-10z" />
    </svg>
  );
}

function Hand({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`${hand.className} pointer-events-none select-none whitespace-nowrap font-bold ${className}`}>
      {children}
    </span>
  );
}

function Cross({ className, mid = false }: { className: string; mid?: boolean }) {
  const top = className.includes("-top-");
  const left = className.includes("-left-");
  if (mid) {
    return (
      <span
        aria-hidden
        className={`pointer-events-none absolute z-20 block h-[13px] w-[13px] ${
          left ? "-left-px" : "-right-px"
        } -top-[7px]`}
      >
        <span className={`absolute inset-y-0 w-px bg-[var(--main)] ${left ? "left-0" : "right-0"}`} />
        <span className="absolute top-[6px] h-px w-full bg-[var(--main)]" />
      </span>
    );
  }
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute z-20 block h-3 w-3 border-[var(--main)] ${
        top ? "-top-px border-t" : "-bottom-px border-b"
      } ${left ? "-left-px border-l" : "-right-px border-r"}`}
    />
  );
}

function Block({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative border-t ${LINE} ${className}`}>
      <Cross mid className="-left-[6.5px] -top-[6.5px]" />
      <Cross mid className="-right-[6.5px] -top-[6.5px]" />
      {children}
    </div>
  );
}

const contacts = [
  { kicker: "Email", label: "fannahoussama4@gmail.com", href: "mailto:fannahoussama4@gmail.com" },
  { kicker: "Phone", label: "+212 687 953 709", href: "tel:+212687953709" },
];

const socials = [
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/oussama-fannah",
    path: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z",
  },
  {
    name: "GitHub",
    href: "https://github.com/oussama-fannah",
    path: "M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z",
  },
  {
    name: "X",
    href: "https://x.com/oussama_fannah",
    path: "M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.63 7.58H.49l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.5h2.04L6.48 3.24H4.3l13.31 17.41Z",
  },
];

type FormState = { name: string; email: string; message: string };

const label = "font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--foreground)]/50";
const field =
  "w-full min-w-0 bg-[var(--foreground)]/[0.05] px-4 py-3.5 text-[14px] font-light text-[var(--foreground)] outline-none transition-colors duration-300 placeholder:text-[var(--foreground)]/30 focus:bg-[var(--foreground)]/[0.09] sm:text-[15px]";

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [state, handleSubmit] = useForm("mrgwbejg");
  const sent = state.succeeded;

  useEffect(() => {
    if (sent) setForm({ name: "", email: "", message: "" });
  }, [sent]);

  return (
    <section id="contact" className="relative bg-[var(--background)]">
      <div className={`relative mx-auto w-[calc(100%-1.5rem)] max-w-5xl border-x sm:w-[calc(100%-3rem)] ${LINE}`}>
        <Cross className="-left-[6.5px] -top-[6.5px]" />
        <Cross className="-right-[6.5px] -top-[6.5px]" />
        <Cross className="-bottom-[6.5px] -left-[6.5px]" />
        <Cross className="-bottom-[6.5px] -right-[6.5px]" />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex flex-col gap-6 px-5 pb-6 pt-14 sm:gap-8 sm:px-10 sm:pb-14 sm:pt-20"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex shrink-0 items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--main)]">
              <span>04</span>
              <span>Contact</span>
            </div>
            <span className="flex items-center gap-1.5 text-[var(--secondary)]">
              <Hand className="-rotate-2 text-xl sm:text-3xl">say hello</Hand>
              <Sparkle className="h-4 w-4 sm:h-5 sm:w-5" />
            </span>
          </div>
          <div className="flex flex-col gap-4 sm:gap-5">
            <h2 className="text-[clamp(30px,4vw,42px)] font-black leading-[1.05] tracking-tight text-[var(--foreground)]">
              Let&apos;s build something <span className="text-[var(--main)]">together.</span>
            </h2>
            <p className="max-w-xl text-[14px] font-light leading-[1.8] text-[var(--foreground)]/65 sm:text-[15px]">
              Open to freelance projects and full-time roles. Send a message and I&apos;ll get back to you within a day.
            </p>
          </div>
        </motion.div>

        <Block className="max-sm:border-t-0 max-sm:[&>span]:hidden">
          <div className="grid lg:grid-cols-12">
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: EASE }}
            className={`flex min-w-0 flex-col gap-5 px-5 pb-8 pt-2 sm:gap-6 sm:px-10 sm:py-12 lg:col-span-7 lg:border-r ${LINE}`}
          >
            <div className="grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2 sm:gap-6">
              <label className="flex flex-col gap-2.5">
                <span className={label}>Name</span>
                <input
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className={field}
                />
              </label>
              <label className="flex flex-col gap-2.5">
                <span className={label}>Email</span>
                <input
                  name="email"
                  type="email"
                  placeholder="you@email.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  className={field}
                />
              </label>
            </div>

            <label className="flex flex-col gap-2.5">
              <span className={label}>Message</span>
              <textarea
                name="message"
                placeholder="Tell me about your project"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
                className={`${field} resize-none leading-[1.8]`}
              />
            </label>

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <motion.span
                className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--main)]"
                animate={{ opacity: sent ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              >
                Thanks. Talk soon.
              </motion.span>
              <button
                type="submit"
                disabled={state.submitting}
                className="group inline-flex h-12 w-full shrink-0 cursor-pointer items-center justify-between gap-2.5 rounded-full bg-[var(--foreground)] pl-6 pr-1.5 text-[13px] font-medium text-[var(--background)] transition-colors duration-300 hover:bg-[var(--blush)] hover:text-[#131313] disabled:opacity-60 sm:w-auto sm:justify-start"
              >
                {sent ? "Sent" : state.submitting ? "Sending" : "Send message"}
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--background)] text-[var(--foreground)]">
                  <FlyArrow size={16} />
                </span>
              </button>
            </div>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: EASE }}
            className={`flex flex-col items-center gap-8 border-t px-5 py-8 text-center sm:px-10 sm:py-12 lg:col-span-5 lg:items-stretch lg:border-t-0 lg:text-left ${LINE}`}
          >
            <div className="flex flex-col items-center gap-6 lg:items-stretch">
              {contacts.map((c) => (
                <a key={c.href} href={c.href} className="group flex min-w-0 flex-col items-center gap-2 lg:items-start">
                  <span className={label}>{c.kicker}</span>
                  <span className="break-all text-[16px] font-medium leading-[1.3] text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--main)] sm:text-[18px]">
                    {c.label}
                  </span>
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-4">
              <span className={`${label} hidden lg:block`}>Elsewhere</span>
              <div className="flex flex-row items-center justify-center gap-6 lg:flex-col lg:items-start lg:justify-start lg:gap-3">
                {socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className="group inline-flex w-fit items-center gap-3 text-[15px] font-medium text-[var(--foreground)]/80 transition-colors duration-300 hover:text-[var(--main)]"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 shrink-0">
                      <path d={s.path} />
                    </svg>
                    <span className="hidden lg:inline">{s.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
          </div>
        </Block>

        <Block className="flex items-center justify-center py-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--foreground)]/30">
            Oussama Fannah &copy; 2026
          </span>
        </Block>
      </div>
    </section>
  );
}