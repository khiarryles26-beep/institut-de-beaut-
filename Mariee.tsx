import { Gem } from 'lucide-react';
import { WHATSAPP_NUMBER, type Translations } from '../i18n';
import { Reveal } from './Reveal';

export function Mariee({ t }: { t: Translations }) {
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Bonjour Maison Safia, je souhaite un devis pour le Rituel Mariée.'
  )}`;

  return (
    <section id="mariee" className="pb-20 lg:pb-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-soft bg-sage-dark text-ivory shadow-softer">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-ivory/10 blur-2xl"
            />
            <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:p-16">
              <div>
                <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-ivory/15 px-4 py-1.5 text-xs uppercase tracking-[0.25em]">
                  <Gem className="h-4 w-4" />
                  {t.mariee.label}
                </p>
                <h2 className="font-serif text-4xl leading-tight sm:text-5xl">{t.mariee.title}</h2>
                <p className="mt-4 max-w-lg leading-relaxed text-ivory/85">{t.mariee.desc}</p>

                <p className="mt-8 text-sm uppercase tracking-[0.2em] text-ivory/70">
                  {t.mariee.includes}
                </p>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {t.mariee.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-ivory/90">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-nude" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col items-start gap-6 rounded-soft bg-ivory/10 p-7 backdrop-blur-sm lg:items-center lg:text-center">
                <p className="text-sm uppercase tracking-[0.2em] text-ivory/70">
                  {t.mariee.label}
                </p>
                <p className="font-serif text-5xl">{t.mariee.price}</p>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full rounded-full bg-ivory px-7 py-3.5 text-center text-base font-medium text-ink transition-colors hover:bg-nude-light"
                >
                  {t.mariee.cta}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
