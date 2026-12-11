import { ArrowUp, Github, Mail, Heart, MessageCircle } from 'lucide-react';
import { socials } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <a
          href="#home"
          className="font-display text-lg font-bold text-white flex items-center gap-2"
        >
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-teal-500 grid place-items-center text-ink-950 font-extrabold text-sm">
            S
          </span>
          Suman<span className="text-brand-400">.dev</span>
        </a>

        <p className="flex items-center gap-1.5 text-sm text-slate-500">
          © {new Date().getFullYear()} Suman Khan · Crafted with
          <Heart size={14} className="text-brand-400 fill-brand-400" />
          and clean code
        </p>

        <div className="flex items-center gap-3">
          <a
            href={socials.github}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-full glass card-border text-slate-400 hover:text-brand-400 transition-colors"
            aria-label="GitHub"
          >
            <Github size={17} />
          </a>
          <a
            href={socials.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-full glass card-border text-slate-400 hover:text-brand-400 transition-colors"
            aria-label="WhatsApp"
          >
            <MessageCircle size={17} />
          </a>
          <a
            href={socials.email}
            className="p-2.5 rounded-full glass card-border text-slate-400 hover:text-brand-400 transition-colors"
            aria-label="Email"
          >
            <Mail size={17} />
          </a>
          <a
            href="#home"
            className="p-2.5 rounded-full glass card-border text-slate-400 hover:text-brand-400 transition-colors"
            aria-label="Back to top"
          >
            <ArrowUp size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}
