import { ShieldCheck, GraduationCap, Leaf, DoorClosed } from 'lucide-react';
import type { Translations } from '../i18n';
import { Reveal } from './Reveal';

const icons = [ShieldCheck, GraduationCap, Leaf, DoorClosed];

export function Pourquoi({ t }: { t: Translations }) {
  return (
    <section id="pourquoi" className="bg-nude-light/60 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <Reveal>
          <h2 className="text-center font-serif text-4xl text-ink sm:text-5xl">
            {t.pourquoi.title}
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.pourquoi.items.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={item.title} delay={i * 100}>
                <article className="h-full rounded-soft bg-white p-7 text-center shadow-soft transition-transform duration-300 hover:-translate-y-1">
                  <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-nude-light text-terracotta">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="font-serif text-xl text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65">{item.desc}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
