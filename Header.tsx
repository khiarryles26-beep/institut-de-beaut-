import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { Lang, Translations } from '../i18n';

type HeaderProps = {
  lang: Lang;
  t: Translations;
  onLangChange: (lang: Lang) => void;
};

const links = [
  { href: '#soins', key: 'soins' },
  { href: '#laser', key: 'laser' },
  { href: '#tarifs', key: 'tarifs' },
  { href: '#galerie', key: 'galerie' },
  { href: '#contact', key: 'contact' },
] as const;

export function Header({ lang, t, onLangChange }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-ivory/90 shadow-soft backdrop-blur-md' : 'bg-ivory/60 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 lg:px-8">
        <a href="#accueil" className="flex flex-col leading-none" aria-label="Maison Safia — accueil">
          <span className="font-serif text-2xl tracking-wide text-ink">Maison Safia</span>
          <span className="text-[11px] uppercase tracking-[0.28em] text-terracotta">
            Institut &amp; Laser
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigation principale">
          {links.map((l) => (
            <a
              key={l.key}
              href={l.href}
              className="text-sm font-medium text-ink/75 transition-colors hover:text-terracotta"
            >
              {t.nav[l.key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div
            className="flex items-center rounded-full border border-ink/10 bg-white/60 p-0.5 text-xs font-medium"
            role="group"
            aria-label="Choix de la langue"
          >
            {(['fr', 'ar'] as const).map((l) => (
              <button
                key={l}
                onClick={() => onLangChange(l)}
                aria-pressed={lang === l}
                className={`rounded-full px-3 py-1 transition-colors ${
                  lang === l ? 'bg-terracotta text-ivory' : 'text-ink/60 hover:text-ink'
                }`}
              >
                {l === 'fr' ? 'FR' : 'AR'}
              </button>
            ))}
          </div>

          <a
            href="#reservation"
            className="hidden rounded-full bg-terracotta px-5 py-2.5 text-sm font-medium text-ivory shadow-soft transition-all hover:bg-terracotta-dark hover:shadow-softer sm:inline-block"
          >
            {t.nav.reserver}
          </a>

          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="border-t border-ink/5 bg-ivory/95 px-5 pb-6 pt-2 backdrop-blur-md lg:hidden"
          aria-label="Navigation mobile"
        >
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.key}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-3 py-3 text-base text-ink/80 transition-colors hover:bg-nude-light hover:text-ink"
              >
                {t.nav[l.key]}
              </a>
            ))}
            <a
              href="#reservation"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-2xl bg-terracotta px-4 py-3 text-center text-base font-medium text-ivory"
            >
              {t.nav.reserver}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
