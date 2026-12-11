import { ArrowUpRight, Blocks, BrainCircuit, Globe, Smartphone } from 'lucide-react';
import { Reveal, SectionHeading } from './Reveal';
import { services } from '../data/portfolio';

const iconMap: Record<string, typeof Globe> = {
  Globe,
  Blocks,
  BrainCircuit,
  Smartphone,
};

export default function Services() {
  return (
    <section id="services" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          kicker="Services"
          title="What I can do for you"
          subtitle="From concept to deployment — I take full ownership of your project so you can focus on your business."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => {
            const Icon = iconMap[s.icon] ?? Globe;
            return (
              <Reveal key={s.title} delay={i * 100}>
                <div className="group glass card-border rounded-2xl p-6 h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-500/10">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-500/20 to-teal-500/10 border border-brand-500/20 grid place-items-center mb-5 group-hover:scale-110 transition-transform">
                    <Icon size={22} className="text-brand-400" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-white mb-2">
                    {s.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {s.description}
                  </p>
                  <a
                    href="#contact"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-400 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    Start a project <ArrowUpRight size={15} />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
