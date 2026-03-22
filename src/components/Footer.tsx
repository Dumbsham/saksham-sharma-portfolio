import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-8 border-t border-border bg-surface/30 backdrop-blur-md relative z-10">
      <div className="container mx-auto px-6 max-w-6xl flex flex-col items-center justify-center gap-4">
        <p className="text-textSecondary text-sm">
          Built by Saksham Sharma • 2025
        </p>
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/Dumbsham"
            target="_blank"
            rel="noopener noreferrer"
            className="text-textSecondary hover:text-primary transition-colors hover:scale-110"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://linkedin.com/in/saksham14sharma"
            target="_blank"
            rel="noopener noreferrer"
            className="text-textSecondary hover:text-primary transition-colors hover:scale-110"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="mailto:sakshamnoida37@gmail.com"
            className="text-textSecondary hover:text-primary transition-colors hover:scale-110"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
