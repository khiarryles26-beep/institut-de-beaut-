import type { Translations } from '../i18n';

export function Footer({ t }: { t: Translations }) {
  return (
    <footer className="bg-ink py-12 text-ivory">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 text-center lg:px-8">
        <div className="flex flex-col leading-none">
          <span className="font-serif text-2xl tracking-wide">Maison Safia</span>
          <span className="mt-1.5 text-[11px] uppercase tracking-[0.28em] text-nude">
            Institut &amp; Laser
          </span>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-ivory/60">{t.footer.tagline}</p>
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-ivory/70">
          <a href="#soins" className="transition-colors hover:text-ivory">
            {t.nav.soins}
          </a>
          <a href="#laser" className="transition-colors hover:text-ivory">
            {t.nav.laser}
          </a>
          <a href="#tarifs" className="transition-colors hover:text-ivory">
            {t.nav.tarifs}
          </a>
          <a href="#galerie" className="transition-colors hover:text-ivory">
            {t.nav.galerie}
          </a>
          <a href="#contact" className="transition-colors hover:text-ivory">
            {t.nav.contact}
          </a>
        </nav>
        <p className="text-xs text-ivory/40">
          © {new Date().getFullYear()} Maison Safia — {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
