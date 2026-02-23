import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 border-t border-border/10" data-testid="footer">
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
            <button
              onClick={scrollToTop}
              className="text-foreground group flex items-center gap-0.5"
              data-testid="link-footer-logo"
            >
              <span className="text-sm font-bold tracking-tight">عبد الرحمن</span>
              <span className="text-primary text-lg leading-none">.</span>
            </button>

            <p className="text-[11px] text-muted-foreground/30 tracking-wide font-mono">
              {new Date().getFullYear()} &copy; جميع الحقوق محفوظة
            </p>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1">
              {[
                { icon: Github, href: "https://github.com", testId: "link-footer-github" },
                { icon: Linkedin, href: "https://linkedin.com", testId: "link-footer-linkedin" },
                { icon: Mail, href: "mailto:abdurhmanweb@gmail.com", testId: "link-footer-email" },
              ].map((social) => (
                <a
                  key={social.testId}
                  href={social.href}
                  target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={social.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  className="text-muted-foreground/30 p-2.5 rounded-md hover-elevate"
                  data-testid={social.testId}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>

            <div className="w-px h-4 bg-border/15" />

            <button
              onClick={scrollToTop}
              className="text-muted-foreground/30 p-2 rounded-md hover-elevate"
              data-testid="button-back-to-top"
              aria-label="العودة للأعلى"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
