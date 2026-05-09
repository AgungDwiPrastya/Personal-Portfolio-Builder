import { motion, useScroll, useTransform } from "framer-motion";
import { Github, Linkedin, MessageCircle } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import profileImg from "@assets/Porto_1778308813706.jpg";

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 800], [0, 120]);
  const y2 = useTransform(scrollY, [0, 800], [0, -60]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  const nameParts = ["Agung", "Dwi", "Prastyo"];

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background ambient orbs */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-primary/15 rounded-full blur-[160px] mix-blend-screen" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[140px] mix-blend-screen" />
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary/8 rounded-full blur-[100px]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 items-center">

          {/* ── LEFT: Text Content ── */}
          <motion.div
            style={{ y: y1 }}
            className="flex flex-col gap-5"
          >
            {/* Identity pill */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/8 w-fit backdrop-blur-sm"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-[11px] font-mono text-primary font-medium tracking-[0.2em] uppercase">
                Informatics Engineering Graduate
              </span>
            </motion.div>

            {/* ── HERO NAME — main visual identity ── */}
            <div className="flex flex-col gap-0 leading-none">
              {nameParts.map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, x: -60, filter: "blur(12px)" }}
                  animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.9, delay: 0.2 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="block text-[clamp(3.5rem,9vw,7rem)] font-black tracking-tight leading-[0.9] select-none"
                  style={{
                    background: i === 2
                      ? "linear-gradient(135deg, hsl(199 89% 70%), hsl(190 100% 50%), hsl(199 89% 48%))"
                      : i === 1
                      ? "linear-gradient(135deg, #ffffff, hsl(199 89% 85%))"
                      : "#ffffff",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    textShadow: i === 2 ? "0 0 80px hsl(199 89% 48% / 0.5)" : undefined,
                    filter: i === 2 ? "drop-shadow(0 0 30px hsl(199 89% 48% / 0.4))" : undefined,
                  }}
                >
                  {word}
                </motion.span>
              ))}
            </div>

            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="flex flex-col gap-1"
            >
              <h2 className="text-base md:text-lg font-mono text-primary tracking-wide">
                Bridging Code and Creativity
              </h2>
              <p className="text-sm md:text-base font-mono text-muted-foreground">
                Web Developer&nbsp;•&nbsp;Program Analyst&nbsp;•&nbsp;Graphic Designer
              </p>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.85 }}
              className="text-base text-muted-foreground/80 leading-relaxed max-w-lg"
            >
              Informatics Engineering graduate combining analytical thinking, system logic, and visual creativity to build meaningful digital experiences.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href="#skills"
                data-testid="button-view-projects"
                className="px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-[0_0_24px_hsl(var(--primary)/0.35)] hover:shadow-[0_0_40px_hsl(var(--primary)/0.55)]"
              >
                View Projects
              </a>
              <a
                href="#contact"
                data-testid="button-contact"
                className="px-7 py-3.5 rounded-full border border-border bg-card/30 backdrop-blur-sm text-foreground font-semibold text-sm hover:bg-card hover:border-primary/50 transition-all hover:scale-105 active:scale-95"
              >
                Contact Me
              </a>
            </motion.div>

            {/* Social icons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.15 }}
              className="flex items-center gap-4 pt-4"
            >
              <a
                href="https://github.com/AgungDwiPrastya"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-github"
                className="p-2.5 rounded-full border border-border/50 text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/10 transition-all duration-200 hover:shadow-[0_0_16px_hsl(var(--primary)/0.3)]"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/agung-dwi-prastya-427478270"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-linkedin"
                className="p-2.5 rounded-full border border-border/50 text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/10 transition-all duration-200 hover:shadow-[0_0_16px_hsl(var(--primary)/0.3)]"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://wa.link/urtz3v"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-whatsapp"
                className="p-2.5 rounded-full border border-border/50 text-muted-foreground hover:text-emerald-400 hover:border-emerald-400/40 hover:bg-emerald-400/10 transition-all duration-200 hover:shadow-[0_0_16px_rgba(52,211,153,0.3)]"
              >
                <SiWhatsapp size={20} />
              </a>
            </motion.div>
          </motion.div>

          {/* ── RIGHT: Profile Photo ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, filter: "blur(16px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{ y: y2 }}
            className="relative hidden lg:flex items-center justify-center"
          >
            {/* Outer ambient glow */}
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-[80px] scale-75" />
            <div className="absolute inset-4 bg-cyan-400/10 rounded-full blur-[60px] scale-90 animate-pulse" style={{ animationDuration: "4s" }} />

            {/* Orbiting ring decorations */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute w-[520px] h-[520px] rounded-full border border-primary/10"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute w-[460px] h-[460px] rounded-full border border-cyan-400/8"
            />

            {/* Floating dots */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2 + i * 0.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
                className="absolute w-1.5 h-1.5 rounded-full bg-primary/60"
                style={{
                  top: `${20 + (i * 55) % 70}%`,
                  left: i % 2 === 0 ? `${5 + (i * 3) % 10}%` : `${85 + (i * 2) % 10}%`,
                  boxShadow: "0 0 8px hsl(var(--primary) / 0.8)",
                }}
              />
            ))}

            {/* Main photo container — floating animation */}
            <motion.div
              animate={{ y: [0, -16, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.03, transition: { duration: 0.4 } }}
              className="relative w-[380px] h-[380px] cursor-default"
            >
              {/* Glow border layer */}
              <div className="absolute -inset-[3px] rounded-full bg-gradient-to-br from-primary via-cyan-400 to-primary/40 opacity-70 blur-[2px]" />
              <div className="absolute -inset-[3px] rounded-full bg-gradient-to-br from-primary via-cyan-400 to-primary/40" />

              {/* Glass frame */}
              <div className="absolute inset-0 rounded-full bg-card/20 backdrop-blur-sm" />

              {/* Photo */}
              <div className="absolute inset-[3px] rounded-full overflow-hidden">
                <img
                  src={profileImg}
                  alt="Agung Dwi Prastyo"
                  className="w-full h-full object-cover object-top"
                />
                {/* Overlay gradient for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent" />
              </div>

              {/* Inner glow ring */}
              <div className="absolute inset-[3px] rounded-full shadow-[inset_0_0_40px_hsl(var(--primary)/0.15)]" />
            </motion.div>

            {/* Name badge floating below photo */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 glass-card rounded-full px-5 py-2 border border-primary/30 flex items-center gap-2 whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-mono text-primary font-medium tracking-wide">Available for hire</span>
            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-[0.3em]">Scroll</span>
        <motion.div
          animate={{ scaleY: [0, 1, 0], y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-12 bg-gradient-to-b from-primary to-transparent"
        />
      </motion.div>
    </section>
  );
}
