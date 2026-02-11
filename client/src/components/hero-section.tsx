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
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.25, 0.1, 0.25, 1] },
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
      className="relative min-h-screen flex items-center justify-center"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-primary/[0.03] rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 left-1/4 w-[400px] h-[400px] bg-chart-2/[0.03] rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 sm:px-8 text-center">
        <motion.p
          custom={0.2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-8 font-mono"
          data-testid="badge-status"
        >
          Front-End Developer & UI Designer
        </motion.p>

        <motion.h1
          custom={0.4}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-4xl sm:text-5xl md:text-6xl font-bold mb-8 leading-[1.1] tracking-tight"
          data-testid="text-hero-title"
        >
          <span className="text-foreground">مرحباً، أنا</span>
          <br />
          <span className="text-primary">عبد الرحمن الأصبحي</span>
        </motion.h1>

        <motion.div
          custom={0.55}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-8"
        >
          <div
            className="inline-flex items-center gap-3 px-5 py-3 rounded-md border border-border/40 bg-card/30 backdrop-blur-sm"
            dir="ltr"
            data-testid="text-code-snippet"
          >
            <span className="text-[#00ff88]/50 select-none font-mono text-sm" aria-hidden="true">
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
        </motion.div>

        <motion.p
          custom={0.7}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-base sm:text-lg text-muted-foreground max-w-lg mx-auto mb-10 leading-relaxed"
          data-testid="text-hero-subtitle"
        >
          أصمم وأطور واجهات ويب عصرية بدقة هندسية،
          <br className="hidden sm:block" />
          حيث يلتقي الكود النظيف بالتجربة البصرية المتقنة.
        </motion.p>

        <motion.div
          custom={0.9}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Button
            onClick={() => scrollToSection("projects")}
            data-testid="button-view-projects"
          >
            استعراض أعمالي
          </Button>
          <Button variant="outline" onClick={() => scrollToSection("contact")} data-testid="button-contact-hero">
            تواصل معي
          </Button>
        </motion.div>

        <motion.div
          custom={1.1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex items-center justify-center gap-6"
        >
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground/60 transition-colors duration-300 hover-elevate p-2 rounded-md"
            data-testid="link-github"
          >
            <Github className="w-[18px] h-[18px]" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground/60 transition-colors duration-300 hover-elevate p-2 rounded-md"
            data-testid="link-linkedin"
          >
            <Linkedin className="w-[18px] h-[18px]" />
          </a>
          <a
            href="mailto:abdurhmanweb@gmail.com"
            className="text-muted-foreground/60 transition-colors duration-300 hover-elevate p-2 rounded-md"
            data-testid="link-email"
          >
            <Mail className="w-[18px] h-[18px]" />
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-muted-foreground/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
