import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    company: "PT Nipsea Paint",
    period: "2021 – 2026",
    description:
      "Started from machine internship responsibilities and evolved into a trusted color consultant helping hundreds of customers discover personalized and aesthetic home color solutions.",
    tags: ["Color Consulting", "Customer Experience", "Product Knowledge"],
  },
  {
    company: "PT Regarsport",
    period: "2020 – 2022",
    description:
      "Handled precision-based layout and production pattern design with strong attention to detail for large-scale garment manufacturing workflows.",
    tags: ["Pattern Design", "Layout Systems", "Quality Control"],
  },
];

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-primary/8 rounded-full blur-[100px]" />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="text-xs font-mono text-primary uppercase tracking-[0.3em]">Work History</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight">Experience</h2>
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          {/* Timeline center line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-px bg-gradient-to-b from-primary/60 via-primary/20 to-transparent" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.75, delay: i * 0.2 }}
                className={`md:grid md:grid-cols-2 md:gap-12 items-start ${i % 2 === 1 ? "" : ""}`}
              >
                {i % 2 === 0 ? (
                  <>
                    {/* Left card */}
                    <div className="glass-card rounded-2xl p-7 group hover:border-primary/40 hover:shadow-[0_0_40px_hsl(var(--primary)/0.08)] transition-all duration-500">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
                          <Briefcase size={16} className="text-primary" />
                        </div>
                        <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{exp.company}</h3>
                      </div>
                      <div className="flex items-center gap-2 mb-4">
                        <Calendar size={13} className="text-muted-foreground" />
                        <span className="text-sm font-mono text-muted-foreground">{exp.period}</span>
                      </div>
                      <p className="text-muted-foreground leading-relaxed text-sm mb-5">{exp.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {exp.tags.map((tag) => (
                          <span key={tag} className="text-[11px] font-mono bg-primary/10 text-primary px-3 py-1 rounded-full border border-primary/20">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    {/* Right empty spacer with dot */}
                    <div className="hidden md:flex justify-start items-start pt-10 relative">
                      <div className="absolute -left-6 top-10 w-4 h-4 rounded-full bg-primary border-4 border-background shadow-[0_0_16px_hsl(var(--primary))]" />
                    </div>
                  </>
                ) : (
                  <>
                    {/* Left empty spacer with dot */}
                    <div className="hidden md:flex justify-end items-start pt-10 relative">
                      <div className="absolute -right-6 top-10 w-4 h-4 rounded-full bg-primary border-4 border-background shadow-[0_0_16px_hsl(var(--primary))]" />
                    </div>
                    {/* Right card */}
                    <div className="glass-card rounded-2xl p-7 group hover:border-primary/40 hover:shadow-[0_0_40px_hsl(var(--primary)/0.08)] transition-all duration-500">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
                          <Briefcase size={16} className="text-primary" />
                        </div>
                        <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{exp.company}</h3>
                      </div>
                      <div className="flex items-center gap-2 mb-4">
                        <Calendar size={13} className="text-muted-foreground" />
                        <span className="text-sm font-mono text-muted-foreground">{exp.period}</span>
                      </div>
                      <p className="text-muted-foreground leading-relaxed text-sm mb-5">{exp.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {exp.tags.map((tag) => (
                          <span key={tag} className="text-[11px] font-mono bg-primary/10 text-primary px-3 py-1 rounded-full border border-primary/20">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
