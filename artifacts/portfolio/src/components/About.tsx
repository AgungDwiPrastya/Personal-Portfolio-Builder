import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { label: "Years Experience", value: "5+" },
  { label: "Industries", value: "2" },
  { label: "Skill Domains", value: "3" },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-primary/10 rounded-full blur-[120px] -translate-y-1/2" />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="text-xs font-mono text-primary uppercase tracking-[0.3em]">About Me</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight">The Story Behind the Work</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Timeline story */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/40 to-transparent" />
            <div className="pl-8 space-y-10">
              <div className="relative">
                <div className="absolute -left-8 top-1 w-3 h-3 rounded-full bg-primary shadow-[0_0_12px_hsl(var(--primary))]" />
                <span className="text-xs font-mono text-primary uppercase tracking-widest">Origins</span>
                <p className="mt-3 text-lg text-muted-foreground leading-relaxed">
                  My professional journey began in the garment industry, where precision, layout structure, and visual detail became my foundation.
                </p>
              </div>
              <div className="relative">
                <div className="absolute -left-8 top-1 w-3 h-3 rounded-full bg-primary shadow-[0_0_12px_hsl(var(--primary))]" />
                <span className="text-xs font-mono text-primary uppercase tracking-widest">Pivot</span>
                <p className="mt-3 text-lg text-muted-foreground leading-relaxed">
                  Later, I pursued Informatics Engineering to understand how creativity and technology can work together to build impactful digital solutions.
                </p>
              </div>
              <div className="relative">
                <div className="absolute -left-8 top-1 w-3 h-3 rounded-full bg-primary shadow-[0_0_12px_hsl(var(--primary))]" />
                <span className="text-xs font-mono text-primary uppercase tracking-widest">Today</span>
                <p className="mt-3 text-lg text-muted-foreground leading-relaxed">
                  Today, I combine technical problem-solving with creative thinking to deliver experiences that are both functional and visually engaging.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Stats + floating cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                  className="glass-card rounded-2xl p-5 text-center group hover:border-primary/40 transition-colors duration-300"
                >
                  <div className="text-3xl font-bold text-primary group-hover:glow-text transition-all">{stat.value}</div>
                  <div className="mt-1 text-xs text-muted-foreground font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="glass-card rounded-2xl p-6 hover:border-primary/30 transition-colors duration-300"
            >
              <h3 className="font-semibold text-foreground mb-3">What sets me apart</h3>
              <p className="text-muted-foreground leading-relaxed">
                A rare hybrid of engineering rigor and creative intuition — I've worked on factory floors reading garment patterns, consulted hundreds of customers on color theory, and built full-stack web solutions. This cross-domain experience isn't a gap in focus. It's the edge.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.75 }}
              className="glass-card rounded-2xl p-6 hover:border-primary/30 transition-colors duration-300"
            >
              <h3 className="font-semibold text-foreground mb-3">Informatics Engineering Graduate</h3>
              <p className="text-muted-foreground leading-relaxed">
                Certified in Python (PCAP), Network Security (Cisco), and Program Analysis (BNSP) — a technical foundation built for the full lifecycle of digital products.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
