import { useEffect, useState } from 'react';
import { ArrowDown, Github, Mail, MapPin, Sparkles } from 'lucide-react';
import { socials } from '../data/portfolio';

const roles = [
  'Full-Stack Developer',
  'Blockchain Enthusiast',
  'AI Explorer',
  'Freelance Problem Solver',
];

export default function Hero() {
  const [text, setText] = useState('');
  const [roleIdx, setRoleIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];
    const speed = deleting ? 40 : 80;

    const t = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) setTimeout(() => setDeleting(true), 1600);
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === '') {
          setDeleting(false);
          setRoleIdx((i) => (i + 1) % roles.length);
        }
      }
    }, speed);
    return () => clearTimeout(t);
  }, [text, deleting, roleIdx]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background blobs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-500/15 rounded-full blur-3xl animate-blob" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-blob [animation-delay:4s]" />
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-blob [animation-delay:8s]" />
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="animate-fade-up inline-flex items-center gap-2 glass card-border rounded-full px-4 py-2 mb-8">
          <Sparkles size={14} className="text-brand-400" />
          <span className="text-xs font-medium text-slate-300 tracking-wide">
            Available for freelance work
          </span>
          <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
        </div>

        <h1
          className="animate-fade-up font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] [animation-delay:0.1s]"
          style={{ animationDelay: '0.1s', animationFillMode: 'both' }}
        >
          Hi, I'm Suman Khan —<br />
          <span className="text-gradient">I build digital products</span>
          <br />
          that work beautifully.
        </h1>

        <div
          className="animate-fade-up mt-6 h-8 flex items-center justify-center [animation-delay:0.2s]"
          style={{ animationDelay: '0.2s', animationFillMode: 'both' }}
        >
          <p className="font-mono text-base sm:text-xl text-slate-400">
            &gt; <span className="text-brand-400">{text}</span>
            <span className="animate-pulse text-brand-400">▌</span>
          </p>
        </div>

        <p
          className="animate-fade-up mt-6 max-w-2xl mx-auto text-slate-400 leading-relaxed [animation-delay:0.3s]"
          style={{ animationDelay: '0.3s', animationFillMode: 'both' }}
        >
          CSE student turned freelance developer. I help clients ship fast,
          reliable and elegant web applications — from agri-tech platforms to
          blockchain solutions.
        </p>

        <div
          className="animate-fade-up mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 [animation-delay:0.4s]"
          style={{ animationDelay: '0.4s', animationFillMode: 'both' }}
        >
          <a
            href="#projects"
            className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-brand-500 text-ink-950 font-semibold px-8 py-3.5 rounded-full hover:bg-brand-400 transition-all hover:shadow-xl hover:shadow-brand-500/25 hover:-translate-y-0.5"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto inline-flex justify-center items-center gap-2 glass card-border text-white font-semibold px-8 py-3.5 rounded-full hover:bg-ink-800 transition-all hover:-translate-y-0.5"
          >
            Let's Talk
          </a>
        </div>

        <div
          className="animate-fade-up mt-12 flex items-center justify-center gap-5 [animation-delay:0.5s]"
          style={{ animationDelay: '0.5s', animationFillMode: 'both' }}
        >
          <a
            href={socials.github}
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-full glass card-border text-slate-300 hover:text-brand-400 hover:-translate-y-1 transition-all"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
          <a
            href={socials.email}
            className="p-3 rounded-full glass card-border text-slate-300 hover:text-brand-400 hover:-translate-y-1 transition-all"
            aria-label="Email"
          >
            <Mail size={20} />
          </a>
          <span className="hidden sm:flex items-center gap-1.5 text-sm text-slate-500">
            <MapPin size={15} className="text-brand-400" /> Joypur, Bankura,
            West Bengal · Remote worldwide
          </span>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 hover:text-brand-400 transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ArrowDown size={22} />
      </a>
    </section>
  );
}
