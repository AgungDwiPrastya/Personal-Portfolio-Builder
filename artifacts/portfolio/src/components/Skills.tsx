import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Code2, Palette, Brain } from "lucide-react";

const categories = [
  {
    icon: Code2,
    label: "Development",
    color: "from-blue-500/20 to-cyan-500/10",
    borderColor: "hover:border-blue-400/40",
    glowColor: "shadow-blue-500/10",
    skills: [
      { name: "HTML", level: 92 },
      { name: "CSS", level: 88 },
      { name: "JavaScript", level: 80 },
      { name: "Python", level: 75, badge: "PCAP Certified" },
      { name: "Cisco Networking", level: 70 },
    ],
  },
  {
    icon: Palette,
    label: "Creative Design",
    color: "from-violet-500/20 to-pink-500/10",
    borderColor: "hover:border-violet-400/40",
    glowColor: "shadow-violet-500/10",
    skills: [
      { name: "CorelDRAW", level: 90 },
      { name: "Layout Design", level: 95 },
      { name: "Master Pattern Design", level: 92 },
      { name: "Color Consulting", level: 94 },
    ],
  },
  {
    icon: Brain,
    label: "Professional Skills",
    color: "from-emerald-500/20 to-teal-500/10",
    borderColor: "hover:border-emerald-400/40",
    glowColor: "shadow-emerald-500/10",
    skills: [
      { name: "Analytical Thinking", level: 95 },
      { name: "Time Management", level: 88 },
      { name: "Team Collaboration", level: 90 },
      { name: "Communication", level: 87 },
      { name: "Problem Solving", level: 93 },
    ],
  },
];

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-cyan-500/8 rounded-full blur-[140px] -translate-y-1/2" />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="text-xs font-mono text-primary uppercase tracking-[0.3em]">Capabilities</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight">Skills & Expertise</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((cat, ci) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.label}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1 * ci }}
                className={`glass-card rounded-3xl p-8 bg-gradient-to-b ${cat.color} border border-card-border/50 ${cat.borderColor} hover:shadow-2xl ${cat.glowColor} transition-all duration-500 group`}
              >
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
                    <Icon size={22} className="text-primary" />
                  </div>
                  <h3 className="font-bold text-lg">{cat.label}</h3>
                </div>

                <div className="space-y-5">
                  {cat.skills.map((skill, si) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-foreground/90 flex items-center gap-2">
                          {skill.name}
                          {"badge" in skill && skill.badge && (
                            <span className="text-[10px] font-mono bg-primary/20 text-primary px-2 py-0.5 rounded-full border border-primary/30">
                              {skill.badge}
                            </span>
                          )}
                        </span>
                        <span className="text-xs font-mono text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-muted/50 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                          transition={{ duration: 1, delay: 0.3 + ci * 0.1 + si * 0.05, ease: "easeOut" }}
                          className="h-full rounded-full bg-gradient-to-r from-primary to-cyan-300"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
