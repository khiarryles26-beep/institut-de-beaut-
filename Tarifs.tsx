import { useState } from 'react';
import type { Translations } from '../i18n';
import { Reveal } from './Reveal';

export function Tarifs({ t }: { t: Translations }) {
  const [tab, setTab] = useState(0);

  return (
    <section id="tarifs" className="py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-5 lg:px-8">
        <Reveal>
          <h2 className="text-center font-serif text-4xl text-ink sm:text-5xl">{t.tarifs.title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-lg leading-relaxed text-ink/65">
            {t.tarifs.subtitle}
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div
            className="mx-auto mt-10 flex w-fit max-w-full gap-1 rounded-full border border-ink/10 bg-white p-1.5 shadow-soft"
            role="tablist"
          >
            {t.tarifs.tabs.map((label, i) => (
              <button
                key={label}
                role="tab"
                aria-selected={tab === i}
                onClick={() => setTab(i)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors sm:px-6 ${
                  tab === i ? 'bg-terracotta text-ivory' : 'text-ink/60 hover:text-ink'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="mt-10 rounded-soft bg-white p-6 shadow-soft sm:p-9" role="tabpanel">
            <ul className="divide-y divide-ink/5">
              {t.tarifs.groups[tab].map((row) => (
                <li key={row.name} className="flex items-center justify-between gap-4 py-4">
                  <span className="text-ink/80">{row.name}</span>
                  <span className="whitespace-nowrap font-medium text-terracotta">{row.price}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
