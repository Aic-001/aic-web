"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const navLinks = [
  { label: "Chi Siamo", href: "#chi-siamo" },
  { label: "Direttivo", href: "#direttivo" },
  { label: "Attività", href: "#attivita" },
  { label: "Contatti", href: "#contatti" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-rule bg-paper/90 backdrop-blur-md backdrop-saturate-150"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1240px] px-7 h-[76px] flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 shrink-0">
          <Image src="/logo-aic.png" alt="AIC Logo" width={60} height={60} className="w-[60px] h-[60px] object-contain" />
          <span className="font-serif font-semibold text-ink text-sm leading-tight hidden sm:block">
            Associazione<br />Ingegneri del Calatino
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative font-display text-sm font-medium text-ink-soft hover:text-ink transition-colors
                  after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:w-full after:bg-brand-coral
                  after:scale-x-0 after:origin-left after:transition-transform hover:after:scale-x-100"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#adesione"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-ink text-paper text-sm font-medium
                transition-all hover:bg-brand-blue-deep hover:-translate-y-0.5 hover:shadow-lg"
            >
              Iscriviti
            </a>
          </li>
        </ul>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
        >
          <span className={`block w-6 h-0.5 bg-ink transition-all ${open ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-ink transition-all ${open ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-paper border-b border-rule ${
          open ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col px-7 pb-6 gap-4">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={close}
                className="block font-display text-sm font-medium text-ink-soft hover:text-ink transition-colors py-1"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#adesione"
              onClick={close}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-ink text-paper text-sm font-medium"
            >
              Iscriviti
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
