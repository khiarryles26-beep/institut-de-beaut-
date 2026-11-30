import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import type { Translations } from '../i18n';
import { Reveal } from './Reveal';

export function Avis({ t }: { t: Translations }) {
  const [index, setIndex] = useState(0);
  const total = t.avis.items.length;

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % total), 7000);
    return () => window.clearInterval(id);
  }, [total]);

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <section id="avis" className="bg-nude-light/60 py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-5 text-center lg:px-8">
        <Reveal>
          <h2 className="font-serif text-4xl text-ink sm:text-5xl">{t.avis.title}</h2>
        </Reveal>

        <Reveal delay={120}>
          <div className="relative mt-12 rounded-soft bg-white p-8 shadow-soft sm:p-12">
            <Quote className="mx-auto h-8 w-8 text-nude-dark" aria-hidden />
            <div className="relative mt-6 min-h-[9rem] sm:min-h-[7rem]">
              {t.avis.items.map((item, i) => (
                <blockquote
                  key={item.name}
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    i === index ? 'opacity-100' : 'pointer-events-none opacity-0'
                  }`}
                >
                  <p className="text-lg leading-relaxed text-ink/75">“{item.text}”</p>
                  <footer className="mt-5 font-serif text-xl text-terracotta">{item.name}</footer>
                </blockquote>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                onClick={prev}
                aria-label="Avis précédent"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 text-ink/60 transition-colors hover:bg-nude-light hover:text-ink"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className="flex gap-2">
                {t.avis.items.map((item, i) => (
                  <button
                    key={item.name}
                    onClick={() => setIndex(i)}
                    aria-label={`Avis ${i + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      i === index ? 'w-6 bg-terracotta' : 'w-2 bg-ink/15 hover:bg-ink/25'
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                aria-label="Avis suivant"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 text-ink/60 transition-colors hover:bg-nude-light hover:text-ink"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
