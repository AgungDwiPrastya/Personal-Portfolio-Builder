import { SiWhatsapp } from "react-icons/si";
import { Mail, Linkedin, Github } from "lucide-react";

const socials = [
  { icon: Mail, href: "mailto:Agungdwiprastya877@gmail.com", label: "Email" },
  { icon: SiWhatsapp, href: "https://wa.link/urtz3v", label: "WhatsApp" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/agung-dwi-prastya-427478270", label: "LinkedIn" },
  { icon: Github, href: "https://github.com/AgungDwiPrastya", label: "GitHub" },
];

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Certifications", href: "#certifications" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-border/50 py-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/3 to-transparent pointer-events-none" />

      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl font-bold font-mono tracking-tighter text-primary">ADP</span>
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              Informatics Engineering Graduate — bridging code and creativity since day one.
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {socials.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="p-2.5 rounded-full border border-border/60 text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/10 transition-all duration-200 hover:shadow-[0_0_16px_hsl(var(--primary)/0.3)]"
                >
                  <Icon size={16} />
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/30 text-center">
          <p className="text-xs font-mono text-muted-foreground">
            &copy; {new Date().getFullYear()} Agung Dwi Prastyo. Crafted with precision and purpose.
          </p>
        </div>
      </div>
    </footer>
  );
}
