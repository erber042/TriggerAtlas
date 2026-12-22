import type { Locale } from './types';
import type { TriggerPoint } from '../data/triggerPoints';

export interface UiStrings {
  documentTitle: string;
  languageAriaLabel: string;
  nav: {
    atlas: string;
    atlasShort: string;
    search: string;
    searchShort: string;
    bookmarks: string;
    bookmarksShort: string;
    bookmarksShortCount: (n: number) => string;
    journal: string;
    journalShort: string;
    mainNavAria: string;
  };
  header: {
    male: string;
    maleShort: string;
    female: string;
    femaleShort: string;
    offlineHtml: string;
    offlineHtmlTitle: string;
  };
  viewport: {
    allPoints: string;
    allPointsTitle: string;
    front: string;
    back: string;
    left: string;
    right: string;
    resetViewAria: string;
    resetCameraAria: string;
    showControls: string;
    hideControls: string;
    legendPainZone: string;
    legendPrimaryPoint: string;
    legendTriggerPoint: string;
    legendActive: string;
    hoverPrimaryPrefix: string;
    initModel: string;
    loadingMale: string;
    loadingFemale: string;
    embeddedOfflineHint: string;
    reloadBtn: string;
    contextLostTitle: string;
    contextLostDesc: string;
    contextLostBtn: string;
    webglUnavailable: string;
    webglStartFailed: (detail: string) => string;
    webglContextLost: (glVer: string, gpu: string) => string;
    webglContextInterrupted: (glVer: string, gpu: string) => string;
    webglInvalidSize: (w: number, h: number, glVer: string) => string;
    webglErrorCode: (code: string, glVer: string, gpu: string) => string;
    webglRenderError: (msg: string, glVer: string, gpu: string) => string;
    webglModelError: (msg: string) => string;
  };
  sheet: {
    searchTitle: string;
    searchSubtitle: string;
    bookmarksTitle: string;
    bookmarksSubtitle: (n: number) => string;
    journalTitle: string;
    journalSubtitle: (n: number) => string;
    regionSubtitle: (medical: string, count: number) => string;
    defaultTitle: string;
    defaultSubtitle: string;
  };
  panel: {
    backToRegion: (regionTitle: string) => string;
    backToOverview: string;
    saved: string;
    save: string;
    pressureLabel: string;
    recommendedLabel: string;
    palpationHeading: string;
    anatomyLocationLabel: string;
    tabMassage: string;
    tabStretch: string;
    referredPainHeading: string;
    massageStepsHeading: string;
    holdDurationLabel: string;
    stretchExecutionHeading: string;
    breathingTipHeading: string;
    clearSelection: string;
    associatedPointsHeading: string;
    primaryPointsHeading: string;
    secondaryPointsHeading: string;
    matchesCount: (n: number) => string;
    selectMarkerHint: string;
    primaryPointsHint: string;
    removeBookmarkAria: string;
    addBookmarkAria: string;
    typicalCausesHeading: string;
    welcomeHeading: string;
    welcomeDesc: string;
    allRegionsHeading: string;
    pointsShort: (n: number) => string;
    searchHeading: string;
    searchDesc: string;
    searchPlaceholder: string;
    searchRegionsCount: (n: number) => string;
    searchPointsCount: (n: number) => string;
    searchEmpty: string;
    bookmarksHeading: string;
    bookmarksDesc: string;
    bookmarksEmptyTitle: string;
    bookmarksEmptyDesc: string;
    bookmarkNotePlaceholder: string;
    journalHeading: string;
    journalDesc: string;
    addEntryBtn: string;
    journalEmptyTitle: string;
    journalEmptyDesc: string;
    sideLeft: string;
    sideRight: string;
    sideBilateral: string;
    deleteEntryAria: string;
    painRange: (before: number, after: number) => string;
    reliefDelta: (delta: number) => string;
    logModalTitle: string;
    closeAria: string;
    painBeforeLabel: string;
    painAfterLabel: string;
    sideLabel: string;
    durationSecLabel: string;
    notesOptionalLabel: string;
    notesPlaceholder: string;
    cancelBtn: string;
    saveEntryBtn: string;
  };
  timer: {
    title: string;
    bilateralHint: string;
    unilateralHint: string;
    unmuteAria: string;
    muteAria: string;
    unmuteTitle: string;
    muteTitle: string;
    pause: string;
    restart: string;
    start: string;
    resetAria: string;
    resetTitle: string;
    completedMsg: string;
    toJournalBtn: string;
    logTreatmentLink: string;
  };
  tools: Record<TriggerPoint['tool'], string>;
  pressure: Record<TriggerPoint['pressureLevel'], string>;
  offlineExport: {
    savedOk: (mb: string) => string;
    saveFailed: string;
    preparing: string;
    downloadFailed: (status: number) => string;
    downloadedOk: (mb: string) => string;
    fetchFailed: string;
  };
  errorBoundary: {
    title: string;
    fallbackMsg: string;
    reloadBtn: string;
  };
  pwa: {
    installBtn: string;
    installShort: string;
    installAria: string;
    bannerTitle: string;
    bannerSubtitleNative: string;
    bannerSubtitleGuide: string;
    installNowBtn: string;
    howToBtn: string;
    dismissAria: string;
    guideTitleIOS: string;
    guideTitleAndroid: string;
    guideTitleDesktop: string;
    guideStepsIOS: string[];
    guideStepsAndroid: string[];
    guideStepsDesktop: string[];
    guideIframeHint: string;
    gotItBtn: string;
    offlineBanner: string;
    localFileTitle: string;
    localFileDesc: string;
    localFileHint: string;
    copyWebUrlBtn: string;
    copiedWebUrlBtn: string;
    diagHeading: string;
    diagRefreshAria: string;
    diagChecking: string;
    diagProtocolLabel: string;
    diagProtocolOk: string;
    diagProtocolLocal: string;
    diagProtocolInsecure: string;
    diagWindowLabel: string;
    diagWindowOk: string;
    diagWindowIframe: string;
    diagManifestLabel: string;
    diagManifestOk: string;
    diagManifestFail: string;
    diagSwLabel: string;
    diagSwOk: string;
    diagSwPending: string;
    diagSwFail: string;
    diagPromptLabel: string;
    diagPromptReady: string;
    diagPromptManual: string;
    diagPromptBlocked: string;
  };
}

export const UI_STRINGS: Record<Locale, UiStrings> = {
  de: {
    documentTitle: 'TriggerAtlas 3D — Interaktive Triggerpunktmassage & Anatomie',
    languageAriaLabel: 'Sprache wählen',
    nav: {
      atlas: 'Körperatlas',
      atlasShort: 'Atlas',
      search: 'Schmerzsuche',
      searchShort: 'Suche',
      bookmarks: 'Merkliste',
      bookmarksShort: 'Merkliste',
      bookmarksShortCount: (n) => `Merken (${n})`,
      journal: 'Schmerztagebuch',
      journalShort: 'Tagebuch',
      mainNavAria: 'Hauptnavigation',
    },
    header: {
      male: 'Männlich',
      maleShort: 'Mann',
      female: 'Weiblich',
      femaleShort: 'Frau',
      offlineHtml: 'Offline-HTML',
      offlineHtmlTitle: 'Als Offline-HTML herunterladen',
    },
    viewport: {
      allPoints: 'Alle Punkte',
      allPointsTitle: 'Alle 58 Triggerpunkte ein- oder ausblenden',
      front: 'Vorne',
      back: 'Hinten',
      left: 'Links',
      right: 'Rechts',
      resetViewAria: 'Ansicht zurücksetzen',
      resetCameraAria: 'Kamera zurücksetzen',
      showControls: 'Steuerung einblenden',
      hideControls: 'Steuerung ausblenden',
      legendPainZone: 'Schmerzzone',
      legendPrimaryPoint: 'Hauptpunkt',
      legendTriggerPoint: 'Weiterer Punkt',
      legendActive: 'Aktiv',
      hoverPrimaryPrefix: 'Hauptpunkt',
      initModel: 'Initialisiere 3D-Körpermodell...',
      loadingMale: 'Bereite männliches 3D-Körpermodell auf...',
      loadingFemale: 'Bereite weibliches 3D-Körpermodell auf...',
      embeddedOfflineHint: 'Eingebettetes 3D-Körpermodell (Offline-fähig)',
      reloadBtn: 'Neu laden',
      contextLostTitle: '3D-Ansicht pausiert',
      contextLostDesc:
        'Der WebGL-Kontext wurde vom Browser unterbrochen. Lade die Ansicht neu, um fortzufahren.',
      contextLostBtn: 'Ansicht neu laden',
      webglUnavailable: 'WebGL ist in diesem Browser deaktiviert oder nicht verfügbar.',
      webglStartFailed: (d) =>
        `WebGL konnte auf diesem Gerät nicht gestartet werden (${d}).`,
      webglContextLost: (v, g) => `WebGL-Kontext verloren (${v} · ${g}).`,
      webglContextInterrupted: (v, g) =>
        `WebGL-Kontext unterbrochen (${v} · ${g}).`,
      webglInvalidSize: (w, h, v) =>
        `3D-Fläche ungültig skaliert (${w}×${h} px · ${v}).`,
      webglErrorCode: (c, v, g) => `WebGL-Grafikfehler 0x${c} (${v} · ${g}).`,
      webglRenderError: (m, v, g) => `3D-Renderfehler: ${m} (${v} · ${g}).`,
      webglModelError: (m) => `3D-Körpermodell konnte nicht geladen werden (${m}).`,
    },
    sheet: {
      searchTitle: 'Schmerz- & Muskelsuche',
      searchSubtitle: 'Symptome oder Fachbegriffe finden',
      bookmarksTitle: 'Gemerkte Triggerpunkte',
      bookmarksSubtitle: (n) => `${n} lokal gespeichert`,
      journalTitle: 'Schmerztagebuch',
      journalSubtitle: (n) => `${n} Behandlungen dokumentiert`,
      regionSubtitle: (m, c) => `${m} · ${c} Triggerpunkte`,
      defaultTitle: 'Schmerzbereich am Körper antippen',
      defaultSubtitle: 'Nach oben ziehen für Regionen-Liste',
    },
    panel: {
      backToRegion: (t) => `Zurück zu ${t}`,
      backToOverview: 'Zurück zur Übersicht',
      saved: 'Gemerkt',
      save: 'Merken',
      pressureLabel: 'Druck',
      recommendedLabel: 'Empfohlen',
      palpationHeading: 'So findest du den Punkt am eigenen Körper',
      anatomyLocationLabel: 'Anatomische Lage',
      tabMassage: 'Massage & Timer',
      tabStretch: 'Dehnübung danach',
      referredPainHeading: 'Schmerz-Ausstrahlung (Referred Pain)',
      massageStepsHeading: 'Schritt-für-Schritt-Massageanleitung',
      holdDurationLabel: 'Haltedauer',
      stretchExecutionHeading: 'Ausführung nach der Massage',
      breathingTipHeading: 'Atemhinweis',
      clearSelection: 'Auswahl aufheben',
      associatedPointsHeading: 'Zugehörige Triggerpunkte',
      primaryPointsHeading: 'Wahrscheinlichste Hauptpunkte',
      secondaryPointsHeading: 'Weitere mögliche Punkte',
      matchesCount: (n) => `${n} Treffer`,
      selectMarkerHint:
        'Klicke auf einen Marker am 3D-Körper oder wähle direkt aus der Liste:',
      primaryPointsHint:
        'Goldene Marker am 3D-Modell sind nach Travell & Simons die wahrscheinlichsten Ausgangspunkte:',
      removeBookmarkAria: 'Aus Merkliste entfernen',
      addBookmarkAria: 'Zur Merkliste hinzufügen',
      typicalCausesHeading: 'Häufige Auslöser',
      welcomeHeading: 'Schmerzbereich am 3D-Modell anklicken',
      welcomeDesc:
        'Drehe das 3D-Holomodell frei im Raum und tippe direkt auf deine Schmerzstelle. Die passende Schmerzzone und ihre Triggerpunkte erscheinen sofort — über „Alle Punkte“ kannst du jederzeit alle 58 Punkte einblenden.',
      allRegionsHeading: 'Direktwahl aller 26 Schmerzbereiche',
      pointsShort: (n) => `${n} Pkt.`,
      searchHeading: 'Schmerz- & Muskelsuche',
      searchDesc:
        'Suche nach Symptomen, Muskelnamen, Punkt-Codes oder lateinischen Fachbegriffen.',
      searchPlaceholder: 'z. B. Kiefer, Kopfschmerz, M. piriformis, IT-Band, Ferse...',
      searchRegionsCount: (n) => `Schmerzbereiche (${n})`,
      searchPointsCount: (n) => `Triggerpunkte (${n})`,
      searchEmpty: 'Keine passenden Schmerzbereiche oder Muskeln gefunden.',
      bookmarksHeading: 'Gemerkte Triggerpunkte',
      bookmarksDesc:
        'Lokal auf diesem Gerät gespeichert — jederzeit ohne Konto abrufbar.',
      bookmarksEmptyTitle: 'Noch keine Triggerpunkte gemerkt',
      bookmarksEmptyDesc:
        'Wähle einen Punkt am 3D-Modell aus und tippe auf „Merken“.',
      bookmarkNotePlaceholder: 'Eigene Notiz hinzufügen...',
      journalHeading: 'Schmerztagebuch',
      journalDesc:
        'Behandlungen, Druckdauer und Schmerzverlauf lokal gespeichert.',
      addEntryBtn: 'Eintrag',
      journalEmptyTitle: 'Noch keine Behandlungen dokumentiert',
      journalEmptyDesc:
        'Starte eine Massage am 3D-Modell und erfasse Schmerzwerte vor und nach der Behandlung.',
      sideLeft: 'Links',
      sideRight: 'Rechts',
      sideBilateral: 'Beidseitig',
      deleteEntryAria: 'Eintrag löschen',
      painRange: (b, a) => `Schmerz: ${b}/10 → ${a}/10`,
      reliefDelta: (d) => `−${d} Linderung`,
      logModalTitle: 'Behandlung protokollieren',
      closeAria: 'Schließen',
      painBeforeLabel: 'Schmerz vor der Massage',
      painAfterLabel: 'Schmerz nach der Massage',
      sideLabel: 'Seite',
      durationSecLabel: 'Dauer (Sek.)',
      notesOptionalLabel: 'Notiz (optional)',
      notesPlaceholder:
        'z. B. Druckpunkt klar spürbar, anschließende Dehnung angenehm...',
      cancelBtn: 'Abbrechen',
      saveEntryBtn: 'Eintrag speichern',
    },
    timer: {
      title: 'Massage-Timer',
      bilateralHint: 'Mit Halbzeit-Signal für den Seitenwechsel',
      unilateralHint: 'Gleichmäßiger, ruhiger Akupressur-Druck',
      unmuteAria: 'Signalton aktivieren',
      muteAria: 'Signalton stummschalten',
      unmuteTitle: 'Ton einschalten',
      muteTitle: 'Ton stumm',
      pause: 'Pause',
      restart: 'Neu starten',
      start: 'Starten',
      resetAria: 'Timer zurücksetzen',
      resetTitle: 'Zurücksetzen',
      completedMsg:
        'Druckphase abgeschlossen — jetzt sanft ausstreichen oder dehnen.',
      toJournalBtn: 'Ins Tagebuch',
      logTreatmentLink: 'Behandlung im Schmerztagebuch festhalten',
    },
    tools: {
      'Daumen / Fingerknöchel': 'Daumen / Fingerknöchel',
      Massageball: 'Massageball',
      Faszienrolle: 'Faszienrolle',
      Doppelball: 'Doppelball',
    },
    pressure: {
      Sanft: 'Sanft',
      Moderat: 'Moderat',
      Kräftig: 'Kräftig',
    },
    offlineExport: {
      savedOk: (mb) => `Offline-HTML (${mb} MB) gespeichert.`,
      saveFailed:
        'Speichern fehlgeschlagen. Bitte Seite über Browser-Menü sichern.',
      preparing:
        'Offline-Build wird gerade vorbereitet. Bitte gleich erneut versuchen.',
      downloadFailed: (s) => `Download fehlgeschlagen (${s}).`,
      downloadedOk: (mb) => `Offline-HTML (${mb} MB) heruntergeladen.`,
      fetchFailed: 'Offline-HTML konnte nicht abgerufen werden.',
    },
    errorBoundary: {
      title: 'Ansicht konnte nicht geladen werden',
      fallbackMsg: 'Ein unerwarteter Fehler ist aufgetreten.',
      reloadBtn: 'Seite neu laden',
    },
    pwa: {
      installBtn: 'App installieren',
      installShort: 'App',
      installAria: 'Als Web-App auf dem Homescreen installieren',
      bannerTitle: 'Auf dem Homescreen installieren',
      bannerSubtitleNative:
        'Starte TriggerAtlas 3D wie eine native Vollbild-App direkt vom Startbildschirm.',
      bannerSubtitleGuide:
        'Erstelle eine Verknüpfung auf dem Homescreen für sofortigen Vollbild-Zugriff.',
      installNowBtn: 'Jetzt installieren',
      howToBtn: 'Verknüpfung erstellen',
      dismissAria: 'Installationshinweis schließen',
      guideTitleIOS: 'Auf iPhone / iPad installieren',
      guideTitleAndroid: 'Auf Android zum Startbildschirm hinzufügen',
      guideTitleDesktop: 'Als Web-App installieren',
      guideStepsIOS: [
        'Tippe in Safari auf das Teilen-Symbol (□↑) in der Symbolleiste.',
        'Scrolle nach unten und tippe auf „Zum Home-Bildschirm“.',
        'Bestätige oben rechts mit „Hinzufügen“ — die Verknüpfung erscheint sofort auf deinem Homescreen.',
      ],
      guideStepsAndroid: [
        'Tippe oben rechts in Google Chrome auf das Menü-Symbol (⋮).',
        'Wähle „App installieren“ oder „Zum Startbildschirm hinzufügen“.',
        'Tippe auf „Installieren“ — das App-Symbol erscheint direkt auf deinem Homescreen.',
      ],
      guideStepsDesktop: [
        'Klicke rechts in der Adressleiste deines Browsers auf das Installieren-Symbol.',
        'Bestätige mit „Installieren“, um TriggerAtlas 3D als eigene App auf deinem Desktop abzulegen.',
      ],
      guideIframeHint:
        'Hinweis: Öffne die App direkt in deinem Browser (nicht im eingebetteten Vorschaufenster), damit der automatische Installationsdialog erscheint.',
      gotItBtn: 'Verstanden',
      offlineBanner: 'Offline-Modus — App & 3D-Modelle lokal bereit',
      localFileTitle: 'Lokale Offline-HTML-Datei erkannt',
      localFileDesc:
        'Google Chrome sperrt „App installieren“ und Homescreen-Verknüpfungen aus Sicherheitsgründen für lokal gespeicherte HTML-Dateien.',
      localFileHint:
        'Öffne stattdessen die veröffentlichte HTTPS-Webadresse in Chrome und tippe dort auf „App installieren“ — danach läuft die App inklusive beider 3D-Modelle komplett offline vom Homescreen.',
      copyWebUrlBtn: 'Web-Link kopieren',
      copiedWebUrlBtn: 'Link kopiert!',
      diagHeading: 'PWA-Status-Prüfung (Chrome)',
      diagRefreshAria: 'Prüfung aktualisieren',
      diagChecking: 'Prüfe Browser-Voraussetzungen...',
      diagProtocolLabel: 'HTTPS-Adresse',
      diagProtocolOk: 'Aktiv',
      diagProtocolLocal: 'Lokale Datei (blockiert)',
      diagProtocolInsecure: 'Kein HTTPS',
      diagWindowLabel: 'Eigenes Browser-Fenster',
      diagWindowOk: 'Direkt geöffnet',
      diagWindowIframe: 'Vorschau-Frame (blockiert)',
      diagManifestLabel: 'Web-App-Manifest',
      diagManifestOk: 'Gültig geladen',
      diagManifestFail: 'Nicht ladbar',
      diagSwLabel: 'Offline Service Worker',
      diagSwOk: 'Aktiv',
      diagSwPending: 'Wird initialisiert',
      diagSwFail: 'Nicht verfügbar',
      diagPromptLabel: 'Chrome-Installationsdialog',
      diagPromptReady: 'Sofort bereit (1-Klick)',
      diagPromptManual: 'Über Chrome-Menü (⋮)',
      diagPromptBlocked: 'Durch Modus blockiert',
    },
  },

  en: {
    documentTitle: 'TriggerAtlas 3D — Interactive Trigger Point Massage & Anatomy',
    languageAriaLabel: 'Select language',
    nav: {
      atlas: 'Body Atlas',
      atlasShort: 'Atlas',
      search: 'Pain Search',
      searchShort: 'Search',
      bookmarks: 'Saved',
      bookmarksShort: 'Saved',
      bookmarksShortCount: (n) => `Saved (${n})`,
      journal: 'Pain Journal',
      journalShort: 'Journal',
      mainNavAria: 'Main navigation',
    },
    header: {
      male: 'Male',
      maleShort: 'Male',
      female: 'Female',
      femaleShort: 'Female',
      offlineHtml: 'Offline HTML',
      offlineHtmlTitle: 'Download standalone Offline HTML',
    },
    viewport: {
      allPoints: 'All Points',
      allPointsTitle: 'Show or hide all 58 trigger points',
      front: 'Front',
      back: 'Back',
      left: 'Left',
      right: 'Right',
      resetViewAria: 'Reset view',
      resetCameraAria: 'Reset camera',
      showControls: 'Show controls',
      hideControls: 'Hide controls',
      legendPainZone: 'Pain Zone',
      legendPrimaryPoint: 'Primary',
      legendTriggerPoint: 'Secondary',
      legendActive: 'Active',
      hoverPrimaryPrefix: 'Primary',
      initModel: 'Initializing 3D body model...',
      loadingMale: 'Preparing male 3D body model...',
      loadingFemale: 'Preparing female 3D body model...',
      embeddedOfflineHint: 'Embedded 3D body model (Offline-ready)',
      reloadBtn: 'Reload',
      contextLostTitle: '3D view paused',
      contextLostDesc:
        'The WebGL context was interrupted by the browser. Reload the view to continue.',
      contextLostBtn: 'Reload view',
      webglUnavailable: 'WebGL is disabled or unavailable in this browser.',
      webglStartFailed: (d) => `WebGL could not start on this device (${d}).`,
      webglContextLost: (v, g) => `WebGL context lost (${v} · ${g}).`,
      webglContextInterrupted: (v, g) =>
        `WebGL context interrupted (${v} · ${g}).`,
      webglInvalidSize: (w, h, v) =>
        `3D viewport has invalid size (${w}×${h} px · ${v}).`,
      webglErrorCode: (c, v, g) => `WebGL graphics error 0x${c} (${v} · ${g}).`,
      webglRenderError: (m, v, g) => `3D render error: ${m} (${v} · ${g}).`,
      webglModelError: (m) => `Failed to load 3D body model (${m}).`,
    },
    sheet: {
      searchTitle: 'Pain & Muscle Search',
      searchSubtitle: 'Find symptoms or medical terms',
      bookmarksTitle: 'Saved Trigger Points',
      bookmarksSubtitle: (n) => `${n} saved locally`,
      journalTitle: 'Pain Journal',
      journalSubtitle: (n) => `${n} sessions logged`,
      regionSubtitle: (m, c) => `${m} · ${c} trigger points`,
      defaultTitle: 'Tap a pain area on the body',
      defaultSubtitle: 'Swipe up for full region list',
    },
    panel: {
      backToRegion: (t) => `Back to ${t}`,
      backToOverview: 'Back to overview',
      saved: 'Saved',
      save: 'Save',
      pressureLabel: 'Pressure',
      recommendedLabel: 'Recommended',
      palpationHeading: 'How to locate this point on your body',
      anatomyLocationLabel: 'Anatomical location',
      tabMassage: 'Massage & Timer',
      tabStretch: 'Follow-up Stretch',
      referredPainHeading: 'Referred Pain Pattern',
      massageStepsHeading: 'Step-by-Step Self-Massage',
      holdDurationLabel: 'Hold',
      stretchExecutionHeading: 'Post-massage stretch execution',
      breathingTipHeading: 'Breathing cue',
      clearSelection: 'Clear selection',
      associatedPointsHeading: 'Associated Trigger Points',
      primaryPointsHeading: 'Most Likely Primary Points',
      secondaryPointsHeading: 'Other Possible Points',
      matchesCount: (n) => `${n} matches`,
      selectMarkerHint:
        'Tap a marker on the 3D body or pick directly from the list:',
      primaryPointsHint:
        'Gold markers on the 3D model indicate the most likely Travell & Simons culprits:',
      removeBookmarkAria: 'Remove from saved',
      addBookmarkAria: 'Save trigger point',
      typicalCausesHeading: 'Common Triggers & Causes',
      welcomeHeading: 'Tap a pain area on the 3D body',
      welcomeDesc:
        'Rotate the 3D hologram freely and tap directly on your painful area. The matching pain zone and its trigger points appear right away — toggle "All Points" anytime to view all 58 points.',
      allRegionsHeading: 'All 26 Pain Regions',
      pointsShort: (n) => `${n} pts`,
      searchHeading: 'Pain & Muscle Search',
      searchDesc:
        'Search by symptoms, muscle names, point codes, or Latin anatomical terms.',
      searchPlaceholder: 'e.g. jaw, headache, piriformis, IT band, heel...',
      searchRegionsCount: (n) => `Pain Regions (${n})`,
      searchPointsCount: (n) => `Trigger Points (${n})`,
      searchEmpty: 'No matching pain regions or muscles found.',
      bookmarksHeading: 'Saved Trigger Points',
      bookmarksDesc:
        'Stored locally on this device — always available without an account.',
      bookmarksEmptyTitle: 'No saved trigger points yet',
      bookmarksEmptyDesc:
        'Select any point on the 3D model and tap "Save".',
      bookmarkNotePlaceholder: 'Add personal note...',
      journalHeading: 'Pain Journal',
      journalDesc:
        'Sessions, pressure duration, and pain relief saved locally.',
      addEntryBtn: 'Log',
      journalEmptyTitle: 'No sessions logged yet',
      journalEmptyDesc:
        'Start a massage on the 3D model and track pain before and after treatment.',
      sideLeft: 'Left',
      sideRight: 'Right',
      sideBilateral: 'Bilateral',
      deleteEntryAria: 'Delete entry',
      painRange: (b, a) => `Pain: ${b}/10 → ${a}/10`,
      reliefDelta: (d) => `−${d} relief`,
      logModalTitle: 'Log Treatment Session',
      closeAria: 'Close',
      painBeforeLabel: 'Pain before massage',
      painAfterLabel: 'Pain after massage',
      sideLabel: 'Side',
      durationSecLabel: 'Duration (sec)',
      notesOptionalLabel: 'Notes (optional)',
      notesPlaceholder:
        'e.g. Tender knot clearly felt, stretch felt relieving...',
      cancelBtn: 'Cancel',
      saveEntryBtn: 'Save entry',
    },
    timer: {
      title: 'Massage Timer',
      bilateralHint: 'Includes halfway tone to switch sides',
      unilateralHint: 'Steady, calm acupressure hold',
      unmuteAria: 'Unmute timer sound',
      muteAria: 'Mute timer sound',
      unmuteTitle: 'Sound on',
      muteTitle: 'Mute sound',
      pause: 'Pause',
      restart: 'Restart',
      start: 'Start',
      resetAria: 'Reset timer',
      resetTitle: 'Reset',
      completedMsg:
        'Pressure hold complete — now gently stroke out or stretch.',
      toJournalBtn: 'Log session',
      logTreatmentLink: 'Record treatment in pain journal',
    },
    tools: {
      'Daumen / Fingerknöchel': 'Thumb / Knuckles',
      Massageball: 'Massage Ball',
      Faszienrolle: 'Foam Roller',
      Doppelball: 'Peanut Ball',
    },
    pressure: {
      Sanft: 'Gentle',
      Moderat: 'Moderate',
      Kräftig: 'Firm',
    },
    offlineExport: {
      savedOk: (mb) => `Offline HTML (${mb} MB) saved.`,
      saveFailed: 'Save failed. Please save the page via your browser menu.',
      preparing: 'Offline build is being prepared. Please try again shortly.',
      downloadFailed: (s) => `Download failed (${s}).`,
      downloadedOk: (mb) => `Offline HTML (${mb} MB) downloaded.`,
      fetchFailed: 'Could not retrieve Offline HTML.',
    },
    errorBoundary: {
      title: 'Unable to load view',
      fallbackMsg: 'An unexpected error occurred.',
      reloadBtn: 'Reload page',
    },
    pwa: {
      installBtn: 'Install App',
      installShort: 'Install',
      installAria: 'Install as a Web App on your Home Screen',
      bannerTitle: 'Install to Home Screen',
      bannerSubtitleNative:
        'Launch TriggerAtlas 3D full-screen from your home screen — ready offline anytime.',
      bannerSubtitleGuide:
        'Add a home screen shortcut for instant full-screen access.',
      installNowBtn: 'Install now',
      howToBtn: 'Add shortcut',
      dismissAria: 'Dismiss install banner',
      guideTitleIOS: 'Install on iPhone / iPad',
      guideTitleAndroid: 'Add to Android Home Screen',
      guideTitleDesktop: 'Install as Web App',
      guideStepsIOS: [
        'Tap the Share button (□↑) in the Safari toolbar.',
        'Scroll down and tap "Add to Home Screen".',
        'Tap "Add" in the top-right corner — the app icon will appear on your home screen.',
      ],
      guideStepsAndroid: [
        'Tap the menu button (⋮) in the top-right corner of Google Chrome.',
        'Select "Install app" or "Add to Home screen".',
        'Tap "Install" — the shortcut will appear right on your home screen.',
      ],
      guideStepsDesktop: [
        'Click the Install icon on the right side of your browser address bar.',
        'Confirm "Install" to launch TriggerAtlas 3D as a standalone desktop app.',
      ],
      guideIframeHint:
        'Tip: Open the app directly in your browser (outside the preview frame) to trigger the one-tap install dialog.',
      gotItBtn: 'Got it',
      offlineBanner: 'Offline Mode — App & 3D models cached locally',
      localFileTitle: 'Local Offline HTML File Detected',
      localFileDesc:
        'For security reasons, Google Chrome disables "Install app" and Home Screen shortcuts for locally opened HTML files.',
      localFileHint:
        'Open the hosted HTTPS web URL in Chrome instead and tap "Install App" — once installed, the app and both 3D models work completely offline from your Home Screen.',
      copyWebUrlBtn: 'Copy Web Link',
      copiedWebUrlBtn: 'Link copied!',
      diagHeading: 'PWA Readiness Check (Chrome)',
      diagRefreshAria: 'Re-run check',
      diagChecking: 'Checking browser requirements...',
      diagProtocolLabel: 'HTTPS Origin',
      diagProtocolOk: 'Active',
      diagProtocolLocal: 'Local file (blocked)',
      diagProtocolInsecure: 'Not HTTPS',
      diagWindowLabel: 'Top-Level Browser Tab',
      diagWindowOk: 'Direct tab',
      diagWindowIframe: 'Preview iframe (blocked)',
      diagManifestLabel: 'Web App Manifest',
      diagManifestOk: 'Loaded & valid',
      diagManifestFail: 'Unavailable',
      diagSwLabel: 'Offline Service Worker',
      diagSwOk: 'Active',
      diagSwPending: 'Initializing',
      diagSwFail: 'Unavailable',
      diagPromptLabel: 'Chrome Install Dialog',
      diagPromptReady: 'Ready (1-tap)',
      diagPromptManual: 'Use Chrome menu (⋮)',
      diagPromptBlocked: 'Blocked in this mode',
    },
  },

  ko: {
    documentTitle: 'TriggerAtlas 3D — 인터랙티브 3D 통증유발점 마사지 & 해부학',
    languageAriaLabel: '언어 선택',
    nav: {
      atlas: '신체 아틀라스',
      atlasShort: '아틀라스',
      search: '통증 검색',
      searchShort: '검색',
      bookmarks: '즐겨찾기',
      bookmarksShort: '즐겨찾기',
      bookmarksShortCount: (n) => `저장 (${n})`,
      journal: '통증 일지',
      journalShort: '일지',
      mainNavAria: '주요 탐색',
    },
    header: {
      male: '남성',
      maleShort: '남성',
      female: '여성',
      femaleShort: '여성',
      offlineHtml: '오프라인 HTML',
      offlineHtmlTitle: '오프라인 HTML 파일 다운로드',
    },
    viewport: {
      allPoints: '전체 포인트',
      allPointsTitle: '58개 통증유발점 모두 표시/숨기기',
      front: '앞면',
      back: '뒷면',
      left: '왼쪽',
      right: '오른쪽',
      resetViewAria: '화면 초기화',
      resetCameraAria: '카메라 초기화',
      showControls: '컨트롤 표시',
      hideControls: '컨트롤 숨기기',
      legendPainZone: '통증 부위',
      legendPrimaryPoint: '핵심 포인트',
      legendTriggerPoint: '추가 포인트',
      legendActive: '선택됨',
      hoverPrimaryPrefix: '핵심',
      initModel: '3D 인체 모델 초기화 중...',
      loadingMale: '남성 3D 인체 모델 준비 중...',
      loadingFemale: '여성 3D 인체 모델 준비 중...',
      embeddedOfflineHint: '내장형 3D 인체 모델 (오프라인 지원)',
      reloadBtn: '다시 불러오기',
      contextLostTitle: '3D 화면 일시 중지됨',
      contextLostDesc:
        '브라우저에서 WebGL 컨텍스트가 중단되었습니다. 계속하려면 화면을 새로고침하세요.',
      contextLostBtn: '화면 새로고침',
      webglUnavailable: '이 브라우저에서는 WebGL이 비활성화되어 있거나 지원되지 않습니다.',
      webglStartFailed: (d) => `이 기기에서 WebGL을 시작할 수 없습니다 (${d}).`,
      webglContextLost: (v, g) => `WebGL 컨텍스트 손실 (${v} · ${g}).`,
      webglContextInterrupted: (v, g) =>
        `WebGL 컨텍스트 중단 (${v} · ${g}).`,
      webglInvalidSize: (w, h, v) =>
        `3D 영역 크기 오류 (${w}×${h} px · ${v}).`,
      webglErrorCode: (c, v, g) => `WebGL 그래픽 오류 0x${c} (${v} · ${g}).`,
      webglRenderError: (m, v, g) => `3D 렌더링 오류: ${m} (${v} · ${g}).`,
      webglModelError: (m) => `3D 인체 모델을 불러오지 못했습니다 (${m}).`,
    },
    sheet: {
      searchTitle: '통증 및 근육 검색',
      searchSubtitle: '증상이나 의학 용어로 찾기',
      bookmarksTitle: '저장된 통증유발점',
      bookmarksSubtitle: (n) => `기기에 ${n}개 저장됨`,
      journalTitle: '통증 일지',
      journalSubtitle: (n) => `${n}회 케어 기록됨`,
      regionSubtitle: (m, c) => `${m} · 유발점 ${c}개`,
      defaultTitle: '신체에서 통증 부위를 탭하세요',
      defaultSubtitle: '위로 밀어 전체 부위 목록 보기',
    },
    panel: {
      backToRegion: (t) => `${t}(으)로 돌아가기`,
      backToOverview: '전체 보기로 돌아가기',
      saved: '저장됨',
      save: '저장',
      pressureLabel: '압력',
      recommendedLabel: '권장',
      palpationHeading: '내 몸에서 정확히 찾는 법',
      anatomyLocationLabel: '해부학적 위치',
      tabMassage: '마사지 & 타이머',
      tabStretch: '마무리 스트레칭',
      referredPainHeading: '연관통 패턴 (Referred Pain)',
      massageStepsHeading: '단계별 셀프 마사지 방법',
      holdDurationLabel: '유지 시간',
      stretchExecutionHeading: '마사지 후 스트레칭 실행',
      breathingTipHeading: '호흡 팁',
      clearSelection: '선택 해제',
      associatedPointsHeading: '관련 통증유발점',
      primaryPointsHeading: '가장 유력한 핵심 포인트',
      secondaryPointsHeading: '기타 가능한 포인트',
      matchesCount: (n) => `${n}개 지점`,
      selectMarkerHint:
        '3D 인체의 마커를 탭하거나 아래 목록에서 직접 선택하세요:',
      primaryPointsHint:
        '3D 모델의 골드 마커는 트래블 & 시몬스 기준 가장 흔한 원인 지점입니다:',
      removeBookmarkAria: '즐겨찾기에서 제거',
      addBookmarkAria: '즐겨찾기에 추가',
      typicalCausesHeading: '주요 원인',
      welcomeHeading: '3D 모델에서 통증 부위를 선택하세요',
      welcomeDesc:
        '3D 홀로그램 모델을 자유롭게 회전하며 아픈 부위를 직접 탭하세요. 해당 통증 구역과 핵심 유발점이 즉시 표시되며, “전체 포인트”로 58개 지점을 한 번에 볼 수 있습니다.',
      allRegionsHeading: '전체 26개 통증 부위 바로가기',
      pointsShort: (n) => `${n}개`,
      searchHeading: '통증 및 근육 검색',
      searchDesc:
        '증상, 한국어 근육명, 포인트 코드 또는 라틴어 해부학 명칭으로 검색하세요.',
      searchPlaceholder: '예: 턱, 두통, 이상근, 장경인대, 발뒤꿈치...',
      searchRegionsCount: (n) => `통증 부위 (${n})`,
      searchPointsCount: (n) => `통증유발점 (${n})`,
      searchEmpty: '일치하는 통증 부위나 근육이 없습니다.',
      bookmarksHeading: '저장된 통증유발점',
      bookmarksDesc:
        '이 기기에 로컬로 저장되어 계정 없이 언제든 확인할 수 있습니다.',
      bookmarksEmptyTitle: '저장된 통증유발점이 없습니다',
      bookmarksEmptyDesc:
        '3D 모델에서 지점을 선택한 뒤 “저장” 버튼을 눌러보세요.',
      bookmarkNotePlaceholder: '개인 메모 추가...',
      journalHeading: '통증 일지',
      journalDesc: '마사지 시간과 전후 통증 변화가 기기에 저장됩니다.',
      addEntryBtn: '기록 추가',
      journalEmptyTitle: '기록된 케어 내역이 없습니다',
      journalEmptyDesc:
        '3D 모델에서 마사지를 진행하고 전후 통증 점수를 기록해 보세요.',
      sideLeft: '왼쪽',
      sideRight: '오른쪽',
      sideBilateral: '양쪽',
      deleteEntryAria: '기록 삭제',
      painRange: (b, a) => `통증: ${b}/10 → ${a}/10`,
      reliefDelta: (d) => `−${d} 완화`,
      logModalTitle: '케어 기록 저장',
      closeAria: '닫기',
      painBeforeLabel: '마사지 전 통증',
      painAfterLabel: '마사지 후 통증',
      sideLabel: '부위 방향',
      durationSecLabel: '시간 (초)',
      notesOptionalLabel: '메모 (선택)',
      notesPlaceholder: '예: 뭉친 지점이 뚜렷하게 느껴졌고 스트레칭 후 편안함...',
      cancelBtn: '취소',
      saveEntryBtn: '기록 저장',
    },
    timer: {
      title: '마사지 타이머',
      bilateralHint: '절반 경과 시 반대쪽 교대 알림음 제공',
      unilateralHint: '일정하고 차분한 지압 압력 유지',
      unmuteAria: '알림음 켜기',
      muteAria: '알림음 끄기',
      unmuteTitle: '소리 켜기',
      muteTitle: '음소거',
      pause: '일시정지',
      restart: '다시 시작',
      start: '시작',
      resetAria: '타이머 초기화',
      resetTitle: '초기화',
      completedMsg:
        '지압 단계 완료 — 이제 부드럽게 쓸어주거나 스트레칭하세요.',
      toJournalBtn: '일지에 기록',
      logTreatmentLink: '통증 일지에 이번 케어 기록하기',
    },
    tools: {
      'Daumen / Fingerknöchel': '엄지 / 손가락 관절',
      Massageball: '마사지볼',
      Faszienrolle: '폼롤러',
      Doppelball: '땅콩볼 (더블볼)',
    },
    pressure: {
      Sanft: '부드럽게',
      Moderat: '중간 압력',
      Kräftig: '깊은 압력',
    },
    offlineExport: {
      savedOk: (mb) => `오프라인 HTML (${mb} MB) 저장 완료.`,
      saveFailed: '저장에 실패했습니다. 브라우저 메뉴에서 페이지를 저장하세요.',
      preparing: '오프라인 빌드를 준비 중입니다. 잠시 후 다시 시도하세요.',
      downloadFailed: (s) => `다운로드 실패 (${s}).`,
      downloadedOk: (mb) => `오프라인 HTML (${mb} MB) 다운로드 완료.`,
      fetchFailed: '오프라인 HTML을 가져올 수 없습니다.',
    },
    errorBoundary: {
      title: '화면을 불러올 수 없습니다',
      fallbackMsg: '예기치 않은 오류가 발생했습니다.',
      reloadBtn: '페이지 새로고침',
    },
    pwa: {
      installBtn: '앱 설치',
      installShort: '설치',
      installAria: '홈 화면에 웹 앱으로 설치',
      bannerTitle: '홈 화면에 앱으로 설치',
      bannerSubtitleNative:
        '홈 화면 아이콘에서 전체 화면 앱처럼 바로 실행하고 오프라인에서도 사용하세요.',
      bannerSubtitleGuide:
        '홈 화면에 바로가기를 만들어 앱처럼 빠르게 실행할 수 있습니다.',
      installNowBtn: '지금 설치',
      howToBtn: '바로가기 만들기',
      dismissAria: '설치 안내 닫기',
      guideTitleIOS: 'iPhone / iPad에 설치하기',
      guideTitleAndroid: 'Android 홈 화면에 추가하기',
      guideTitleDesktop: '웹 앱으로 설치하기',
      guideStepsIOS: [
        'Safari 도구 막대에서 공유 버튼(□↑)을 탭하세요.',
        '아래로 스크롤하여 “홈 화면에 추가”를 선택하세요.',
        '오른쪽 상단의 “추가”를 탭하면 홈 화면에 바로가기가 생성됩니다.',
      ],
      guideStepsAndroid: [
        'Chrome 오른쪽 상단의 메뉴 버튼(⋮)을 탭하세요.',
        '“앱 설치” 또는 “홈 화면에 추가”를 선택하세요.',
        '“설치”를 누르면 홈 화면에 앱 아이콘이 바로 추가됩니다.',
      ],
      guideStepsDesktop: [
        '브라우저 주소창 오른쪽의 설치 아이콘을 클릭하세요.',
        '“설치”를 눌러 TriggerAtlas 3D를 독립 앱으로 실행하세요.',
      ],
      guideIframeHint:
        '안내: 미리보기 창이 아닌 브라우저에서 앱 주소를 직접 열면 원탭 설치 창이 표시됩니다.',
      gotItBtn: '확인',
      offlineBanner: '오프라인 모드 — 앱 및 3D 모델이 로컬에 저장됨',
      localFileTitle: '로컬 오프라인 HTML 파일 감지됨',
      localFileDesc:
        '보안 정책상 Google Chrome은 기기에 저장된 로컬 HTML 파일에서 “앱 설치” 및 홈 화면 바로가기를 차단합니다.',
      localFileHint:
        '대신 Chrome에서 HTTPS 웹 주소를 열고 “앱 설치”를 누르세요. 한 번 설치하면 두 3D 모델이 캐시되어 홈 화면에서 완전 오프라인으로 실행됩니다.',
      copyWebUrlBtn: '웹 링크 복사',
      copiedWebUrlBtn: '복사됨!',
      diagHeading: 'PWA 설치 상태 점검 (Chrome)',
      diagRefreshAria: '다시 점검',
      diagChecking: '브라우저 조건 확인 중...',
      diagProtocolLabel: 'HTTPS 주소',
      diagProtocolOk: '정상',
      diagProtocolLocal: '로컬 파일 (차단됨)',
      diagProtocolInsecure: 'HTTPS 아님',
      diagWindowLabel: '독립 브라우저 탭',
      diagWindowOk: '직접 열림',
      diagWindowIframe: '미리보기 프레임 (차단됨)',
      diagManifestLabel: '웹 앱 매니페스트',
      diagManifestOk: '정상 로드됨',
      diagManifestFail: '불러올 수 없음',
      diagSwLabel: '오프라인 서비스 워커',
      diagSwOk: '활성',
      diagSwPending: '초기화 중',
      diagSwFail: '사용 불가',
      diagPromptLabel: 'Chrome 설치 대화상자',
      diagPromptReady: '즉시 설치 가능',
      diagPromptManual: 'Chrome 메뉴(⋮) 사용',
      diagPromptBlocked: '현재 모드에서 차단됨',
    },
  },

  ru: {
    documentTitle: 'TriggerAtlas 3D — Интерактивный 3D-атлас триггерных точек',
    languageAriaLabel: 'Выбрать язык',
    nav: {
      atlas: 'Атлас тела',
      atlasShort: 'Атлас',
      search: 'Поиск боли',
      searchShort: 'Поиск',
      bookmarks: 'Избранное',
      bookmarksShort: 'Избранное',
      bookmarksShortCount: (n) => `Сохр. (${n})`,
      journal: 'Дневник боли',
      journalShort: 'Дневник',
      mainNavAria: 'Основная навигация',
    },
    header: {
      male: 'Мужчина',
      maleShort: 'Муж.',
      female: 'Женщина',
      femaleShort: 'Жен.',
      offlineHtml: 'Офлайн-HTML',
      offlineHtmlTitle: 'Скачать автономный Офлайн-HTML',
    },
    viewport: {
      allPoints: 'Все точки',
      allPointsTitle: 'Показать или скрыть все 58 триггерных точек',
      front: 'Спереди',
      back: 'Сзади',
      left: 'Слева',
      right: 'Справа',
      resetViewAria: 'Сбросить вид',
      resetCameraAria: 'Сбросить камеру',
      showControls: 'Показать панель',
      hideControls: 'Скрыть панель',
      legendPainZone: 'Зона боли',
      legendPrimaryPoint: 'Основная',
      legendTriggerPoint: 'Дополнительная',
      legendActive: 'Активна',
      hoverPrimaryPrefix: 'Основная',
      initModel: 'Инициализация 3D-модели тела...',
      loadingMale: 'Подготовка мужской 3D-модели...',
      loadingFemale: 'Подготовка женской 3D-модели...',
      embeddedOfflineHint: 'Встроенная 3D-модель тела (работает офлайн)',
      reloadBtn: 'Обновить',
      contextLostTitle: '3D-вид приостановлен',
      contextLostDesc:
        'Браузер прервал контекст WebGL. Обновите страницу, чтобы продолжить.',
      contextLostBtn: 'Обновить вид',
      webglUnavailable: 'WebGL отключён или недоступен в этом браузере.',
      webglStartFailed: (d) =>
        `Не удалось запустить WebGL на этом устройстве (${d}).`,
      webglContextLost: (v, g) => `Контекст WebGL потерян (${v} · ${g}).`,
      webglContextInterrupted: (v, g) =>
        `Контекст WebGL прерван (${v} · ${g}).`,
      webglInvalidSize: (w, h, v) =>
        `Некорректный размер 3D-области (${w}×${h} px · ${v}).`,
      webglErrorCode: (c, v, g) => `Ошибка графики WebGL 0x${c} (${v} · ${g}).`,
      webglRenderError: (m, v, g) => `Ошибка 3D-рендера: ${m} (${v} · ${g}).`,
      webglModelError: (m) => `Не удалось загрузить 3D-модель тела (${m}).`,
    },
    sheet: {
      searchTitle: 'Поиск боли и мышц',
      searchSubtitle: 'Найдите симптомы или термины',
      bookmarksTitle: 'Сохранённые точки',
      bookmarksSubtitle: (n) => `Сохранено локально: ${n}`,
      journalTitle: 'Дневник боли',
      journalSubtitle: (n) => `Записано сеансов: ${n}`,
      regionSubtitle: (m, c) => `${m} · точек: ${c}`,
      defaultTitle: 'Нажмите на область боли на теле',
      defaultSubtitle: 'Потяните вверх для списка зон',
    },
    panel: {
      backToRegion: (t) => `Назад: ${t}`,
      backToOverview: 'Назад к обзору',
      saved: 'Сохранено',
      save: 'Сохранить',
      pressureLabel: 'Нажим',
      recommendedLabel: 'Рекомендуется',
      palpationHeading: 'Как найти эту точку на своём теле',
      anatomyLocationLabel: 'Анатомическое расположение',
      tabMassage: 'Массаж и таймер',
      tabStretch: 'Растяжка после',
      referredPainHeading: 'Зона отражённой боли (Referred Pain)',
      massageStepsHeading: 'Пошаговая техника самомассажа',
      holdDurationLabel: 'Удержание',
      stretchExecutionHeading: 'Выполнение растяжки после массажа',
      breathingTipHeading: 'Рекомендация по дыханию',
      clearSelection: 'Снять выбор',
      associatedPointsHeading: 'Связанные триггерные точки',
      primaryPointsHeading: 'Наиболее вероятные основные точки',
      secondaryPointsHeading: 'Другие возможные точки',
      matchesCount: (n) => `Найдено: ${n}`,
      selectMarkerHint:
        'Нажмите на маркер на 3D-модели или выберите точку из списка:',
      primaryPointsHint:
        'Золотые маркеры на 3D-модели — наиболее частые источники боли по Трэвелл и Симонсу:',
      removeBookmarkAria: 'Удалить из избранного',
      addBookmarkAria: 'Добавить в избранное',
      typicalCausesHeading: 'Частые причины',
      welcomeHeading: 'Нажмите на область боли на 3D-модели',
      welcomeDesc:
        'Свободно вращайте 3D-голограмму и нажимайте прямо на болезненную область. Зона боли и нужные триггерные точки появятся сразу — а кнопка «Все точки» покажет все 58 точек.',
      allRegionsHeading: 'Все 26 областей боли',
      pointsShort: (n) => `${n} тчк.`,
      searchHeading: 'Поиск боли и мышц',
      searchDesc:
        'Ищите по симптомам, названиям мышц, кодам точек или латинским терминам.',
      searchPlaceholder: 'напр. челюсть, головная боль, грушевидная, пятка...',
      searchRegionsCount: (n) => `Области боли (${n})`,
      searchPointsCount: (n) => `Триггерные точки (${n})`,
      searchEmpty: 'Подходящие области боли или мышцы не найдены.',
      bookmarksHeading: 'Сохранённые триггерные точки',
      bookmarksDesc:
        'Хранятся локально на устройстве — доступны всегда без регистрации.',
      bookmarksEmptyTitle: 'Нет сохранённых точек',
      bookmarksEmptyDesc:
        'Выберите точку на 3D-модели и нажмите «Сохранить».',
      bookmarkNotePlaceholder: 'Добавить личную заметку...',
      journalHeading: 'Дневник боли',
      journalDesc:
        'Сеансы, длительность нажатия и динамика боли сохраняются локально.',
      addEntryBtn: 'Запись',
      journalEmptyTitle: 'Сеансы пока не записаны',
      journalEmptyDesc:
        'Проведите массаж по 3D-модели и отметьте уровень боли до и после.',
      sideLeft: 'Слева',
      sideRight: 'Справа',
      sideBilateral: 'С обеих сторон',
      deleteEntryAria: 'Удалить запись',
      painRange: (b, a) => `Боль: ${b}/10 → ${a}/10`,
      reliefDelta: (d) => `−${d} облегчение`,
      logModalTitle: 'Записать сеанс массажа',
      closeAria: 'Закрыть',
      painBeforeLabel: 'Боль до массажа',
      painAfterLabel: 'Боль после массажа',
      sideLabel: 'Сторона',
      durationSecLabel: 'Длительность (сек.)',
      notesOptionalLabel: 'Заметка (необязательно)',
      notesPlaceholder:
        'напр. Уплотнение хорошо ощущалось, после растяжки стало легче...',
      cancelBtn: 'Отмена',
      saveEntryBtn: 'Сохранить запись',
    },
    timer: {
      title: 'Таймер массажа',
      bilateralHint: 'С сигналом на половине времени для смены стороны',
      unilateralHint: 'Равномерное, спокойное точечное давление',
      unmuteAria: 'Включить звук таймера',
      muteAria: 'Выключить звук таймера',
      unmuteTitle: 'Включить звук',
      muteTitle: 'Без звука',
      pause: 'Пауза',
      restart: 'Заново',
      start: 'Старт',
      resetAria: 'Сбросить таймер',
      resetTitle: 'Сброс',
      completedMsg:
        'Фаза давления завершена — мягко погладьте мышцу и выполните растяжку.',
      toJournalBtn: 'В дневник',
      logTreatmentLink: 'Записать процедуру в дневник боли',
    },
    tools: {
      'Daumen / Fingerknöchel': 'Большой палец / костяшки',
      Massageball: 'Массажный мяч',
      Faszienrolle: 'Массажный ролл',
      Doppelball: 'Двойной мяч (арахис)',
    },
    pressure: {
      Sanft: 'Мягкое',
      Moderat: 'Умеренное',
      Kräftig: 'Глубокое',
    },
    offlineExport: {
      savedOk: (mb) => `Офлайн-HTML (${mb} МБ) сохранён.`,
      saveFailed:
        'Не удалось сохранить. Сохраните страницу через меню браузера.',
      preparing:
        'Офлайн-сборка ещё готовится. Пожалуйста, попробуйте чуть позже.',
      downloadFailed: (s) => `Ошибка загрузки (${s}).`,
      downloadedOk: (mb) => `Офлайн-HTML (${mb} МБ) скачан.`,
      fetchFailed: 'Не удалось получить Офлайн-HTML.',
    },
    errorBoundary: {
      title: 'Не удалось загрузить экран',
      fallbackMsg: 'Произошла непредвиденная ошибка.',
      reloadBtn: 'Обновить страницу',
    },
    pwa: {
      installBtn: 'Установить',
      installShort: 'Устан.',
      installAria: 'Установить как веб-приложение на главный экран',
      bannerTitle: 'Установить на главный экран',
      bannerSubtitleNative:
        'Запускайте TriggerAtlas 3D на весь экран с иконки — работает и офлайн.',
      bannerSubtitleGuide:
        'Создайте ярлык на главном экране для мгновенного запуска.',
      installNowBtn: 'Установить',
      howToBtn: 'Создать ярлык',
      dismissAria: 'Скрыть баннер установки',
      guideTitleIOS: 'Установка на iPhone / iPad',
      guideTitleAndroid: 'Ярлык на главном экране Android',
      guideTitleDesktop: 'Установка веб-приложения',
      guideStepsIOS: [
        'Нажмите кнопку «Поделиться» (□↑) на панели Safari.',
        'Прокрутите вниз и выберите «На экран „Домой“».',
        'Нажмите «Добавить» — ярлык сразу появится на главном экране.',
      ],
      guideStepsAndroid: [
        'Нажмите на меню (⋮) в правом верхнем углу Google Chrome.',
        'Выберите «Установить приложение» или «Добавить на главный экран».',
        'Подтвердите установку — иконка сразу появится на рабочем столе.',
      ],
      guideStepsDesktop: [
        'Нажмите значок установки в правой части адресной строки браузера.',
        'Подтвердите «Установить», чтобы запускать TriggerAtlas 3D как отдельное приложение.',
      ],
      guideIframeHint:
        'Совет: откройте приложение напрямую в браузере (не во встроенном окне предпросмотра), чтобы появился диалог быстрой установки.',
      gotItBtn: 'Понятно',
      offlineBanner: 'Офлайн-режим — приложение и 3D-модели готовы локально',
      localFileTitle: 'Открыт локальный Офлайн-HTML файл',
      localFileDesc:
        'Из соображений безопасности Google Chrome отключает «Установить приложение» и создание ярлыков на главном экране для локальных HTML-файлов.',
      localFileHint:
        'Откройте вместо этого веб-адрес HTTPS в Chrome и нажмите «Установить» — после этого приложение вместе с 3D-моделями будет запускаться с главного экрана полностью офлайн.',
      copyWebUrlBtn: 'Копировать ссылку',
      copiedWebUrlBtn: 'Ссылка скопирована!',
      diagHeading: 'Проверка PWA (Chrome)',
      diagRefreshAria: 'Обновить проверку',
      diagChecking: 'Проверка условий браузера...',
      diagProtocolLabel: 'HTTPS-адрес',
      diagProtocolOk: 'Активно',
      diagProtocolLocal: 'Локальный файл (блок.)',
      diagProtocolInsecure: 'Нет HTTPS',
      diagWindowLabel: 'Отдельная вкладка',
      diagWindowOk: 'Открыто напрямую',
      diagWindowIframe: 'Окно предпросмотра (блок.)',
      diagManifestLabel: 'Манифест веб-приложения',
      diagManifestOk: 'Загружен',
      diagManifestFail: 'Недоступен',
      diagSwLabel: 'Офлайн Service Worker',
      diagSwOk: 'Активен',
      diagSwPending: 'Инициализация',
      diagSwFail: 'Недоступен',
      diagPromptLabel: 'Диалог установки Chrome',
      diagPromptReady: 'Готов (1 клик)',
      diagPromptManual: 'Через меню Chrome (⋮)',
      diagPromptBlocked: 'Заблокирован в этом режиме',
    },
  },

  cs: {
    documentTitle: 'TriggerAtlas 3D — Interaktivní masáž spoušťových bodů a anatomie',
    languageAriaLabel: 'Vybrat jazyk',
    nav: {
      atlas: 'Atlas těla',
      atlasShort: 'Atlas',
      search: 'Hledání bolesti',
      searchShort: 'Hledat',
      bookmarks: 'Uložené',
      bookmarksShort: 'Uložené',
      bookmarksShortCount: (n) => `Uložené (${n})`,
      journal: 'Deník bolesti',
      journalShort: 'Deník',
      mainNavAria: 'Hlavní navigace',
    },
    header: {
      male: 'Muž',
      maleShort: 'Muž',
      female: 'Žena',
      femaleShort: 'Žena',
      offlineHtml: 'Offline HTML',
      offlineHtmlTitle: 'Stáhnout jako samostatný offline HTML soubor',
    },
    viewport: {
      allPoints: 'Všechny body',
      allPointsTitle: 'Zobrazit nebo skrýt všech 58 spoušťových bodů',
      front: 'Zepředu',
      back: 'Zezadu',
      left: 'Zleva',
      right: 'Zprava',
      resetViewAria: 'Obnovit pohled',
      resetCameraAria: 'Obnovit kameru',
      showControls: 'Zobrazit ovládání',
      hideControls: 'Skrýt ovládání',
      legendPainZone: 'Zóna bolesti',
      legendPrimaryPoint: 'Hlavní bod',
      legendTriggerPoint: 'Další bod',
      legendActive: 'Aktivní',
      hoverPrimaryPrefix: 'Hlavní',
      initModel: 'Inicializace 3D modelu těla...',
      loadingMale: 'Příprava mužského 3D modelu těla...',
      loadingFemale: 'Příprava ženského 3D modelu těla...',
      embeddedOfflineHint: 'Vestavěný 3D model těla (funkční offline)',
      reloadBtn: 'Načíst znovu',
      contextLostTitle: '3D zobrazení pozastaveno',
      contextLostDesc:
        'Prohlížeč přerušil kontext WebGL. Pro pokračování prosím obnovte zobrazení.',
      contextLostBtn: 'Obnovit zobrazení',
      webglUnavailable: 'WebGL je v tomto prohlížeči zakázáno nebo není dostupné.',
      webglStartFailed: (d) =>
        `Na tomto zařízení se nepodařilo spustit WebGL (${d}).`,
      webglContextLost: (v, g) => `Kontext WebGL byl ztracen (${v} · ${g}).`,
      webglContextInterrupted: (v, g) =>
        `Kontext WebGL byl přerušen (${v} · ${g}).`,
      webglInvalidSize: (w, h, v) =>
        `Neplatná velikost 3D plochy (${w}×${h} px · ${v}).`,
      webglErrorCode: (c, v, g) => `Grafická chyba WebGL 0x${c} (${v} · ${g}).`,
      webglRenderError: (m, v, g) => `Chyba 3D vykreslování: ${m} (${v} · ${g}).`,
      webglModelError: (m) => `Nepodařilo se načíst 3D model těla (${m}).`,
    },
    sheet: {
      searchTitle: 'Hledání bolesti a svalů',
      searchSubtitle: 'Najděte příznaky nebo odborné názvy',
      bookmarksTitle: 'Uložené spoušťové body',
      bookmarksSubtitle: (n) => `${n} uloženo v zařízení`,
      journalTitle: 'Deník bolesti',
      journalSubtitle: (n) => `Zaznamenáno ošetření: ${n}`,
      regionSubtitle: (m, c) => `${m} · ${c} spoušťových bodů`,
      defaultTitle: 'Klepněte na bolestivou oblast na těle',
      defaultSubtitle: 'Vytáhněte nahoru pro seznam oblastí',
    },
    panel: {
      backToRegion: (t) => `Zpět na: ${t}`,
      backToOverview: 'Zpět na přehled',
      saved: 'Uloženo',
      save: 'Uložit',
      pressureLabel: 'Tlak',
      recommendedLabel: 'Doporučeno',
      palpationHeading: 'Jak bod najdete na vlastním těle',
      anatomyLocationLabel: 'Anatomická poloha',
      tabMassage: 'Masáž a časovač',
      tabStretch: 'Protažení poté',
      referredPainHeading: 'Vyzařování bolesti (Referred Pain)',
      massageStepsHeading: 'Postup masáže krok za krokem',
      holdDurationLabel: 'Doba výdrže',
      stretchExecutionHeading: 'Provedení po masáži',
      breathingTipHeading: 'Tip k dýchání',
      clearSelection: 'Zrušit výběr',
      associatedPointsHeading: 'Související spoušťové body',
      primaryPointsHeading: 'Nejpravděpodobnější hlavní body',
      secondaryPointsHeading: 'Další možné body',
      matchesCount: (n) => `Výsledků: ${n}`,
      selectMarkerHint:
        'Klepněte na bod na 3D modelu těla nebo vyberte přímo ze seznamu:',
      primaryPointsHint:
        'Zlaté značky na 3D modelu označují nejčastější zdroje bolesti podle Travellové a Simonse:',
      removeBookmarkAria: 'Odebrat z uložených',
      addBookmarkAria: 'Přidat do uložených',
      typicalCausesHeading: 'Časté spouštěče',
      welcomeHeading: 'Klepněte na bolestivou oblast na 3D modelu',
      welcomeDesc:
        'Volně otáčejte 3D hologramem a klepněte přímo na místo bolesti. Příslušná zóna bolesti a její spoušťové body se zobrazí okamžitě — tlačítkem „Všechny body“ kdykoli zobrazíte všech 58 bodů.',
      allRegionsHeading: 'Přímý výběr všech 26 oblastí bolesti',
      pointsShort: (n) => `${n} b.`,
      searchHeading: 'Hledání bolesti a svalů',
      searchDesc:
        'Hledejte podle příznaků, názvů svalů, kódů bodů nebo latinských termínů.',
      searchPlaceholder: 'např. čelist, bolest hlavy, M. piriformis, IT-band, pata...',
      searchRegionsCount: (n) => `Oblasti bolesti (${n})`,
      searchPointsCount: (n) => `Spoušťové body (${n})`,
      searchEmpty: 'Nebyly nalezeny žádné odpovídající oblasti ani svaly.',
      bookmarksHeading: 'Uložené spoušťové body',
      bookmarksDesc:
        'Uloženo lokálně v tomto zařízení — kdykoli dostupné bez účtu.',
      bookmarksEmptyTitle: 'Zatím žádné uložené spoušťové body',
      bookmarksEmptyDesc:
        'Vyberte bod na 3D modelu a klepněte na „Uložit“.',
      bookmarkNotePlaceholder: 'Přidat vlastní poznámku...',
      journalHeading: 'Deník bolesti',
      journalDesc:
        'Ošetření, doba tlaku a vývoj bolesti uložené lokálně v zařízení.',
      addEntryBtn: 'Záznam',
      journalEmptyTitle: 'Zatím žádná zaznamenaná ošetření',
      journalEmptyDesc:
        'Spusťte masáž na 3D modelu a zaznamenejte intenzitu bolesti před ošetřením a po něm.',
      sideLeft: 'Vlevo',
      sideRight: 'Vpravo',
      sideBilateral: 'Oboustranně',
      deleteEntryAria: 'Smazat záznam',
      painRange: (b, a) => `Bolest: ${b}/10 → ${a}/10`,
      reliefDelta: (d) => `−${d} úleva`,
      logModalTitle: 'Zaznamenat ošetření',
      closeAria: 'Zavřít',
      painBeforeLabel: 'Bolest před masáží',
      painAfterLabel: 'Bolest po masáži',
      sideLabel: 'Strana',
      durationSecLabel: 'Doba (s)',
      notesOptionalLabel: 'Poznámka (volitelné)',
      notesPlaceholder:
        'např. tlakový bod jasně citlivý, následné protažení příjemné...',
      cancelBtn: 'Zrušit',
      saveEntryBtn: 'Uložit záznam',
    },
    timer: {
      title: 'Časovač masáže',
      bilateralHint: 'Se signálem v polovině pro výměnu stran',
      unilateralHint: 'Rovnoměrný, klidný akupresurní tlak',
      unmuteAria: 'Zapnout zvukový signál',
      muteAria: 'Ztlumit zvukový signál',
      unmuteTitle: 'Zapnout zvuk',
      muteTitle: 'Ztlumit zvuk',
      pause: 'Pauza',
      restart: 'Spustit znovu',
      start: 'Start',
      resetAria: 'Vynulovat časovač',
      resetTitle: 'Resetovat',
      completedMsg:
        'Fáze tlaku dokončena — nyní sval jemně uvolněte nebo protáhněte.',
      toJournalBtn: 'Do deníku',
      logTreatmentLink: 'Zapsat ošetření do deníku bolesti',
    },
    tools: {
      'Daumen / Fingerknöchel': 'Palec / klouby prstů',
      Massageball: 'Masážní míček',
      Faszienrolle: 'Masážní válec',
      Doppelball: 'Dvojmíček (arašíd)',
    },
    pressure: {
      Sanft: 'Jemný',
      Moderat: 'Střední',
      Kräftig: 'Hluboký',
    },
    offlineExport: {
      savedOk: (mb) => `Offline HTML (${mb} MB) uloženo.`,
      saveFailed:
        'Uložení selhalo. Uložte prosím stránku přes nabídku prohlížeče.',
      preparing:
        'Offline verze se právě připravuje. Zkuste to prosím za chvíli znovu.',
      downloadFailed: (s) => `Stažení selhalo (${s}).`,
      downloadedOk: (mb) => `Offline HTML (${mb} MB) staženo.`,
      fetchFailed: 'Offline HTML se nepodařilo načíst.',
    },
    errorBoundary: {
      title: 'Zobrazení se nepodařilo načíst',
      fallbackMsg: 'Došlo k neočekávané chybě.',
      reloadBtn: 'Obnovit stránku',
    },
    pwa: {
      installBtn: 'Nainstalovat aplikaci',
      installShort: 'Aplikace',
      installAria: 'Nainstalovat jako webovou aplikaci na plochu',
      bannerTitle: 'Nainstalovat na plochu',
      bannerSubtitleNative:
        'Spouštějte TriggerAtlas 3D přes celou obrazovku přímo z plochy — funguje i offline.',
      bannerSubtitleGuide:
        'Vytvořte si zástupce na ploše pro okamžité spuštění na celou obrazovku.',
      installNowBtn: 'Nainstalovat',
      howToBtn: 'Vytvořit zástupce',
      dismissAria: 'Zavřít nabídku instalace',
      guideTitleIOS: 'Instalace na iPhone / iPad',
      guideTitleAndroid: 'Přidat na plochu v Androidu',
      guideTitleDesktop: 'Nainstalovat webovou aplikaci',
      guideStepsIOS: [
        'Klepněte v Safari na ikonu Sdílet (□↑) na spodní liště.',
        'Posuňte se dolů a klepněte na „Přidat na plochu“.',
        'Potvrďte klepnutím na „Přidat“ — ikona se hned objeví na ploše.',
      ],
      guideStepsAndroid: [
        'Klepněte vpravo nahoře v Google Chrome na ikonu nabídky (⋮).',
        'Zvolte „Nainstalovat aplikaci“ nebo „Přidat na plochu“.',
        'Potvrďte klepnutím na „Nainstalovat“ — ikona se objeví přímo na vaší ploše.',
      ],
      guideStepsDesktop: [
        'Klikněte vpravo v adresním řádku prohlížeče na ikonu instalace.',
        'Potvrďte „Nainstalovat“, abyste mohli TriggerAtlas 3D spouštět jako samostatnou aplikaci.',
      ],
      guideIframeHint:
        'Tip: Otevřete aplikaci přímo v prohlížeči (ne ve vloženém náhledu), aby se zobrazil rychlý dialog pro instalaci.',
      gotItBtn: 'Rozumím',
      offlineBanner: 'Offline režim — aplikace i 3D modely jsou dostupné lokálně',
      localFileTitle: 'Otevřen lokální Offline HTML soubor',
      localFileDesc:
        'Google Chrome z bezpečnostních důvodů blokuje „Nainstalovat aplikaci“ i přidání na plochu u lokálně uložených HTML souborů.',
      localFileHint:
        'Otevřete raději publikovanou HTTPS adresu v Chrome a klepněte na „Nainstalovat aplikaci“ — poté aplikace včetně obou 3D modelů poběží z plochy zcela offline.',
      copyWebUrlBtn: 'Kopírovat webový odkaz',
      copiedWebUrlBtn: 'Odkaz zkopírován!',
      diagHeading: 'Kontrola PWA (Chrome)',
      diagRefreshAria: 'Obnovit kontrolu',
      diagChecking: 'Kontroluji podmínky prohlížeče...',
      diagProtocolLabel: 'Adresa HTTPS',
      diagProtocolOk: 'Aktivní',
      diagProtocolLocal: 'Lokální soubor (blokováno)',
      diagProtocolInsecure: 'Bez HTTPS',
      diagWindowLabel: 'Samostatné okno prohlížeče',
      diagWindowOk: 'Otevřeno přímo',
      diagWindowIframe: 'Náhledový rámec (blokováno)',
      diagManifestLabel: 'Manifest webové aplikace',
      diagManifestOk: 'Platně načten',
      diagManifestFail: 'Nelze načíst',
      diagSwLabel: 'Offline Service Worker',
      diagSwOk: 'Aktivní',
      diagSwPending: 'Inicializuje se',
      diagSwFail: 'Nedostupný',
      diagPromptLabel: 'Instalační dialog Chrome',
      diagPromptReady: 'Připraven (1 klepnutí)',
      diagPromptManual: 'Přes nabídku Chrome (⋮)',
      diagPromptBlocked: 'V tomto režimu blokováno',
    },
  },
};
