import { useEffect, useState } from 'react';
import { translations, type Lang } from './i18n';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Univers } from './components/Univers';
import { Laser } from './components/Laser';
import { Tarifs } from './components/Tarifs';
import { Mariee } from './components/Mariee';
import { Pourquoi } from './components/Pourquoi';
import { Galerie } from './components/Galerie';
import { Avis } from './components/Avis';
import { Reservation } from './components/Reservation';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { WhatsappFloat } from './components/WhatsappFloat';

export default function App() {
  const [lang, setLang] = useState<Lang>('fr');

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'fr'
        ? 'Centre d\'esthétique et laser à Dély Ibrahim, Alger | Maison Safia'
        : 'مركز التجميل والليزر في دالي إبراهيم، الجزائر العاصمة | ميسون صافية';
  }, [lang]);

  const t = translations[lang];

  return (
    <div className="min-h-screen bg-ivory text-ink">
      <Header lang={lang} t={t} onLangChange={setLang} />
      <main>
        <Hero t={t} />
        <Univers t={t} />
        <Laser t={t} />
        <Tarifs t={t} />
        <Mariee t={t} />
        <Pourquoi t={t} />
        <Galerie t={t} />
        <Avis t={t} />
        <Reservation t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
      <WhatsappFloat t={t} />
    </div>
  );
}
