import { useCallback, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { Translations } from '../i18n';
import { IMAGES } from '../images';
import { Reveal } from './Reveal';

const spans = [
  'sm:row-span-2',
  '',
  '',
  'sm:row-span-2',
  '',
  '',
];

export function Galerie({ t }: { t: Translations }) {
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, close]);

  const alts = t.galerie.alts;

  return (
    <section id="galerie" className="py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <Reveal>
          <h2 className="font-serif text-4xl text-ink sm:text-5xl">{t.galerie.title}</h2>
          <p className="mt-4 max-w-xl text-lg text-ink/65">{t.galerie.subtitle}</p>
        </Reveal>

        <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-4 sm:auto-rows-[200px] sm:grid-cols-3 lg:auto-rows-[220px]">
          {alts.map((alt, i) => (
            <Reveal key={alt} delay={(i % 3) * 80} className={spans[i]}>
              <button
                onClick={() => setOpen(i)}
                className="group h-full w-full overflow-hidden rounded-soft shadow-soft transition-shadow hover:shadow-softer"
                aria-label={`${alt} — agrandir`}
              >
                <div className="h-full w-full overflow-hidden">
                  <img
                    src={IMAGES.galerie[i]}
                    alt={alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-6 text-center text-sm italic text-ink/45">{t.galerie.subtitle}</p>
        </Reveal>
      </div>

      {open !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-5 backdrop-blur-sm"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={alts[open]}
        >
          <button
            onClick={close}
            aria-label={t.galerie.close}
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-ivory/90 text-ink transition-colors hover:bg-ivory"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="w-full max-w-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-[60vh] max-h-[540px] overflow-hidden rounded-soft">
              <img
                src={IMAGES.galerie[open]}
                alt={alts[open]}
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-4 text-center font-serif text-2xl text-ivory">{alts[open]}</p>
          </div>
        </div>
      )}
    </section>
  );
}
