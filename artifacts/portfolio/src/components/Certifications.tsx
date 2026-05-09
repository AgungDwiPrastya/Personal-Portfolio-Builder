import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award, ShieldCheck, Code } from "lucide-react";

const certs = [
  {
    icon: Award,
    issuer: "BNSP",
    title: "Program Analyst",
    description: "National certification for professional competency in software and system program analysis.",
    accent: "from-amber-500/20 to-yellow-500/5",
    iconColor: "text-amber-400",
    borderHover: "hover:border-amber-400/40",
    glow: "hover:shadow-[0_0_40px_rgba(251,191,36,0.08)]",
  },
  {
    icon: ShieldCheck,
    issuer: "Cisco",
    title: "Network Security",
    description: "Cisco-certified proficiency in network infrastructure and security protocols for enterprise environments.",
    accent: "from-blue-500/20 to-sky-500/5",
    iconColor: "text-blue-400",
    borderHover: "hover:border-blue-400/40",
    glow: "hover:shadow-[0_0_40px_rgba(96,165,250,0.08)]",
  },
  {
    icon: Code,
    issuer: "Python Institute",
    title: "PCAP Certification",
    description: "Certified Associate in Python Programming — demonstrates proficiency in Python fundamentals and OOP.",
    accent: "from-green-500/20 to-emerald-500/5",
    iconColor: "text-emerald-400",
    borderHover: "hover:border-emerald-400/40",
    glow: "hover:shadow-[0_0_40px_rgba(52,211,153,0.08)]",
  },
];

export default function Certifications() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="certifications" ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-primary/8 rounded-full blur-[120px]" />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="text-xs font-mono text-primary uppercase tracking-[0.3em]">Credentials</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight">Certifications</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {certs.map((cert, i) => {
            const Icon = cert.icon;
            return (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.15 * i }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className={`glass-card rounded-3xl p-8 bg-gradient-to-b ${cert.accent} border border-card-border/50 ${cert.borderHover} ${cert.glow} transition-all duration-400 group cursor-default`}
              >
                <div className={`p-4 rounded-2xl bg-card/60 border border-card-border/60 w-fit mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={28} className={cert.iconColor} />
                </div>

                <div className="mb-2">
                  <span className="text-[11px] font-mono text-muted-foreground uppercase tracking-widest">{cert.issuer}</span>
                </div>
                <h3 className="font-bold text-xl mb-3 leading-tight">{cert.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{cert.description}</p>

                <div className="mt-6 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-xs font-mono text-primary">Verified</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
