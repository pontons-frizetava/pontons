import { useLanguage } from '../lib/LanguageContext'

const LABELS = { lv: 'LV', en: 'EN', ru: 'RU' }

export function LanguageToggle({ className = '' }) {
  const { language, setLanguage, languages } = useLanguage()

  return (
    <div
      role="group"
      aria-label="Switch language / Mainīt valodu / Сменить язык"
      className={`flex items-center gap-1 rounded-full border border-line px-1 py-1 font-display text-xs font-semibold text-ivory/70 ${className}`}
    >
      {languages.map((lang) => (
        <button
          key={lang}
          type="button"
          onClick={() => setLanguage(lang)}
          aria-pressed={language === lang}
          className={`rounded-full px-2.5 py-1 transition-colors duration-300 ${
            language === lang ? 'bg-accent/20 text-accent-2' : 'text-ivory/50 hover:text-ivory/80'
          }`}
        >
          {LABELS[lang]}
        </button>
      ))}
    </div>
  )
}
