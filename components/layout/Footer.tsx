import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faInstagram } from "@fortawesome/free-brands-svg-icons";

const menuLinks = [
  { label: "Chi Siamo", href: "#chi-siamo" },
  { label: "Direttivo", href: "#direttivo" },
  { label: "Attività", href: "#attivita" },
  { label: "Adesione", href: "#adesione" },
  { label: "Contatti", href: "#contatti" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-paper/70 pt-16 pb-8">
      <div className="mx-auto max-w-[1240px] px-7">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-paper/10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <Image src="/logo-aic.png" alt="AIC Logo" width={36} height={36} className="w-9 h-9 object-contain" />
              <span className="font-serif font-semibold text-paper text-sm leading-tight">
                Associazione<br />Ingegneri del Calatino
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              Dal territorio, per il territorio. Una comunità professionale al servizio degli ingegneri del comprensorio calatino.
            </p>
          </div>

          {/* Menu */}
          <div>
            <h4 className="font-display font-semibold text-paper text-xs uppercase tracking-widest mb-4">Menu</h4>
            <ul className="space-y-2">
              {menuLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm hover:text-brand-coral transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contatti */}
          <div>
            <h4 className="font-display font-semibold text-paper text-xs uppercase tracking-widest mb-4">Contatti</h4>
            <p className="text-sm mb-1">info@ingegneridelcalatino.it</p>
            <p className="text-sm">Caltagirone e comprensorio calatino</p>
            <p className="text-sm">Provincia di Catania, Sicilia</p>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-display font-semibold text-paper text-xs uppercase tracking-widest mb-4">Seguici</h4>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-paper/20 flex items-center justify-center hover:border-brand-coral hover:text-brand-coral transition-colors"
                aria-label="Facebook"
              >
                <FontAwesomeIcon icon={faFacebookF} className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-paper/20 flex items-center justify-center hover:border-brand-coral hover:text-brand-coral transition-colors"
                aria-label="Instagram"
              >
                <FontAwesomeIcon icon={faInstagram} className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        <p className="text-xs text-center mt-8 text-paper/40">
          © {new Date().getFullYear()} Associazione Ingegneri del Calatino. Tutti i diritti riservati.
        </p>
      </div>
    </footer>
  );
}
