import { MessageCircle, ArrowDown } from 'lucide-react';
import { WHATSAPP_NUMBER, type Translations } from '../i18n';
import { IMAGES } from '../images';
import { Reveal } from './Reveal';

export function Hero({ t }: { t: Translations }) {
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Bonjour Maison Safia, je souhaite réserver un soin.'
  )}`;

  return (
    <section id="accueil" className="relative overflow-hidden pt-28 lg:pt-36">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 end-[-15%] h-96 w-96 rounded-full bg-nude/50 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-20%] start-[-10%] h-80 w-80 rounded-full bg-sage-light/40 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:pb-24">
        <Reveal>
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-terracotta">
            Dély Ibrahim — Alger
          </p>
          <h1 className="font-serif text-5xl leading-[1.1] text-ink sm:text-6xl lg:text-7xl">
            {t.hero.title}
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/70">{t.hero.subtitle}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-7 py-3.5 text-base font-medium text-ivory shadow-soft transition-all hover:bg-terracotta-dark hover:shadow-softer"
            >
              <MessageCircle className="h-5 w-5" />
              {t.hero.ctaWhatsapp}
            </a>
            <a
              href="#tarifs"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-terracotta/40 px-7 py-3.5 text-base font-medium text-terracotta transition-colors hover:bg-nude-light"
            >
              {t.hero.ctaTarifs}
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={150} className="h-full">
          <div className="relative h-72 sm:h-96 lg:h-[30rem]">
            <img
              src={IMAGES.hero}
              alt={t.hero.imageAlt}
              className="h-full w-full rounded-soft object-cover shadow-softer"
            />
            <div className="absolute -bottom-4 start-6 rounded-2xl bg-white/85 px-5 py-3 shadow-soft backdrop-blur">
              <p className="font-serif text-xl text-ink">Institut &amp; Laser</p>
              <p className="text-xs uppercase tracking-[0.2em] text-ink/50">
                Sam – Jeu · 10h – 19h
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
