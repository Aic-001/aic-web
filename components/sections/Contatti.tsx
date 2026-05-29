import { Mail, MapPin, Building2 } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faInstagram } from "@fortawesome/free-brands-svg-icons";

const blocks = [
  {
    icon: Mail,
    label: "Email",
    value: "info@ingegneridelcalatino.it",
    href: "mailto:info@ingegneridelcalatino.it",
  },
  {
    icon: MapPin,
    label: "Territorio",
    value: "Caltagirone e comprensorio calatino",
    href: null,
  },
  {
    icon: Building2,
    label: "Riferimento",
    value: "Provincia di Catania, Sicilia",
    href: null,
  },
];

export default function Contatti() {
  return (
    <section id="contatti" className="py-32 bg-paper">
      <div className="mx-auto max-w-[1240px] px-7">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <p className="font-display text-xs uppercase tracking-[0.25em] text-muted mb-4">
            Contatti
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-ink leading-tight mb-6">
            Restiamo <em className="not-italic text-brand-blue">in contatto.</em>
          </h2>
          <p className="font-sans text-base text-ink-soft leading-relaxed">
            Per informazioni sull&apos;associazione, sull&apos;adesione o per collaborazioni
            con il territorio, scrivici.
          </p>
        </div>

        {/* Contact blocks */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          {blocks.map((b) => {
            const Icon = b.icon;
            const inner = (
              <div className="flex items-start gap-4 p-6 bg-surface border border-rule rounded-2xl h-full">
                <div className="w-10 h-10 rounded-xl bg-brand-blue/10 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-brand-blue" />
                </div>
                <div>
                  <p className="font-display text-xs uppercase tracking-widest text-muted mb-1">
                    {b.label}
                  </p>
                  <p className="font-sans text-sm text-ink leading-relaxed">{b.value}</p>
                </div>
              </div>
            );
            return b.href ? (
              <a key={b.label} href={b.href} className="hover:opacity-80 transition-opacity">
                {inner}
              </a>
            ) : (
              <div key={b.label}>{inner}</div>
            );
          })}
        </div>

        {/* Social */}
        <div className="flex items-center gap-4">
          <p className="font-display text-xs uppercase tracking-widest text-muted">
            Seguici su
          </p>
          <div className="flex gap-3">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-rule flex items-center justify-center hover:border-brand-coral hover:text-brand-coral transition-colors text-muted"
              aria-label="Facebook"
            >
              <FontAwesomeIcon icon={faFacebookF} className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-rule flex items-center justify-center hover:border-brand-coral hover:text-brand-coral transition-colors text-muted"
              aria-label="Instagram"
            >
              <FontAwesomeIcon icon={faInstagram} className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
