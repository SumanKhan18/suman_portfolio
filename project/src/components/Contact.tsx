import { useState, type FormEvent } from 'react';
import {
  Clock,
  Mail,
  MessageCircle,
  Send,
  Github,
  MapPin,
  MailCheck,
} from 'lucide-react';
import { Reveal, SectionHeading } from './Reveal';
import { socials } from '../data/portfolio';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const buildMessage = () =>
    `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project inquiry from ${form.name}`);
    const body = encodeURIComponent(buildMessage());
    window.location.href = `${socials.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const handleWhatsApp = () => {
    if (!form.name || !form.message) return;
    const text = encodeURIComponent(buildMessage());
    window.open(`${socials.whatsapp}?text=${text}`, '_blank');
    setSent(true);
  };

  const inputCls =
    'w-full bg-ink-800/70 card-border rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none focus:border-brand-500/50 focus:ring-2 focus:ring-brand-500/20 transition-all';

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading
          kicker="Contact"
          title="Have a project in mind?"
          subtitle="Tell me about your idea — I usually reply within 24 hours. Let's build something great together."
        />

        <div className="grid md:grid-cols-5 gap-8">
          {/* Info side */}
          <Reveal className="md:col-span-2">
            <div className="space-y-4">
              {[
                {
                  icon: Mail,
                  title: 'Email me',
                  text: socials.emailPlain,
                  href: socials.email,
                },
                {
                  icon: MessageCircle,
                  title: 'WhatsApp',
                  text: socials.whatsappPlain,
                  href: socials.whatsapp,
                },
                {
                  icon: MapPin,
                  title: 'Location',
                  text: socials.location,
                },
                {
                  icon: Clock,
                  title: 'Response time',
                  text: 'Within 24 hours',
                },
                {
                  icon: Github,
                  title: 'GitHub',
                  text: 'github.com/SumanKhan18',
                  href: socials.github,
                },
              ].map((c) => (
                <div
                  key={c.title}
                  className="flex items-start gap-4 glass card-border rounded-xl p-4 transition-colors hover:bg-ink-800"
                >
                  <div className="w-10 h-10 shrink-0 rounded-lg bg-brand-500/10 border border-brand-500/20 grid place-items-center">
                    <c.icon size={18} className="text-brand-400" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">
                      {c.title}
                    </div>
                    {c.href ? (
                      <a
                        href={c.href}
                        target={c.href.startsWith('http') ? '_blank' : undefined}
                        rel="noreferrer"
                        className="text-sm text-slate-400 hover:text-brand-400 transition-colors break-all"
                      >
                        {c.text}
                      </a>
                    ) : (
                      <div className="text-sm text-slate-400">{c.text}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={150} className="md:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="glass card-border rounded-2xl p-6 sm:p-8 space-y-4"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  required
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputCls}
                />
                <input
                  required
                  type="email"
                  placeholder="Your email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={inputCls}
                />
              </div>
              <textarea
                required
                rows={5}
                placeholder="Tell me about your project — goals, timeline, budget…"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${inputCls} resize-none`}
              />
              <div className="grid sm:grid-cols-2 gap-3">
                <button
                  type="submit"
                  className="inline-flex justify-center items-center gap-2 bg-brand-500 text-ink-950 font-semibold px-8 py-3.5 rounded-xl hover:bg-brand-400 transition-all hover:shadow-xl hover:shadow-brand-500/25"
                >
                  <Send size={17} />
                  {sent ? 'Opening your mail app…' : 'Send via Email'}
                </button>
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="inline-flex justify-center items-center gap-2 bg-emerald-600 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-emerald-500 transition-all hover:shadow-xl hover:shadow-emerald-500/25"
                >
                  <MessageCircle size={17} />
                  Send via WhatsApp
                </button>
              </div>
              <p className="text-xs text-slate-500 text-center flex items-center justify-center gap-1.5">
                <MailCheck size={13} className="text-brand-400" />
                Your message arrives pre-formatted directly in my inbox or
                WhatsApp.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
