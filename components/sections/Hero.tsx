import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center justify-center bg-paper overflow-hidden"
    >
      {/* Decorative background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-paper via-paper to-paper-deep pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-[1240px] px-7 text-center py-32 pt-40">
        {/* Logo */}
        <div className="flex justify-center mb-10">
          <Image
            src="/logo-aic.png"
            alt="Logo AIC"
            width={140}
            height={140}
            className="w-[140px] h-[140px] object-contain"
            priority
          />
        </div>

        {/* Eyebrow */}
        <p className="font-display text-xs uppercase tracking-[0.25em] text-muted mb-4">
          Caltagirone · Sicilia
        </p>

        {/* Heading */}
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-ink leading-tight mb-6 max-w-3xl mx-auto">
          Associazione{" "}
          <em className="not-italic text-brand-blue">Ingegneri</em> del Calatino
        </h1>

        {/* Tagline */}
        <p className="font-display text-base sm:text-lg text-muted font-medium tracking-wide mb-6">
          Dal territorio, per il territorio.
        </p>

        {/* Body */}
        <p className="font-sans text-base sm:text-lg text-ink-soft leading-relaxed max-w-2xl mx-auto mb-10">
          Una comunità professionale consolidata che guarda al futuro: formazione,
          innovazione e dialogo al servizio degli ingegneri e del comprensorio calatino.
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#adesione"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-ink text-paper font-medium text-sm
              transition-all hover:bg-brand-blue-deep hover:-translate-y-0.5 hover:shadow-lg"
          >
            Unisciti a noi <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#chi-siamo"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-rule text-ink font-medium text-sm
              transition-all hover:bg-paper-deep hover:-translate-y-0.5"
          >
            Scopri di più
          </a>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-paper to-transparent pointer-events-none" />
    </section>
  );
}
