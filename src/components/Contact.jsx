import { Mail, Phone, Globe, ExternalLink } from "lucide-react";
import { profile, references } from "../data/cv";

export default function Contact() {
  return (
    <section id="contact">
      <div className="mx-auto max-w-6xl px-6 md:px-10 py-16 md:py-20">
        <div className="grid md:grid-cols-[auto_1fr] gap-10 md:gap-16">
          <p className="font-mono text-xs tracking-[0.2em] text-signal uppercase self-start pt-1">
            Contact
          </p>

          <div>
            <h2 className="font-display text-3xl md:text-4xl text-paper leading-tight max-w-xl">
              Open to research collaboration, product consulting, and
              speaking engagements.
            </h2>

            <div className="mt-10 grid sm:grid-cols-2 gap-4 max-w-xl">
              <a
                href={`mailto:${profile.email}`}
                className="focus-ring flex items-center gap-3 border border-line px-4 py-3 text-sm text-paper hover:border-signal transition-colors"
              >
                <Mail size={16} className="text-signal shrink-0" />
                {profile.email}
              </a>
              <a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="focus-ring flex items-center gap-3 border border-line px-4 py-3 text-sm text-paper hover:border-signal transition-colors"
              >
                <Phone size={16} className="text-signal shrink-0" />
                {profile.phone}
              </a>
              <a
                href={profile.scholar}
                target="_blank"
                rel="noreferrer"
                className="focus-ring flex items-center gap-3 border border-line px-4 py-3 text-sm text-paper hover:border-signal transition-colors"
              >
                <ExternalLink size={16} className="text-signal shrink-0" />
                Google Scholar
              </a>
              <a
                href={profile.orcid}
                target="_blank"
                rel="noreferrer"
                className="focus-ring flex items-center gap-3 border border-line px-4 py-3 text-sm text-paper hover:border-signal transition-colors"
              >
                <Globe size={16} className="text-signal shrink-0" />
                ORCID
              </a>
            </div>

            <div className="mt-16 pt-10 border-t border-line">
              <h3 className="font-mono text-xs tracking-[0.2em] uppercase text-muted mb-6">
                References available on request
              </h3>
              <div className="grid sm:grid-cols-3 gap-8">
                {references.map((r) => (
                  <div key={r.name}>
                    <p className="font-display text-paper text-sm">{r.name}</p>
                    <p className="text-xs text-muted mt-1.5 leading-relaxed">{r.title}</p>
                    <p className="text-xs font-mono text-muted mt-2">{r.email}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 md:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-muted">
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="font-mono text-xs text-muted">
            {profile.org} · {profile.location}
          </p>
        </div>
      </footer>
    </section>
  );
}
