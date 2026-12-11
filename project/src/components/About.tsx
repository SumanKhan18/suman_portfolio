import { Code2, GraduationCap, Target, Zap } from 'lucide-react';
import { Reveal, SectionHeading } from './Reveal';
import { skills, stats } from '../data/portfolio';

const highlights = [
  {
    icon: GraduationCap,
    title: 'CS Engineering Student',
    text: 'Building a deep foundation in computer science while shipping real products.',
  },
  {
    icon: Code2,
    title: 'Self-Driven Builder',
    text: 'I learn by doing — every project in my portfolio was designed, built and deployed by me.',
  },
  {
    icon: Target,
    title: 'Client-First Mindset',
    text: 'Clear communication, honest timelines and code you can maintain long after delivery.',
  },
  {
    icon: Zap,
    title: 'Fast Learner',
    text: 'From Move smart contracts to React frontends, I pick up new stacks quickly.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          kicker="About Me"
          title="Turning ideas into working software"
          subtitle="I'm a Computer Science & Engineering student with strong interests in Blockchain, AI, IoT and modern web development."
        />

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {highlights.map((h, i) => (
            <Reveal key={h.title} delay={i * 100}>
              <div className="glass card-border rounded-2xl p-6 h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-500/5">
                <div className="w-11 h-11 rounded-xl bg-brand-500/10 border border-brand-500/20 grid place-items-center mb-4">
                  <h.icon size={20} className="text-brand-400" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white mb-2">
                  {h.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">{h.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 100}>
              <div className="text-center glass card-border rounded-2xl py-8 px-4">
                <div className="font-display text-3xl sm:text-4xl font-bold text-gradient">
                  {s.value}
                </div>
                <div className="mt-2 text-xs sm:text-sm text-slate-400 font-medium">
                  {s.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Skills */}
        <Reveal>
          <h3 className="font-display text-2xl font-bold text-white mb-8 text-center">
            Technologies I work with
          </h3>
        </Reveal>
        <div className="grid sm:grid-cols-2 gap-x-10 gap-y-5 max-w-3xl mx-auto">
          {skills.map((skill, i) => (
            <Reveal key={skill.name} delay={i * 60}>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-200 font-medium">{skill.name}</span>
                  <span className="font-mono text-brand-400 text-xs">
                    {skill.level}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-ink-700 overflow-hidden">
                  <SkillBar level={skill.level} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillBar({ level }: { level: number }) {
  return (
    <div
      className="h-full rounded-full bg-gradient-to-r from-brand-500 to-teal-400 transition-all duration-1000 ease-out"
      style={{ width: `${level}%` }}
    />
  );
}
