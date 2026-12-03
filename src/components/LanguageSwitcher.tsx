import type { Language } from '../types';

interface LanguageSwitcherProps {
  lang: Language;
  onChange: (lang: Language) => void;
}

const LANG_OPTIONS: { code: Language; label: string }[] = [
  { code: 'th', label: 'ไทย' },
  { code: 'en', label: 'EN' },
  { code: 'mm', label: 'မြန်မာ' },
];

export function LanguageSwitcher({ lang, onChange }: LanguageSwitcherProps) {
  return (
    <div
      role="group"
      aria-label="เลือกภาษา / Language"
      className="inline-flex items-center bg-light-primary-container rounded-full p-1 shrink-0"
    >
      {LANG_OPTIONS.map((opt) => {
        const active = lang === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => onChange(opt.code)}
            aria-pressed={active}
            className={`px-2.5 py-1 rounded-full font-label text-[11px] leading-4 font-semibold tracking-[0.2px] whitespace-nowrap shrink-0 transition-colors duration-100 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold ${
              active
                ? 'bg-brand-gold text-on-brand-gold'
                : 'text-light-on-primary hover:text-brand-gold'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
