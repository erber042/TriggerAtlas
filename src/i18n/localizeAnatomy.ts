import type { PainRegion, TriggerPoint } from '../data/triggerPoints';
import type { AnatomyLocalePack, Locale } from './types';
import { ANATOMY_EN } from './dataEn';
import { ANATOMY_KO } from './dataKo';
import { ANATOMY_RU } from './dataRu';
import { ANATOMY_CS } from './dataCs';
import { UI_STRINGS } from './ui';

const PACKS: Partial<Record<Locale, AnatomyLocalePack>> = {
  en: ANATOMY_EN,
  ko: ANATOMY_KO,
  ru: ANATOMY_RU,
  cs: ANATOMY_CS,
};

export interface LocalizedRegion extends PainRegion {
  localizedTitle: string;
  localizedMedicalRegion: string;
  localizedSummary: string;
  localizedTypicalCauses: string[];
}

export interface LocalizedTriggerPoint extends TriggerPoint {
  localizedMuscleName: string;
  localizedAnatomyLocation: string;
  localizedPalpationCue: string;
  localizedReferredPainDescription: string;
  localizedSymptoms: string[];
  localizedTool: string;
  localizedPressureLevel: string;
  localizedMassageSteps: string[];
  localizedStretch: {
    title: string;
    targetMuscle: string;
    durationSec: number;
    steps: string[];
    breathingTip: string;
  };
}

export function localizeRegion(
  region: PainRegion,
  locale: Locale,
): LocalizedRegion {
  const tr = PACKS[locale]?.regions[region.id];
  return {
    ...region,
    localizedTitle: tr?.title ?? region.title,
    localizedMedicalRegion: tr?.medicalRegion ?? region.medicalRegion,
    localizedSummary: tr?.summary ?? region.summary,
    localizedTypicalCauses: tr?.typicalCauses ?? region.typicalCauses,
  };
}

export function localizeTriggerPoint(
  point: TriggerPoint,
  locale: Locale,
): LocalizedTriggerPoint {
  const tr = PACKS[locale]?.points[point.id];
  const ui = UI_STRINGS[locale];
  return {
    ...point,
    localizedMuscleName: tr?.muscleName ?? point.muscleGerman,
    localizedAnatomyLocation: tr?.anatomyLocation ?? point.anatomyLocation,
    localizedPalpationCue: tr?.palpationCue ?? point.palpationCue,
    localizedReferredPainDescription:
      tr?.referredPainDescription ?? point.referredPainDescription,
    localizedSymptoms: tr?.symptoms ?? point.symptoms,
    localizedTool: ui.tools[point.tool],
    localizedPressureLevel: ui.pressure[point.pressureLevel],
    localizedMassageSteps: tr?.massageSteps ?? point.massageSteps,
    localizedStretch: {
      title: tr?.stretch.title ?? point.stretch.title,
      targetMuscle: point.stretch.targetMuscle,
      durationSec: point.stretch.durationSec,
      steps: tr?.stretch.steps ?? point.stretch.steps,
      breathingTip: tr?.stretch.breathingTip ?? point.stretch.breathingTip,
    },
  };
}
