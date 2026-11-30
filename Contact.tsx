import { MapPin, Clock, Phone, Instagram } from 'lucide-react';
import { CONTACT, type Translations } from '../i18n';
import { Reveal } from './Reveal';

export function Contact({ t }: { t: Translations }) {
  return (
    <section id="contact" className="bg-nude-light/60 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <Reveal>
          <h2 className="font-serif text-4xl text-ink sm:text-5xl">{t.contact.title}</h2>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col gap-6 rounded-soft bg-white p-8 shadow-soft">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-nude-light text-terracotta">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm uppercase tracking-[0.18em] text-ink/50">
                    {t.contact.addressLabel}
                  </h3>
                  <p className="mt-1 text-lg text-ink/85">{t.contact.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-nude-light text-terracotta">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm uppercase tracking-[0.18em] text-ink/50">
                    {t.contact.hoursLabel}
                  </h3>
                  <p className="mt-1 text-lg text-ink/85">{t.contact.hours1}</p>
                  <p className="text-lg text-ink/85">{t.contact.hours2}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-nude-light text-terracotta">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm uppercase tracking-[0.18em] text-ink/50">
                    {t.contact.phoneLabel}
                  </h3>
                  <a
                    href={`tel:${CONTACT.phoneDisplay.replace(/\s/g, '')}`}
                    dir="ltr"
                    className="mt-1 block text-lg text-ink/85 transition-colors hover:text-terracotta"
                  >
                    {CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-nude-light text-terracotta">
                  <Instagram className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm uppercase tracking-[0.18em] text-ink/50">
                    {t.contact.instagramLabel}
                  </h3>
                  <a
                    href={CONTACT.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-lg text-ink/85 transition-colors hover:text-terracotta"
                  >
                    @maisonsafia.alger
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="h-full min-h-[320px] overflow-hidden rounded-soft shadow-soft">
              <iframe
                title={t.contact.mapsTitle}
                src={CONTACT.mapsEmbed}
                className="h-full min-h-[320px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
