"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Check, Copy, Menu, X } from "lucide-react";
import {
  HERO_DATA,
  PROJECTS,
  SKILL_NOTES,
  JOURNEY_DATA,
  CONTACT_LINKS,
} from "@/data/portfolio";
import {
  ZigzagDivider,
  Sparkle,
  WashiTape,
  PushPin,
} from "@/components/Decorations";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Profile", href: "#profile" },
  { label: "About Me", href: "#skills" },
  { label: "Works", href: "#works" },
  { label: "Contact Me", href: "#contact" },
];

export default function PortfolioClient() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <div className="paper-grain min-h-screen overflow-x-clip">
      {/* ==================== STICKY HEADER ==================== */}
      <header className="sticky top-0 z-40 bg-[#EFE7D6]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4 md:px-10">
          <a
            href="#home"
            className="font-display text-lg tracking-tight text-[#284B46] transition-opacity hover:opacity-80"
          >
            bea.
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 md:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-mono text-xs text-[#4A5550] transition-colors hover:text-[#A54634]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="rounded-lg p-1.5 text-[#284B46] md:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-[#D8CEBA] bg-[#EFE7D6] px-6 md:hidden"
            >
              <div className="flex flex-col gap-3 py-4">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-mono text-sm text-[#284B46] hover:text-[#A54634]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>

        <ZigzagDivider strokeColor="#C9BEA8" />
      </header>

      <main>
        {/* ==================== 00 / HERO ==================== */}
        <section id="home" className="bg-[#EFE7D6] pt-14 pb-20 md:pt-20 md:pb-24">
          <div
            id="profile"
            className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-14 px-6 md:grid-cols-12 md:px-10"
          >
            {/* Left Intro */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="md:col-span-7"
            >
              <p className="font-mono text-xs tracking-wide text-[#6E675C]">
                {HERO_DATA.eyebrow}
              </p>

              <h1 className="mt-4 font-display text-5xl leading-[1.02] tracking-wide text-[#A54634] sm:text-6xl md:text-[4.25rem]">
                {HERO_DATA.firstName}
                <br />
                {HERO_DATA.lastName}
              </h1>

              <p className="mt-6 max-w-md text-sm leading-relaxed text-[#4E4C46] sm:text-[15px]">
                {HERO_DATA.bio}
              </p>

              <a
                href="#works"
                className="mt-10 inline-flex items-center gap-2 font-mono text-xs text-[#6E675C] transition-colors hover:text-[#284B46]"
              >
                <span>{HERO_DATA.scrollHint}</span>
                <span className="inline-block animate-bounce">↓</span>
              </a>
            </motion.div>

            {/* Right Monogram Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, rotate: -1 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="relative mx-auto w-full max-w-[300px] md:col-span-5"
            >
              {/* Floating Sparkles */}
              <Sparkle
                color="#A54634"
                size={30}
                className="absolute -top-6 -left-6 z-10"
              />
              <Sparkle
                color="#D58A7E"
                size={14}
                delay={1.2}
                className="absolute -bottom-3 -left-5 z-10"
              />
              <Sparkle
                color="#284B46"
                size={20}
                delay={0.6}
                className="absolute -right-5 -bottom-5 z-10"
              />

              {/* Asymmetric Blush Card */}
              <motion.div
                whileHover={{ y: -5, rotate: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="relative flex aspect-[1.08/1] flex-col justify-center rounded-tl-xl rounded-tr-[56px] rounded-bl-[56px] rounded-br-xl border border-[#CFAEA4] bg-[#EED2CA] px-9 py-10 shadow-[0_10px_28px_rgba(120,85,72,0.08)]"
              >
                <WashiTape
                  color="rgba(250, 246, 238, 0.85)"
                  className="absolute -top-3 left-1/2 -translate-x-1/2 rotate-[5deg]"
                />
                <span className="font-display text-5xl tracking-tight text-[#284B46] sm:text-[3.5rem]">
                  {HERO_DATA.monogram}
                </span>
                <p className="mt-3 font-mono text-[11px] text-[#5C534E]">
                  {HERO_DATA.monogramCaption}
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ==================== 01 / WORKS ==================== */}
        <ZigzagDivider strokeColor="#D3B1A8" bgColor="#EED2CA" />
        <section id="works" className="bg-[#EED2CA] pt-14 pb-24">
          <div className="mx-auto max-w-5xl px-6 md:px-10">
            <div className="text-center">
              <p className="font-mono text-[11px] tracking-[0.18em] text-[#7D645E] uppercase">
                01 / SELECTED PROJECTS
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-wide text-[#284B46] sm:text-4xl">
                WORKS
              </h2>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:gap-12">
              {PROJECTS.map((project, idx) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 24, rotate: project.tilt }}
                  whileInView={{ opacity: 1, y: 0, rotate: project.tilt }}
                  viewport={{ once: true, amount: 0.25 }}
                  whileHover={{
                    y: -8,
                    rotate: 0,
                    transition: { type: "spring", stiffness: 280, damping: 20 },
                  }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="group relative rounded-sm bg-[#FAF7F0] p-4 pb-5 shadow-[0_10px_25px_rgba(74,52,46,0.12)] transition-shadow hover:shadow-[0_20px_38px_rgba(74,52,46,0.18)]"
                >
                  {/* Top Washi Tape */}
                  <WashiTape
                    color={project.tapeBg}
                    className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-1"
                  />

                  {/* Colored Inner Polaroid Frame */}
                  <div
                    className="relative flex aspect-[16/10] flex-col justify-between overflow-hidden rounded-[2px] p-5"
                    style={{ backgroundColor: project.cardBg }}
                  >
                    <span className="font-mono text-[10px] tracking-[0.14em] text-[#4C5C58] uppercase">
                      {project.number}
                    </span>

                    <div className="my-auto">
                      <span className="font-display text-5xl text-[#284B46] transition-transform duration-300 group-hover:scale-105 inline-block sm:text-6xl">
                        {project.monogram}
                      </span>
                    </div>

                    <span className="font-mono text-[11px] text-[#4C5C58]">
                      {project.title}
                    </span>

                    {/* Modern Hover Summary Overlay */}
                    <div className="absolute inset-x-3 bottom-3 translate-y-3 rounded-lg bg-[#FAF7F0]/95 p-3 text-xs leading-relaxed text-[#2D3B38] opacity-0 shadow-sm backdrop-blur-sm transition-all duration-250 group-hover:translate-y-0 group-hover:opacity-100">
                      {project.tagline}
                    </div>
                  </div>

                  {/* Polaroid Caption Footer */}
                  <div className="mt-4 flex items-center justify-between gap-3 px-1">
                    <h3 className="font-heading text-base font-semibold text-[#2D3B38]">
                      {project.title}
                    </h3>
                    <a
                      href={project.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md bg-[#284B46] px-3.5 py-1.5 font-mono text-[11px] text-[#FAF7F0] transition-colors hover:bg-[#A54634]"
                    >
                      <span>View Code</span>
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 02 / SKILLS ==================== */}
        <ZigzagDivider strokeColor="#A7BFA7" bgColor="#C7DAC8" />
        <section id="skills" className="bg-[#C7DAC8] pt-14 pb-24">
          <div className="mx-auto max-w-5xl px-6 md:px-10">
            <div className="text-center">
              <p className="font-mono text-[11px] tracking-[0.18em] text-[#556B58] uppercase">
                02 / MY TOOLKIT
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-[#284B46] sm:text-4xl">
                Skills
              </h2>
              <p className="mt-2 font-mono text-xs text-[#4C6150]">
                A space for the skills behind the work.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
              {SKILL_NOTES.map((note, idx) => (
                <motion.div
                  key={note.number}
                  initial={{ opacity: 0, y: 20, rotate: note.tilt }}
                  whileInView={{ opacity: 1, y: 0, rotate: note.tilt }}
                  viewport={{ once: true, amount: 0.3 }}
                  whileHover={{
                    rotate: note.tilt > 0 ? note.tilt + 1.8 : note.tilt - 1.8,
                    y: -4,
                    transition: { type: "spring", stiffness: 260, damping: 14 },
                  }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  style={{ backgroundColor: note.bg }}
                  className="origin-top rounded-sm px-6 pt-4 pb-7 shadow-[0_8px_20px_rgba(40,68,52,0.1)]"
                >
                  <div className="flex justify-center">
                    <PushPin />
                  </div>

                  <p className="mt-3 font-mono text-[10px] text-[#7D786E]">
                    {note.number}
                  </p>
                  <h3 className="mt-1 font-heading text-lg font-semibold text-[#284B46]">
                    {note.title}
                  </h3>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {note.items.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-[#284B46]/15 bg-white/60 px-2.5 py-1 font-mono text-[11px] text-[#354844]"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 03 / EDUCATION & EXPERIENCE ==================== */}
        <ZigzagDivider strokeColor="#AEBFCE" bgColor="#D0DCE8" />
        <section id="journey" className="bg-[#D0DCE8] pt-14 pb-24">
          <div className="mx-auto max-w-5xl px-6 md:px-10">
            <div className="text-center">
              <p className="font-mono text-[11px] tracking-[0.18em] text-[#5B6D7E] uppercase">
                03 / MY JOURNEY
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-wide text-[#284B46] sm:text-4xl">
                EDUCATION AND EXPERIENCE
              </h2>
            </div>

            <div className="mt-14 grid grid-cols-1 items-start gap-10 md:grid-cols-12">
              {/* Left Column: Highlight Card + Narrative */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5 }}
                className="md:col-span-6"
              >
                <div className="relative rounded-2xl bg-[#F7F4EC] px-7 py-6 shadow-[0_8px_22px_rgba(45,65,88,0.08)]">
                  <Sparkle
                    color="#A54634"
                    size={22}
                    className="absolute -top-2.5 -right-2.5"
                  />
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#7A756B] uppercase">
                    {JOURNEY_DATA.eyebrow}
                  </p>
                  <h3 className="mt-1.5 font-heading text-2xl font-semibold text-[#284B46]">
                    {JOURNEY_DATA.heading}
                  </h3>
                </div>

                <div className="mt-6 space-y-4 px-1 text-sm leading-relaxed text-[#3D4B59]">
                  {JOURNEY_DATA.paragraphs.map((text, index) => (
                    <p key={index}>{text}</p>
                  ))}
                </div>
              </motion.div>

              {/* Right Column: Certifications Frosted Card */}
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="rounded-tl-xl rounded-tr-[42px] rounded-b-xl border border-white/60 bg-white/45 p-7 shadow-[0_8px_24px_rgba(45,65,88,0.06)] backdrop-blur-sm md:col-span-6"
              >
                <h3 className="font-mono text-xs font-medium tracking-[0.15em] text-[#284B46] uppercase">
                  CERTIFICATIONS
                </h3>
                <div className="my-4 h-px w-full bg-[#B5C5D4]" />

                <ul className="space-y-4">
                  {JOURNEY_DATA.certifications.map((cert) => (
                    <li
                      key={cert.title}
                      className="rounded-lg bg-white/50 px-4 py-3 transition-colors hover:bg-white/80"
                    >
                      <p className="font-heading text-sm font-semibold text-[#284B46]">
                        {cert.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-[#5B6D7E]">
                        {cert.issuer}
                      </p>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ==================== 04 / CONTACT ME ==================== */}
        <ZigzagDivider strokeColor="#D9D0BE" bgColor="#F5F1E6" />
        <section id="contact" className="bg-[#F5F1E6] pt-14 pb-16">
          <div className="mx-auto max-w-5xl px-6 md:px-10">
            <div className="text-center">
              <p className="font-mono text-[11px] tracking-[0.18em] text-[#7D7668] uppercase">
                04 / GET IN TOUCH
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-wide text-[#284B46] sm:text-4xl">
                CONTACT ME
              </h2>
            </div>

            <div className="mt-14 grid grid-cols-1 items-center gap-10 md:grid-cols-12">
              {/* Left Column: Numbered Contact List */}
              <ul className="space-y-4 md:col-span-6">
                {CONTACT_LINKS.map((item) => (
                  <li key={item.number} className="flex items-center gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EED2CA] font-mono text-[11px] font-medium text-[#7A4439]">
                      {item.number}
                    </span>

                    {item.copyable ? (
                      <button
                        type="button"
                        onClick={() => handleCopyEmail(item.label)}
                        className="group inline-flex items-center gap-2 font-mono text-sm text-[#2D3B38] transition-colors hover:text-[#A54634]"
                      >
                        <span>{item.label}</span>
                        {copiedEmail ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#C7DAC8] px-2 py-0.5 text-[10px] text-[#284B46]">
                            <Check size={11} /> Copied
                          </span>
                        ) : (
                          <Copy
                            size={13}
                            className="opacity-45 transition-opacity group-hover:opacity-100"
                          />
                        )}
                      </button>
                    ) : (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 font-mono text-sm text-[#2D3B38] transition-colors hover:text-[#A54634]"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight
                          size={13}
                          className="opacity-40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                        />
                      </a>
                    )}
                  </li>
                ))}
              </ul>

              {/* Right Column: Sage Green CTA Card */}
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="relative rounded-tl-xl rounded-tr-xl rounded-bl-[42px] rounded-br-xl border border-dashed border-[#8FA890] bg-[#C9DBC8] p-8 md:col-span-6"
              >
                <Sparkle
                  color="#A54634"
                  size={24}
                  className="absolute -top-3 -right-2.5"
                />
                <h3 className="font-heading text-2xl leading-snug font-semibold text-[#284B46]">
                  Have a project
                  <br />
                  in mind?
                </h3>
                <a
                  href="mailto:beamolar125@gmail.com"
                  className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-[#3C5646] underline decoration-[#3C5646]/40 underline-offset-4 transition-colors hover:text-[#A54634]"
                >
                  <span>Let&apos;s connect.</span>
                  <ArrowUpRight size={13} />
                </a>
              </motion.div>
            </div>

            {/* Footer */}
            <footer className="mt-16 border-t border-[#DED6C5] pt-6">
              <p className="font-mono text-[10px] tracking-[0.16em] text-[#837B6D] uppercase">
                BEA MOLAR / PORTFOLIO
              </p>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}