import { ArrowRight } from "lucide-react";

export default function Adesione() {
  return (
    <section id="adesione" className="py-32 bg-ink relative overflow-hidden">
      {/* Decorative circle */}
      <div className="absolute -right-32 -top-32 w-96 h-96 rounded-full bg-brand-blue/10 pointer-events-none" />
      <div className="absolute -left-20 bottom-0 w-64 h-64 rounded-full bg-brand-coral/10 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-[1240px] px-7 text-center">
        <p className="font-display text-xs uppercase tracking-[0.25em] text-paper/50 mb-4">
          Adesione
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-paper leading-tight mb-6 max-w-2xl mx-auto">
          Entra a far parte dell&apos;
          <em className="not-italic text-brand-coral">Associazione.</em>
        </h2>
        <p className="font-sans text-base text-paper/70 leading-relaxed max-w-xl mx-auto mb-10">
          Unisciti alla comunità degli ingegneri del Calatino. Condividi esperienze,
          partecipa alle iniziative e contribuisci allo sviluppo del territorio.
        </p>
        <a
          href="mailto:info@ingegneridelcalatino.it?subject=Richiesta%20informazioni%20adesione"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-brand-coral text-white font-medium
            transition-all hover:bg-brand-coral/90 hover:-translate-y-0.5 hover:shadow-xl"
        >
          Richiedi informazioni <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
}
