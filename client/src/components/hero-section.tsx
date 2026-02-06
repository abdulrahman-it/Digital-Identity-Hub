import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";

const CODE_PHRASES = [
  "const developer = 'Abdulrahman Al-Asbahi';",
  "const role = 'Full-Stack Developer';",
  "const passion = 'Building Digital Solutions';",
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

export default function HeroSection() {
  const typedText = useTypingAnimation(CODE_PHRASES);

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/8 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-chart-2/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-[100px]" />
      </div>

      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(120, 160, 255, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(120, 160, 255, 0.15) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border text-primary text-sm font-medium" data-testid="badge-status">
            <Terminal className="w-4 h-4" />
            <span>Full-Stack Developer</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
          data-testid="text-hero-title"
        >
          <span className="text-foreground">مرحباً، أنا </span>
          <span className="text-primary">عبد الرحمن</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mb-6"
        >
          <div
            className="inline-flex items-center gap-2 px-5 py-3 rounded-md glass border border-[#00ff88]/15"
            dir="ltr"
            data-testid="text-code-snippet"
          >
            <span className="text-[#00ff88]/60 select-none" aria-hidden="true">
              &gt;
            </span>
            <span
              className="font-mono text-sm sm:text-base tracking-wide min-h-[1.5rem]"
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
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-4 leading-relaxed"
          data-testid="text-hero-subtitle"
        >
          مبرمج ومطور مواقع ويب متخصص في تحويل الأفكار إلى حلول رقمية عصرية وعملية
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <Button
            onClick={scrollToProjects}
            className="animate-soft-pulse"
            data-testid="button-view-projects"
          >
            استعراض أعمالي
          </Button>
          <Button variant="outline" onClick={scrollToContact} data-testid="button-contact-hero">
            تواصل معي
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="flex items-center justify-center gap-4"
        >
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-md text-muted-foreground transition-colors duration-200 hover-elevate"
            data-testid="link-github"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-md text-muted-foreground transition-colors duration-200 hover-elevate"
            data-testid="link-linkedin"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="mailto:contact@abdulrahman.dev"
            className="p-2 rounded-md text-muted-foreground transition-colors duration-200 hover-elevate"
            data-testid="link-email"
          >
            <Mail className="w-5 h-5" />
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.3 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-5 h-5 text-muted-foreground" />
        </motion.div>
      </motion.div>
    </section>
  );
}
