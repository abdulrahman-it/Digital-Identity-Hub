import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const CODE_PHRASES = [
  "const developer = 'Abdulrahman Al-Asbahi';",
  "const role = 'Front-End Developer';",
  "const passion = 'Crafting Digital Experiences';",
];

const TYPING_SPEED = 40;
const DELETING_SPEED = 20;
const PAUSE_AFTER_TYPING = 1500;
const PAUSE_AFTER_DELETING = 300;

function useTypingAnimation(phrases: string[]) {
  const [displayText, setDisplayText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];
    let delay: number;

    if (!isDeleting) {
      delay = displayText.length < currentPhrase.length ? TYPING_SPEED : PAUSE_AFTER_TYPING;
    } else {
      delay = displayText.length > 0 ? DELETING_SPEED : PAUSE_AFTER_DELETING;
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentPhrase.length) {
          setDisplayText(currentPhrase.slice(0, displayText.length + 1));
        } else {
          setIsDeleting(true);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(currentPhrase.slice(0, displayText.length - 1));
        } else {
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % phrases.length);
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [displayText, phraseIndex, isDeleting, phrases]);

  return displayText;
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

export default function HeroSection() {
  const typedText = useTypingAnimation(CODE_PHRASES);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 dot-grid" />

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-primary/[0.03] rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-chart-2/[0.02] rounded-full blur-[130px]" />
      </div>

      <div className="absolute top-[15%] right-[10%] w-px h-24 bg-gradient-to-b from-transparent via-border/30 to-transparent hidden lg:block" />
      <div className="absolute bottom-[20%] left-[8%] w-16 h-px bg-gradient-to-r from-transparent via-border/30 to-transparent hidden lg:block" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 sm:px-8 text-center">
        <motion.div
          custom={0.1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border/30 bg-card/20 backdrop-blur-sm">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500/80" />
            <span className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground font-mono" data-testid="badge-status">
              Front-End Developer & UI Designer
            </span>
          </div>
        </motion.div>

        <motion.h1
          custom={0.3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-[1.05] tracking-tight"
          data-testid="text-hero-title"
        >
          <span className="text-foreground">مرحباً، أنا</span>
          <br />
          <span className="text-primary">عبد الرحمن الأصبحي</span>
        </motion.h1>

        <motion.div
          custom={0.5}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-10"
        >
          <div
            className="terminal-window inline-flex flex-col rounded-lg overflow-hidden max-w-md mx-auto"
            data-testid="text-code-snippet"
          >
            <div className="flex items-center gap-1.5 px-4 py-2 border-b border-white/[0.04]">
              <div className="terminal-dot bg-red-500/50" />
              <div className="terminal-dot bg-yellow-500/50" />
              <div className="terminal-dot bg-green-500/50" />
              <span className="text-[10px] font-mono text-muted-foreground/30 mr-3">terminal</span>
            </div>
            <div className="flex items-center gap-3 px-5 py-3.5" dir="ltr">
              <span className="text-[#00ff88]/40 select-none font-mono text-sm" aria-hidden="true">
                &gt;
              </span>
              <span
                className="font-mono text-sm tracking-wide min-h-[1.5rem]"
                style={{ color: "#00ff88" }}
              >
                {typedText}
              </span>
              <span
                className="inline-block w-[2px] h-5 animate-cursor-blink"
                style={{ backgroundColor: "#00ff88" }}
                aria-hidden="true"
              />
            </div>
          </div>
        </motion.div>

        <motion.p
          custom={0.65}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-base sm:text-lg text-muted-foreground max-w-md mx-auto mb-12 leading-relaxed"
          data-testid="text-hero-subtitle"
        >
          مصمم ومطور واجهات واعد، أبحث عن تحويل
          <br className="hidden sm:block" />
          التحديات البرمجية إلى حلول بصرية مذهلة.
        </motion.p>

        <motion.div
          custom={0.8}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <Button
            size="lg"
            onClick={() => scrollToSection("projects")}
            data-testid="button-view-projects"
            className="min-w-[160px]"
          >
            استعراض أعمالي
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollToSection("contact")}
            data-testid="button-contact-hero"
            className="min-w-[160px]"
          >
            تواصل معي
          </Button>
        </motion.div>

        <motion.div
          custom={1.0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex items-center justify-center gap-1"
        >
          {[
            { icon: Github, href: "https://github.com", label: "github", testId: "link-github" },
            { icon: Linkedin, href: "https://linkedin.com", label: "linkedin", testId: "link-linkedin" },
            { icon: Mail, href: "mailto:abdurhmanweb@gmail.com", label: "email", testId: "link-email" },
          ].map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={social.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
              className="text-muted-foreground/40 p-3 rounded-md hover-elevate"
              data-testid={social.testId}
            >
              <social.icon className="w-[18px] h-[18px]" />
            </a>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-muted-foreground/30" />
        </motion.div>
      </motion.div>
    </section>
  );
}
