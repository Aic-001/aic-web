import { BookOpen, Landmark, Lightbulb } from "lucide-react";

const attivita = [
  {
    n: "01",
    icon: BookOpen,
    title: "Incontri tematici",
    body: "Momenti formativi e di divulgazione aperti al pubblico sui temi della sicurezza, della sostenibilità e della trasformazione digitale.",
    color: "text-brand-blue",
    bg: "bg-brand-blue/10",
  },
  {
    n: "02",
    icon: Landmark,
    title: "Tavoli tecnici",
    body: "Confronto costante con i Comuni del comprensorio e le Amministrazioni locali, per offrire supporto tecnico qualificato al territorio.",
    color: "text-brand-green",
    bg: "bg-brand-green/10",
  },
  {
    n: "03",
    icon: Lightbulb,
    title: "Supporto ai professionisti",
    body: "Momenti di ascolto dedicati alle esigenze degli ingegneri, aggiornamento professionale e networking tra colleghi del Calatino.",
    color: "text-brand-coral",
    bg: "bg-brand-coral/10",
  },
];

export default function Attivita() {
  return (
    <section id="attivita" className="py-32 bg-surface">
      <div className="mx-auto max-w-[1240px] px-7">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <p className="font-display text-xs uppercase tracking-[0.25em] text-muted mb-4">
            Attività
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-ink leading-tight mb-6">
            Le nostre <em className="not-italic text-brand-blue">attività.</em>
          </h2>
          <p className="font-serif italic text-lg text-ink-soft leading-relaxed">
            Formazione, divulgazione e supporto tecnico: le iniziative che rendono
            l&apos;ingegneria uno strumento di crescita concreta per il territorio.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {attivita.map((a) => {
            const Icon = a.icon;
            return (
              <div
                key={a.n}
                className="group p-8 border border-rule rounded-2xl transition-all hover:bg-paper hover:shadow-md cursor-default"
              >
                <span className="font-display text-xs text-muted tracking-widest mb-6 block">
                  {a.n}
                </span>
                <div
                  className={`w-12 h-12 rounded-xl ${a.bg} flex items-center justify-center mb-6
                    transition-transform group-hover:-translate-y-1`}
                >
                  <Icon className={`w-5 h-5 ${a.color}`} />
                </div>
                <h3 className="font-serif text-xl font-semibold text-ink mb-3">
                  {a.title}
                </h3>
                <p className="font-sans text-sm text-ink-soft leading-relaxed">{a.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
