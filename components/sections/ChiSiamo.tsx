const values = [
  {
    n: "01",
    title: "Comunità",
    body: "Un punto di riferimento per gli ingegneri del territorio: ascolto, confronto e supporto reciproco.",
    color: "bg-brand-blue",
  },
  {
    n: "02",
    title: "Innovazione",
    body: "Sicurezza, sostenibilità e trasformazione digitale: i temi che guidano la nostra attività.",
    color: "bg-brand-green",
  },
  {
    n: "03",
    title: "Territorio",
    body: "Tavoli tecnici con i Comuni, dialogo con le istituzioni, iniziative aperte ai cittadini.",
    color: "bg-brand-coral",
  },
];

export default function ChiSiamo() {
  return (
    <section id="chi-siamo" className="pt-20 pb-32 bg-surface">
      <div className="mx-auto max-w-[1240px] px-7">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <p className="font-display text-xs uppercase tracking-[0.25em] text-muted mb-4">
            Chi Siamo
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-ink leading-tight mb-6">
            Radici solide,{" "}
            <em className="not-italic text-brand-blue">sguardo</em> al futuro.
          </h2>
          <p className="font-serif italic text-lg text-ink-soft leading-relaxed">
            L&apos;Associazione Ingegneri del Calatino è una comunità professionale che da anni
            rappresenta gli interessi della categoria nel comprensorio calatino, promuovendo
            il confronto, la{" "}
            <em>crescita tecnica</em> e il dialogo con le istituzioni locali.
          </p>
        </div>

        {/* Values grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {values.map((v) => (
            <div
              key={v.n}
              className="group p-8 border border-rule rounded-2xl transition-all hover:pl-12 hover:bg-paper cursor-default"
            >
              <span className="font-display text-xs text-muted tracking-widest mb-3 block">
                {v.n}
              </span>
              <div className={`w-2 h-2 rounded-full ${v.color} mb-4`} />
              <h3 className="font-serif text-xl font-semibold text-ink mb-3">{v.title}</h3>
              <p className="font-sans text-sm text-ink-soft leading-relaxed">{v.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
