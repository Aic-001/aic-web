const direttivo = [
  { name: "Stefano Russo", role: "Presidente", presidente: true },
  { name: "Egidio Sinatra", role: "Vice-Presidente", presidente: false },
  { name: "Antonino Gazzano", role: "Segretario", presidente: false },
  { name: "Cristian Giaquinta", role: "Tesoriere", presidente: false },
  { name: "Gaetano Mineo", role: "Consigliere", presidente: false },
  { name: "Sergio Anfuso", role: "Consigliere", presidente: false },
  { name: "Francesco Grassi", role: "Consigliere", presidente: false },
];

const revisori = [
  { name: "Emanuela Foti" },
  { name: "Vito Zingale" },
  { name: "Gaetano Boscarello" },
];

export default function Direttivo() {
  return (
    <section id="direttivo" className="py-32 bg-paper-deep">
      <div className="mx-auto max-w-[1240px] px-7">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <p className="font-display text-xs uppercase tracking-[0.25em] text-muted mb-4">
            Direttivo
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-ink leading-tight mb-6">
            Chi <em className="not-italic text-brand-blue">guida</em>{" "}
            l&apos;Associazione.
          </h2>
          <p className="font-serif italic text-lg text-ink-soft leading-relaxed">
            Il Consiglio Direttivo è composto da professionisti del territorio eletti
            dall&apos;assemblea dei soci, impegnati a rappresentare la categoria e
            promuovere le iniziative dell&apos;Associazione.
          </p>
        </div>

        {/* Roster grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {direttivo.map((m) => (
            <div
              key={m.name}
              className={`flex items-center gap-4 p-5 rounded-xl border transition-colors hover:bg-paper cursor-default ${
                m.presidente
                  ? "border-brand-coral bg-surface"
                  : "border-rule bg-surface/60"
              }`}
            >
              {m.presidente && (
                <div className="w-1 self-stretch rounded-full bg-brand-coral shrink-0" />
              )}
              <div>
                <p className="font-serif font-semibold text-ink">{m.name}</p>
                <p className="font-display text-xs text-muted tracking-wide mt-0.5">
                  {m.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Revisori */}
        <div className="border-t border-rule pt-10">
          <p className="font-display text-xs uppercase tracking-[0.25em] text-muted mb-6">
            Collegio dei Revisori
          </p>
          <div className="flex flex-wrap gap-4">
            {revisori.map((r) => (
              <div
                key={r.name}
                className="px-5 py-3 bg-surface border border-rule rounded-xl"
              >
                <p className="font-serif font-medium text-ink">{r.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
