import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { WHATSAPP_NUMBER, type Translations } from '../i18n';
import { Reveal } from './Reveal';

type Errors = { name?: string; phone?: string; care?: string };

export function Reservation({ t }: { t: Translations }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [care, setCare] = useState('');
  const [day, setDay] = useState('');
  const [errors, setErrors] = useState<Errors>({});

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (!name.trim()) next.name = t.resa.errors.name;
    if (!/^[+\d][\d\s.-]{6,}$/.test(phone.trim())) next.phone = t.resa.errors.phone;
    if (!care) next.care = t.resa.errors.care;
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const lines = [
      'Bonjour Maison Safia,',
      '',
      `• ${t.resa.name} : ${name.trim()}`,
      `• ${t.resa.phone} : ${phone.trim()}`,
      `• ${t.resa.care} : ${care}`,
      day.trim() ? `• ${t.resa.day} : ${day.trim()}` : '',
    ].filter(Boolean);

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const inputCls =
    'w-full rounded-2xl border border-ink/10 bg-ivory px-4 py-3 text-base text-ink placeholder:text-ink/35 outline-none transition-colors focus:border-terracotta focus:ring-2 focus:ring-terracotta/20';

  return (
    <section id="reservation" className="py-20 lg:py-28">
      <div className="mx-auto max-w-2xl px-5 lg:px-8">
        <Reveal>
          <h2 className="text-center font-serif text-4xl text-ink sm:text-5xl">{t.resa.title}</h2>
          <p className="mx-auto mt-4 max-w-md text-center leading-relaxed text-ink/65">
            {t.resa.subtitle}
          </p>
        </Reveal>

        <Reveal delay={120}>
          <form
            onSubmit={submit}
            noValidate
            className="mt-10 space-y-5 rounded-soft bg-white p-7 shadow-soft sm:p-9"
          >
            <div>
              <label htmlFor="resa-name" className="mb-1.5 block text-sm font-medium text-ink/75">
                {t.resa.name}
              </label>
              <input
                id="resa-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.resa.namePh}
                className={inputCls}
              />
              {errors.name && <p className="mt-1.5 text-sm text-terracotta-dark">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="resa-phone" className="mb-1.5 block text-sm font-medium text-ink/75">
                {t.resa.phone}
              </label>
              <input
                id="resa-phone"
                type="tel"
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t.resa.phonePh}
                className={inputCls}
              />
              {errors.phone && (
                <p className="mt-1.5 text-sm text-terracotta-dark">{errors.phone}</p>
              )}
            </div>

            <div>
              <label htmlFor="resa-care" className="mb-1.5 block text-sm font-medium text-ink/75">
                {t.resa.care}
              </label>
              <select
                id="resa-care"
                value={care}
                onChange={(e) => setCare(e.target.value)}
                className={`${inputCls} ${care ? '' : 'text-ink/35'}`}
              >
                <option value="" disabled>
                  {t.resa.care}
                </option>
                {t.resa.cares.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              {errors.care && <p className="mt-1.5 text-sm text-terracotta-dark">{errors.care}</p>}
            </div>

            <div>
              <label htmlFor="resa-day" className="mb-1.5 block text-sm font-medium text-ink/75">
                {t.resa.day}
              </label>
              <input
                id="resa-day"
                type="text"
                value={day}
                onChange={(e) => setDay(e.target.value)}
                placeholder={t.resa.day}
                className={inputCls}
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-7 py-4 text-base font-medium text-ivory shadow-soft transition-all hover:bg-terracotta-dark hover:shadow-softer"
            >
              <Send className="h-5 w-5" />
              {t.resa.submit}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
