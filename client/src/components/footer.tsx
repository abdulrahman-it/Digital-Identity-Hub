import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 border-t border-border/20" data-testid="footer">
      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-xs text-muted-foreground/50 tracking-wide">
            {new Date().getFullYear()} &mdash; عبد الرحمن الأصبحي
          </p>

          <div className="flex items-center gap-5">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground/40 transition-colors duration-300 hover-elevate p-1.5 rounded-md"
              data-testid="link-footer-github"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground/40 transition-colors duration-300 hover-elevate p-1.5 rounded-md"
              data-testid="link-footer-linkedin"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="mailto:abdurhmanweb@gmail.com"
              className="text-muted-foreground/40 transition-colors duration-300 hover-elevate p-1.5 rounded-md"
              data-testid="link-footer-email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
