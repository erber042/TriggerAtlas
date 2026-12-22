export type Locale = 'de' | 'en' | 'ko' | 'ru' | 'cs';

export interface LocaleOption {
  code: Locale;
  shortLabel: string;
  nativeLabel: string;
  dateLocale: string;
}

export const LOCALE_OPTIONS: LocaleOption[] = [
  { code: 'de', shortLabel: 'DE', nativeLabel: 'Deutsch', dateLocale: 'de-DE' },
  { code: 'en', shortLabel: 'EN', nativeLabel: 'English', dateLocale: 'en-US' },
  { code: 'ko', shortLabel: 'KO', nativeLabel: '한국어', dateLocale: 'ko-KR' },
  { code: 'ru', shortLabel: 'RU', nativeLabel: 'Русский', dateLocale: 'ru-RU' },
  { code: 'cs', shortLabel: 'CS', nativeLabel: 'Čeština', dateLocale: 'cs-CZ' },
];

export interface RegionTranslation {
  title: string;
  medicalRegion: string;
  summary: string;
  typicalCauses: string[];
}

export interface TriggerPointTranslation {
  muscleName: string;
  anatomyLocation: string;
  palpationCue: string;
  referredPainDescription: string;
  symptoms: string[];
  massageSteps: string[];
  stretch: {
    title: string;
    steps: string[];
    breathingTip: string;
  };
}

export interface AnatomyLocalePack {
  regions: Record<string, RegionTranslation>;
  points: Record<string, TriggerPointTranslation>;
}
