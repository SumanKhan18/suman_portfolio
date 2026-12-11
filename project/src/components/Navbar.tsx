import { useEffect, useState } from 'react';
import { Menu, X, Download } from 'lucide-react';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass border-b border-white/5 py-3' : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <a
          href="#home"
          className="font-display text-xl font-bold text-white flex items-center gap-2"
        >
          <span className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-400 to-teal-500 grid place-items-center text-ink-950 font-extrabold">
            S
          </span>
          Suman<span className="text-brand-400">.dev</span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-slate-300 hover:text-brand-400 transition-colors font-medium"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-semibold bg-brand-500 text-ink-950 px-5 py-2.5 rounded-full hover:bg-brand-400 transition-all hover:shadow-lg hover:shadow-brand-500/25"
          >
            <Download size={16} />
            Hire Me
          </a>
        </div>

        <button
          className="md:hidden text-white p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden glass border-t border-white/5">
          <ul className="px-6 py-4 space-y-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-2.5 text-slate-200 hover:text-brand-400 transition-colors font-medium"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-2 mt-2 text-sm font-semibold bg-brand-500 text-ink-950 px-5 py-2.5 rounded-full"
              >
                <Download size={16} />
                Hire Me
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
