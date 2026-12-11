import { ExternalLink, Github, Star } from 'lucide-react';
import { Reveal, SectionHeading } from './Reveal';
import { projects, socials } from '../data/portfolio';

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          kicker="Portfolio"
          title="Featured projects"
          subtitle="Real, live products — each one designed, built and deployed end-to-end. Click any card to try it yourself."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 120}>
              <a
                href={p.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="group block glass card-border rounded-2xl overflow-hidden h-full transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-brand-500/10"
              >
                {/* Visual header */}
                <div
                  className={`relative h-44 bg-gradient-to-br ${p.gradient} overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-ink-950/40" />
                  <div className="absolute inset-0 flex items-center justify-center text-6xl transition-transform duration-500 group-hover:scale-125 group-hover:rotate-6">
                    {p.emoji}
                  </div>
                  {p.featured && (
                    <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-ink-950/70 backdrop-blur text-amber-300 text-xs font-semibold px-3 py-1.5 rounded-full">
                      <Star size={12} className="fill-amber-300" /> Featured ·
                      Live
                    </span>
                  )}
                  <span className="absolute top-4 right-4 w-9 h-9 rounded-full bg-ink-950/70 backdrop-blur grid place-items-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <ExternalLink size={16} />
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-white mb-2 flex items-center gap-2">
                    {p.title}
                    <ExternalLink
                      size={16}
                      className="text-slate-500 group-hover:text-brand-400 transition-colors"
                    />
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-4">
                    {p.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="text-xs font-mono font-medium text-brand-300 bg-brand-500/10 border border-brand-500/20 px-2.5 py-1 rounded-full"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="text-center mt-12">
          <a
            href={socials.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 glass card-border text-white font-semibold px-8 py-3.5 rounded-full hover:bg-ink-800 transition-all hover:-translate-y-0.5"
          >
            <Github size={18} />
            More on GitHub
          </a>
        </Reveal>
      </div>
    </section>
  );
}
