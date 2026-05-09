import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, ExternalLink, Linkedin, Github } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

const contacts = [
  {
    icon: Mail,
    label: "Email",
    value: "Agungdwiprastya877@gmail.com",
    href: "mailto:Agungdwiprastya877@gmail.com",
    color: "text-primary",
    bg: "bg-primary/10 border-primary/20 hover:border-primary/50",
    glow: "hover:shadow-[0_0_30px_hsl(var(--primary)/0.15)]",
    description: "Send a direct message",
  },
  {
    icon: SiWhatsapp,
    label: "WhatsApp",
    value: "wa.link/urtz3v",
    href: "https://wa.link/urtz3v",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/20 hover:border-emerald-400/50",
    glow: "hover:shadow-[0_0_30px_rgba(52,211,153,0.12)]",
    description: "Quick chat anytime",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "agung-dwi-prastya",
    href: "https://www.linkedin.com/in/agung-dwi-prastya-427478270",
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/20 hover:border-blue-400/50",
    glow: "hover:shadow-[0_0_30px_rgba(96,165,250,0.12)]",
    description: "Connect professionally",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "AgungDwiPrastya",
    href: "https://github.com/AgungDwiPrastya",
    color: "text-foreground",
    bg: "bg-card/60 border-card-border/60 hover:border-foreground/30",
    glow: "hover:shadow-[0_0_30px_rgba(255,255,255,0.05)]",
    description: "View my code",
  },
];

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/8 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="text-xs font-mono text-primary uppercase tracking-[0.3em]">Get In Touch</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight">Contact</h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Let's create meaningful digital experiences through technology and creativity.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {contacts.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 * i }}
                whileHover={{ y: -8, transition: { duration: 0.25 } }}
                data-testid={`link-contact-${c.label.toLowerCase()}`}
                className={`glass-card rounded-2xl p-6 border ${c.bg} ${c.glow} transition-all duration-300 group flex flex-col gap-4`}
              >
                <div className={`p-3 rounded-xl bg-card/60 w-fit border ${c.bg}`}>
                  <Icon size={22} className={c.color} />
                </div>
                <div>
                  <div className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-1">{c.label}</div>
                  <div className="font-semibold text-foreground text-sm truncate">{c.value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{c.description}</div>
                </div>
                <ExternalLink size={14} className="text-muted-foreground group-hover:text-primary transition-colors self-end mt-auto" />
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
