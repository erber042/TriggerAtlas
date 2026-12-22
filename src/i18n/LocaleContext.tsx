import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { LOCALE_OPTIONS, type Locale } from './types';
import { UI_STRINGS, type UiStrings } from './ui';

const LS_LOCALE = 'triggeratlas_lang_v1';

function isSupportedLocale(value: string | null | undefined): value is Locale {
  return (
    value === 'de' ||
    value === 'en' ||
    value === 'ko' ||
    value === 'ru' ||
    value === 'cs'
  );
}

export function detectInitialLocale(): Locale {
  try {
    const saved = localStorage.getItem(LS_LOCALE);
    if (isSupportedLocale(saved)) return saved;
  } catch {
    // Ignore storage access errors in private browsing
  }

  if (typeof navigator !== 'undefined') {
    const candidates: string[] = [];
    if (Array.isArray(navigator.languages)) {
      candidates.push(...navigator.languages);
    }
    if (navigator.language) {
      candidates.push(navigator.language);
    }
    for (const raw of candidates) {
      const base = raw.toLowerCase().split(/[-_]/)[0];
      if (isSupportedLocale(base)) return base;
    }
  }

  return 'de';
}

interface LocaleContextValue {
  locale: Locale;
  dateLocale: string;
  ui: UiStrings;
  setLocale: (next: Locale) => void;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => detectInitialLocale());

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      localStorage.setItem(LS_LOCALE, next);
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const ui = UI_STRINGS[locale];
  const dateLocale =
    LOCALE_OPTIONS.find((opt) => opt.code === locale)?.dateLocale ?? 'de-DE';

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = ui.documentTitle;
  }, [locale, ui.documentTitle]);

  const value = useMemo(
    () => ({ locale, dateLocale, ui, setLocale }),
    [locale, dateLocale, ui, setLocale],
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error('useLocale must be used inside LocaleProvider');
  }
  return ctx;
}
