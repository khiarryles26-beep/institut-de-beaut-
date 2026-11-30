import { Check, BadgePercent } from 'lucide-react';
import type { Translations } from '../i18n';
import { Reveal } from './Reveal';

export function Laser({ t }: { t: Translations }) {
  return (
    <section id="laser" className="bg-nude-light/60 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <Reveal>
          <h2 className="font-serif text-4xl text-ink sm:text-5xl">{t.laser.title}</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/65">{t.laser.subtitle}</p>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {t.laser.args.map((arg, i) => (
              <Reveal key={arg.title} delay={i * 80}>
                <article className="h-full rounded-soft bg-white p-6 shadow-soft">
                  <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-sage-light/60 text-sage-dark">
                    <Check className="h-5 w-5" />
                  </span>
                  <h3 className="font-serif text-xl text-ink">{arg.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink/65">{arg.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <div className="h-full rounded-soft bg-white p-7 shadow-soft lg:p-9">
              <h3 className="font-serif text-2xl text-ink">{t.laser.priceTitle}</h3>
              <p className="mt-1 text-sm text-ink/55">{t.laser.priceSubtitle}</p>
              <ul className="mt-6 divide-y divide-ink/5">
                {t.laser.prices.map((p) => (
                  <li key={p.zone} className="flex items-center justify-between py-3.5">
                    <span className="text-ink/80">{p.zone}</span>
                    <span className="font-medium text-terracotta">{p.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <div className="mt-8 flex flex-col items-start gap-4 rounded-soft bg-terracotta p-7 text-ivory shadow-softer sm:flex-row sm:items-center sm:justify-between lg:p-9">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ivory/15">
                <BadgePercent className="h-6 w-6" />
              </span>
              <div>
                <p className="font-serif text-2xl">{t.laser.offer}</p>
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-ivory/85">
                  {t.laser.offerDesc}
                </p>
              </div>
            </div>
            <a
              href="#reservation"
              className="shrink-0 rounded-full bg-ivory px-6 py-3 text-sm font-medium text-terracotta transition-colors hover:bg-nude-light"
            >
              {t.nav.reserver}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
