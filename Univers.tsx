import { useState } from 'react';
import { Sparkles, Flower2, Waves, Hand } from 'lucide-react';
import type { Translations } from '../i18n';
import { IMAGES } from '../images';
import { Reveal } from './Reveal';

const icons = [Sparkles, Flower2, Waves, Hand];

export function Univers({ t }: { t: Translations }) {
  return (
    <section id="soins" className="py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <Reveal>
          <h2 className="font-serif text-4xl text-ink sm:text-5xl">{t.univers.title}</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/65">{t.univers.subtitle}</p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {t.univers.items.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={item.title} delay={i * 100} className="h-full">
                <article className="group h-full overflow-hidden rounded-soft bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-softer">
                  <div className="h-56 overflow-hidden">
                    <img
                      src={IMAGES.univers[i]}
                      alt={item.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-7">
                    <div className="mb-2 flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-nude-light text-terracotta">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="font-serif text-2xl text-ink">{item.title}</h3>
                    </div>
                    <p className="leading-relaxed text-ink/65">{item.desc}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
