import { EXTRA_PAIN_REGIONS, EXTRA_TRIGGER_POINTS } from './extraTriggerPoints';

export type BodyGender = 'male' | 'female';
export type BodySurfaceMode = 'skin' | 'holo';
export type CameraPreset = 'front' | 'back' | 'left' | 'right' | 'reset';

export interface Vec3Tuple {
  x: number;
  y: number;
  z: number;
}

export interface StretchExercise {
  title: string;
  targetMuscle: string;
  durationSec: number;
  steps: string[];
  breathingTip: string;
}

export interface TriggerPoint {
  id: string;
  code: string;
  muscleGerman: string;
  muscleLatin: string;
  regionIds: string[];
  bilateral: boolean;
  /** Exact base mesh names inside open-anatomy-3d GLB (automatically matched with _l/_r) */
  glbMuscleMeshes: string[];
  anatomyLocation: string;
  palpationCue: string;
  referredPainDescription: string;
  symptoms: string[];
  tool: 'Daumen / Fingerknöchel' | 'Massageball' | 'Faszienrolle' | 'Doppelball';
  pressureLevel: 'Sanft' | 'Moderat' | 'Kräftig';
  recommendedDurationSec: number;
  massageSteps: string[];
  stretch: StretchExercise;
  /** Anatomical reference point on anatomical left (+X) side of Dan Ulrich male GLB (height 0..1.690m) */
  posMale: Vec3Tuple;
  /** Anatomical reference point on anatomical left (+X) side of Dan Ulrich female GLB (height 0..1.639m) */
  posFemale: Vec3Tuple;
  /** Outward surface direction for exact raycast snapping onto real 3D mesh surface (for +X side) */
  surfaceDir: Vec3Tuple;
}

export interface PainZoneSphere {
  centerMale: Vec3Tuple;
  centerFemale: Vec3Tuple;
  surfaceDir: Vec3Tuple;
  radius: number;
  mirrorX?: boolean;
}

export interface PainRegion {
  id: string;
  title: string;
  medicalRegion: string;
  preferredView: 'front' | 'back' | 'left' | 'right';
  summary: string;
  typicalCauses: string[];
  cameraFocusMale: { target: Vec3Tuple; position: Vec3Tuple };
  cameraFocusFemale: { target: Vec3Tuple; position: Vec3Tuple };
  painZones: PainZoneSphere[];
  /** The 1–2 most clinically frequent Travell & Simons trigger points for this pain region */
  primaryTriggerPointIds: string[];
  triggerPointIds: string[];
}

const BASE_TRIGGER_POINTS: TriggerPoint[] = [
  {
    id: 'trp_trapezius_upper',
    code: 'TrP 1',
    muscleGerman: 'Oberer Kapuzenmuskel',
    muscleLatin: 'M. trapezius (Pars descendens)',
    regionIds: ['schlaefe_kopfschmerz', 'nacken_hws'],
    bilateral: true,
    glbMuscleMeshes: ['trapezius'],
    anatomyLocation:
      'Am oberen Schulterkamm exakt zwischen Halsansatz und Schulterhöhe.',
    palpationCue:
      'Greife mit der gegenüberliegenden Hand den freien oberen Muskelwulst auf der Schulter wie einen Henkel zwischen Daumen und Zeigefinger.',
    referredPainDescription:
      'Strahlt klassisch seitlich am Hals entlang bis hinter das Ohr, in die Schläfe und über die Augenbraue.',
    symptoms: [
      'Spannungskopfschmerz in der Schläfe',
      'Ziehender Nackenschmerz beim Kopfdrehen',
      'Hochgezogene, verkrampfte Schultern',
    ],
    tool: 'Daumen / Fingerknöchel',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 45,
    massageSteps: [
      'Schulter der betroffenen Seite locker hängen lassen, nicht anspannen.',
      'Den oberen Muskelwulst zwischen Daumen und Zeigefinger greifen (Zangengriff).',
      'Nach einem festen, druckempfindlichen Knötchen tasten (oft zieht es bis in die Schläfe).',
      'Mit gleichmäßigem, gut tolerierbarem Druck 45 Sekunden halten oder in kleinen 1-cm-Zügen ausstreichen.',
    ],
    stretch: {
      title: 'Seitliche Nackendehnung',
      targetMuscle: 'M. trapezius pars descendens',
      durationSec: 40,
      steps: [
        'Aufrecht sitzen und die Hand der betroffenen Seite unter die Sitzfläche klemmen, um die Schulter tief zu halten.',
        'Den Kopf sanft zur Gegenseite neigen, bis ein deutlicher Zug im Nacken entsteht.',
        'Optional die freie Hand leicht auf die Schläfe legen — nicht reißen, nur Eigengewicht nutzen.',
      ],
      breathingTip:
        'Beim langsamen Ausatmen die Schulter bewusst noch ein Stück tiefer sinken lassen.',
    },
    posMale: { x: 0.128, y: 1.41, z: -0.057 },
    posFemale: { x: 0.111, y: 1.365, z: -0.055 },
    surfaceDir: { x: 0.4, y: 0.81, z: -0.43 },
  },
  {
    id: 'trp_scm',
    code: 'TrP 2',
    muscleGerman: 'Großer Kopfwender',
    muscleLatin: 'M. sternocleidomastoideus',
    regionIds: ['schlaefe_kopfschmerz', 'nacken_hws'],
    bilateral: true,
    glbMuscleMeshes: ['neck_muscles'],
    anatomyLocation:
      'Schräg verlaufender Muskelstrang an der Halsseite vom Knochen hinter dem Ohr bis zum Brustbein.',
    palpationCue:
      'Drehe den Kopf leicht zur Gegenseite — sofort tritt der kräftige, schnurartige Strang seitlich am Hals deutlich hervor.',
    referredPainDescription:
      'Sendet Schmerzsignale in Stirn, Augenbereich, Ohr, Kieferwinkel und Scheitel; kann Schwindelgefühle auslösen.',
    symptoms: [
      'Dumpfer Stirn- und Augendruck',
      'Kiefer- oder Ohrziehen ohne organischen Befund',
      'Leichte Benommenheit bei rascher Kopfbewegung',
    ],
    tool: 'Daumen / Fingerknöchel',
    pressureLevel: 'Sanft',
    recommendedDurationSec: 30,
    massageSteps: [
      'Kopf leicht zur selben Seite neigen, um den Muskelstrang zu entspannen.',
      'Den gut tastbaren Strang vorsichtig zwischen Daumen und Zeigefinger fassen (Halsschlagader dahinter meiden!).',
      'Nur leichten, kontrollierten Zangendruck auf empfindliche Punkte ausüben.',
      '30 Sekunden ruhig atmen und den Punkt langsam wieder lösen.',
    ],
    stretch: {
      title: 'Diagonale Halsöffnung',
      targetMuscle: 'M. sternocleidomastoideus',
      durationSec: 30,
      steps: [
        'Beide Hände flach auf das Brustbein unterhalb des Schlüsselbeins legen und Gewebe leicht nach unten fixieren.',
        'Das Kinn sanft anheben und leicht zur Gegenseite drehen.',
        'Dehnung vorne seitlich am Hals ruhig 30 Sekunden halten.',
      ],
      breathingTip:
        'Gleichmäßig durch die Nase ein- und ausatmen, Kiefer locker lassen.',
    },
    posMale: { x: 0.058, y: 1.442, z: 0.027 },
    posFemale: { x: 0.047, y: 1.398, z: 0.03 },
    surfaceDir: { x: 0.85, y: -0.02, z: 0.53 },
  },
  {
    id: 'trp_temporalis',
    code: 'TrP 3',
    muscleGerman: 'Schläfenmuskel',
    muscleLatin: 'M. temporalis',
    regionIds: ['schlaefe_kopfschmerz'],
    bilateral: true,
    glbMuscleMeshes: ['neck_muscles'],
    anatomyLocation:
      'Fächerförmiger Kaumuskel direkt oberhalb des Jochbogens an der Schläfe.',
    palpationCue:
      'Lege zwei Finger knapp oberhalb des Ohrs an die Schläfe und beiße kurz leicht zusammen — der Muskel springt sofort fühlbar an.',
    referredPainDescription:
      'Verursacht pochende oder drückende Schläfenschmerzen sowie Empfindlichkeit in den oberen Backenzähnen.',
    symptoms: [
      'Pochender Schläfenschmerz',
      'Zähneknirschen / Bruxismus-Folgen',
      'Druckgefühl hinter den Augen',
    ],
    tool: 'Daumen / Fingerknöchel',
    pressureLevel: 'Sanft',
    recommendedDurationSec: 30,
    massageSteps: [
      'Zähne leicht voneinander lösen, Lippen geschlossen halten.',
      'Mit Zeige- und Mittelfingerkuppe kreisförmig die Schläfe oberhalb des Ohrs abtasten.',
      'Auf dem empfindlichsten Punkt 30 Sekunden sanften, ruhigen Druck halten.',
      'Anschließend in langsamen Streichungen Richtung Haaransatz ausstreichen.',
    ],
    stretch: {
      title: 'Kiefer-Entlastungsöffnung',
      targetMuscle: 'M. temporalis & M. masseter',
      durationSec: 30,
      steps: [
        'Zungenspitze locker hinter die oberen Schneidezähne an den Gaumen legen.',
        'Den Unterkiefer so weit wie angenehm nach unten sinken lassen, ohne dass die Zunge den Gaumen verlässt.',
        'Position 30 Sekunden entspannt halten.',
      ],
      breathingTip:
        'Jeder Ausatemzug löst restliche Spannung im Kiefergelenk.',
    },
    posMale: { x: 0.073, y: 1.58, z: 0.043 },
    posFemale: { x: 0.073, y: 1.53, z: 0.044 },
    surfaceDir: { x: 0.99, y: -0.06, z: 0.11 },
  },
  {
    id: 'trp_levator_scapulae',
    code: 'TrP 4',
    muscleGerman: 'Schulterblattheber',
    muscleLatin: 'M. levator scapulae',
    regionIds: ['nacken_hws', 'schulterblatt_ruecken'],
    bilateral: true,
    glbMuscleMeshes: ['trapezius', 'shoulder_muscles'],
    anatomyLocation:
      'Am oberen inneren Winkel des Schulterblatts sowie seitlich an den oberen Halswirbeln.',
    palpationCue:
      'Fahre vom oberen Rand des Schulterblatts nach innen Richtung Wirbelsäule bis zur oberen spitzen Ecke — genau dort sitzt der Hauptpunkt.',
    referredPainDescription:
      'Erzeugt typischen Steifnacken-Schmerz am Übergang von Hals zu Schulter und entlang des inneren Schulterblattrands.',
    symptoms: [
      'Eingeschränkte Kopfdrehung („steifer Hals“)',
      'Stechender Punkt am oberen Schulterblattwinkel',
      'Zuggefühl beim Schulterblick im Auto',
    ],
    tool: 'Massageball',
    pressureLevel: 'Kräftig',
    recommendedDurationSec: 60,
    massageSteps: [
      'Einen Massageball zwischen dem oberen inneren Schulterblattwinkel und einer Wand platzieren.',
      'Arm derselben Seite locker vor der Brust ablegen, damit das Schulterblatt Platz macht.',
      'Körpergewicht dosiert gegen den Ball lehnen, bis der bekannte Schmerzpunkt getroffen ist.',
      '60 Sekunden ruhig halten und tief in den oberen Rücken atmen.',
    ],
    stretch: {
      title: 'Blick-zur-Achsel-Dehnung',
      targetMuscle: 'M. levator scapulae',
      durationSec: 45,
      steps: [
        'Hand der betroffenen Seite hinter dem Rücken oder unter dem Stuhl fixieren.',
        'Kopf um 45 Grad zur Gegenseite drehen und das Kinn Richtung Achselhöhle senken.',
        'Mit der freien Hand sanften Zusatzdruck am Hinterkopf geben.',
      ],
      breathingTip:
        'Langsam ausatmen, nicht in den Schmerz hineinrucken.',
    },
    posMale: { x: 0.087, y: 1.352, z: -0.112 },
    posFemale: { x: 0.077, y: 1.315, z: -0.098 },
    surfaceDir: { x: 0.15, y: 0.24, z: -0.96 },
  },
  {
    id: 'trp_splenius_capitis',
    code: 'TrP 5',
    muscleGerman: 'Riemenmuskel des Kopfes',
    muscleLatin: 'M. splenius capitis',
    regionIds: ['nacken_hws', 'schlaefe_kopfschmerz'],
    bilateral: true,
    glbMuscleMeshes: ['neck_muscles', 'back_muscles'],
    anatomyLocation:
      'Tief im Nacken unter dem oberen Kapuzenmuskel, knapp unterhalb der Schädelbasis.',
    palpationCue:
      'Tastet man am Hinterkopf nach unten bis in die weiche Mulde direkt unter dem knöchernen Schädelrand (2 Fingerbreit neben der Mitte).',
    referredPainDescription:
      'Strahlt scharf in den Scheitelpunkt des Kopfes (Schädeldach) und hinter das gleichseitige Auge.',
    symptoms: [
      'Schmerz direkt auf der Schädeldecke',
      'Drückender Hinterkopf bei Bildschirmarbeit',
      'Verspannung am Schädelansatz',
    ],
    tool: 'Doppelball',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 45,
    massageSteps: [
      'Auf dem Rücken liegen und den Doppelball genau unterhalb des Hinterhauptknochens platzieren.',
      'Kinn minimal Richtung Kehlkopf ziehen (Doppelkinn-Bewegung).',
      'Den Kopf in ganz kleinen Nickbewegungen 45 Sekunden über die Kugeln sinken lassen.',
    ],
    stretch: {
      title: 'Tiefe Nackenbeugung',
      targetMuscle: 'M. splenius capitis & Suboccipitales',
      durationSec: 40,
      steps: [
        'Aufrecht sitzen, Brustbein angehoben lassen.',
        'Kinn waagerecht nach hinten schieben und anschließend sanft Richtung Brustbein absenken.',
        'Zug direkt an der Schädelbasis 40 Sekunden halten.',
      ],
      breathingTip:
        'Schultern beim Ausatmen vollkommen schwer werden lassen.',
    },
    posMale: { x: 0.026, y: 1.473, z: -0.037 },
    posFemale: { x: 0.029, y: 1.423, z: -0.032 },
    surfaceDir: { x: 0.43, y: 0.22, z: -0.87 },
  },
  {
    id: 'trp_infraspinatus',
    code: 'TrP 6',
    muscleGerman: 'Untergrätenmuskel',
    muscleLatin: 'M. infraspinatus',
    regionIds: ['schulterblatt_ruecken', 'schulter_vorn'],
    bilateral: true,
    glbMuscleMeshes: ['rotator_cuff', 'shoulder_muscles'],
    anatomyLocation:
      'Zentral auf der Rückfläche des Schulterblatts unterhalb der knöchernen Schulterblattgräte.',
    palpationCue:
      'Tastet man die waagerechte Knochenleiste quer über das Schulterblatt und geht 2 Fingerbreit tiefer direkt auf die knöcherne Schulterblattfläche.',
    referredPainDescription:
      'Paradoxes Muster: Liegt hinten am Schulterblatt, verursacht aber tiefen Schmerz vorne in der Schulter und bis in den Oberarm.',
    symptoms: [
      'Tiefer Schmerz vorne im Schultergelenk',
      'Schmerz beim Griff nach hinten (Jacke anziehen)',
      'Nächtliches Liegen auf der Schulter schmerzhaft',
    ],
    tool: 'Massageball',
    pressureLevel: 'Kräftig',
    recommendedDurationSec: 60,
    massageSteps: [
      'Mit dem Rücken zur Wand stehen und den Massageball mittig auf das Schulterblatt legen.',
      'Leicht seitlich eindrehen, sodass der Ball unterhalb der knöchernen Schultergräte liegt.',
      'Nach dem meist sehr markanten „Wohlweh“-Punkt suchen und 60 Sekunden halten.',
      'Optional den Arm langsam vor dem Körper hoch- und tiefbewegen.',
    ],
    stretch: {
      title: 'Sleeper-Stretch (Innenrotation)',
      targetMuscle: 'M. infraspinatus & hintere Schulterkapsel',
      durationSec: 45,
      steps: [
        'Auf der betroffenen Seite liegen, Unterarm im 90-Grad-Winkel nach oben zeigen lassen.',
        'Mit der freien Hand das Handgelenk sanft Richtung Boden drücken.',
        'Schulterblatt bleibt flach auf der Unterlage; 45 Sekunden halten.',
      ],
      breathingTip:
        'Bei Spannungsspitzen tief ausatmen, statt gegen den Druck zu arbeiten.',
    },
    posMale: { x: 0.12, y: 1.27, z: -0.127 },
    posFemale: { x: 0.093, y: 1.243, z: -0.098 },
    surfaceDir: { x: 0.13, y: 0.01, z: -0.99 },
  },
  {
    id: 'trp_rhomboideus',
    code: 'TrP 7',
    muscleGerman: 'Großer Rautenmuskel',
    muscleLatin: 'M. rhomboideus major',
    regionIds: ['schulterblatt_ruecken'],
    bilateral: true,
    glbMuscleMeshes: ['back_muscles', 'trapezius'],
    anatomyLocation:
      'Zwischen der Brustwirbelsäule und dem inneren Rand des Schulterblatts.',
    palpationCue:
      'Lege den Arm vor die Brust zur Gegenschulter — der weiche Streifen direkt zwischen Wirbelsäule und innerer Schulterblattkante öffnet sich.',
    referredPainDescription:
      'Führt zu dumpfem, brennendem Dauerschmerz entlang der medialen Schulterblattkante.',
    symptoms: [
      'Brennender Schmerz zwischen den Schulterblättern',
      'Rundrücken-Müdigkeit am Schreibtisch',
      'Knirschendes Gefühl beim Schulterkreisen',
    ],
    tool: 'Doppelball',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 45,
    massageSteps: [
      'Beide Arme über Kreuz vor der Brust um die eigenen Schultern legen (öffnet den Raum zwischen den Schulterblättern).',
      'Den Doppelball oder Massageball an der Wand zwischen Wirbelsäule und Schulterblattrand platzieren.',
      '45 Sekunden gezielten Druck auf empfindliche Faserbündel geben.',
    ],
    stretch: {
      title: 'Katzenbuckel-Schulteröffnung',
      targetMuscle: 'Mm. rhomboidei',
      durationSec: 40,
      steps: [
        'Hände vor der Brust ineinander verschränken und Handflächen nach vorne schieben.',
        'Den oberen Rücken bewusst rund machen und die Schulterblätter auseinanderziehen.',
        'Kopf leicht hängen lassen und 40 Sekunden halten.',
      ],
      breathingTip:
        'Tief in den Raum zwischen den Schulterblättern einatmen.',
    },
    posMale: { x: 0.054, y: 1.269, z: -0.117 },
    posFemale: { x: 0.048, y: 1.234, z: -0.097 },
    surfaceDir: { x: -0.1, y: -0.05, z: -0.99 },
  },
  {
    id: 'trp_deltoid_anterior',
    code: 'TrP 8',
    muscleGerman: 'Vorderer Deltamuskel',
    muscleLatin: 'M. deltoideus (Pars clavicularis)',
    regionIds: ['schulter_vorn'],
    bilateral: true,
    glbMuscleMeshes: ['deltoid'],
    anatomyLocation:
      'Vorderseite der Schulterkappe, direkt seitlich unter dem äußeren Schlüsselbein.',
    palpationCue:
      'Folge dem Schlüsselbein nach außen bis zur Schulterkugel und gleite zwei Fingerbreit nach unten-vorne auf den runden Muskelbauch.',
    referredPainDescription:
      'Strahlt über die vordere Schulterkappe und den vorderen Oberarm bis zur Ellenbeuge aus.',
    symptoms: [
      'Schmerz beim Armheben nach vorne',
      'Stechen beim Bankdrücken oder Liegestützen',
      'Druckschmerz an der Schultervorderseite',
    ],
    tool: 'Daumen / Fingerknöchel',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 40,
    massageSteps: [
      'Arm der betroffenen Seite entspannt auf einem Tisch oder im Schoß ablegen.',
      'Mit den Fingern der Gegenseite die vordere Schulterkappe quer zur Faserrichtung abtasten.',
      'Empfindlichen Knoten 40 Sekunden drücken und langsam ausstreichen.',
    ],
    stretch: {
      title: 'Rückwärtige Schulteröffnung',
      targetMuscle: 'M. deltoideus anterior',
      durationSec: 40,
      steps: [
        'Im Stehen beide Hände hinter dem Gesäß verschränken.',
        'Schulterblätter zusammenziehen und die gestreckten Arme leicht nach hinten-oben anheben.',
        '40 Sekunden halten ohne Hohlkreuz zu bilden.',
      ],
      breathingTip:
        'Brustkorb beim Einatmen weiten, Schultern tief halten.',
    },
    posMale: { x: 0.209, y: 1.324, z: 0.044 },
    posFemale: { x: 0.177, y: 1.281, z: 0.017 },
    surfaceDir: { x: 0.47, y: 0.08, z: 0.88 },
  },
  {
    id: 'trp_pectoralis_major',
    code: 'TrP 9',
    muscleGerman: 'Großer Brustmuskel',
    muscleLatin: 'M. pectoralis major',
    regionIds: ['brust_rippen', 'schulter_vorn'],
    bilateral: true,
    glbMuscleMeshes: ['chest_muscles'],
    anatomyLocation:
      'Breite vordere Brustmuskulatur zwischen Brustbein, Schlüsselbein und vorderer Achselfalte.',
    palpationCue:
      'Greife die vordere Achselfalte (Muskelwand vor der Achselhöhle) mit Daumen vorne und Fingern in der Achsel — dort liegen die empfindlichsten Punkte.',
    referredPainDescription:
      'Strahlt über die Brustwand bis in die vordere Schulter und entlang der Innenseite des Arms.',
    symptoms: [
      'Engegefühl in Brust und vorderer Schulter',
      'Vorgefallene Schulterhaltung',
      'Ziehen entlang der vorderen Achselfalte',
    ],
    tool: 'Massageball',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 45,
    massageSteps: [
      'Den vorderen Muskelwulst nahe der Achsel im Zangengriff abtasten oder einen Ball am Türrahmen nutzen.',
      'Besonders die Faserzüge unter dem Schlüsselbein und an der Achselfalte prüfen.',
      'Schmerzhaften Punkt 45 Sekunden ruhig komprimieren.',
    ],
    stretch: {
      title: 'Türrahmen-Brustöffnung',
      targetMuscle: 'M. pectoralis major',
      durationSec: 45,
      steps: [
        'Unterarm im 90-Grad-Winkel an einen Türrahmen legen.',
        'Einen kleinen Schritt nach vorne machen, bis eine angenehme Öffnung der Brust spürbar wird.',
        '45 Sekunden je Seite halten.',
      ],
      breathingTip:
        'Tiefe Bauchatmung unterstützt das Loslassen der Brustfaszie.',
    },
    posMale: { x: 0.094, y: 1.244, z: 0.121 },
    posFemale: { x: 0.088, y: 1.228, z: 0.112 },
    surfaceDir: { x: 0.2, y: 0.35, z: 0.91 },
  },
  {
    id: 'trp_pectoralis_minor',
    code: 'TrP 10',
    muscleGerman: 'Kleiner Brustmuskel',
    muscleLatin: 'M. pectoralis minor',
    regionIds: ['brust_rippen', 'schulter_vorn'],
    bilateral: true,
    glbMuscleMeshes: ['chest_muscles'],
    anatomyLocation:
      'Tief unter dem großen Brustmuskel, verlaufend von der 3.–5. Rippe zum Rabenschnabelfortsatz unter dem Schlüsselbein.',
    palpationCue:
      'Suche die kleine weiche Kuhle ca. zwei Fingerbreit unterhalb des äußeren Drittels des Schlüsselbeins, kurz vor dem Schultergelenk.',
    referredPainDescription:
      'Zieht über die vordere Schulter bis in den Innenarm und die kleinfingerseitige Hand.',
    symptoms: [
      'Kribbelgefühl bei hochgehaltenem Arm',
      'Stark nach vorne gekipptes Schulterblatt',
      'Tiefer Druckpunkt zwei Fingerbreit unter dem äußeren Schlüsselbein',
    ],
    tool: 'Daumen / Fingerknöchel',
    pressureLevel: 'Sanft',
    recommendedDurationSec: 45,
    massageSteps: [
      'Zwei Fingerbreit unterhalb des äußeren Drittels des Schlüsselbeins nach einer weichen Grube tasten.',
      'Mit zwei Fingerkuppen behutsam in die Tiefe drücken und leicht nach außen-oben ziehen.',
      '45 Sekunden ruhig halten (bei Kribbeln im Arm Druck sofort reduzieren).',
    ],
    stretch: {
      title: 'Hohe V-Türrahmen-Dehnung',
      targetMuscle: 'M. pectoralis minor',
      durationSec: 40,
      steps: [
        'Arm gestreckt deutlich über Schulterhöhe (ca. 120 Grad) am Türrahmen anlegen.',
        'Oberkörper leicht nach vorne und etwas von der Armseite wegdrehen.',
        '40 Sekunden sanft dehnen.',
      ],
      breathingTip:
        'Schulterblatt bewusst nach hinten-unten gleiten lassen.',
    },
    posMale: { x: 0.138, y: 1.302, z: 0.081 },
    posFemale: { x: 0.102, y: 1.275, z: 0.062 },
    surfaceDir: { x: 0.36, y: 0.38, z: 0.85 },
  },
  {
    id: 'trp_extensor_carpi',
    code: 'TrP 11',
    muscleGerman: 'Speichenseitiger Handstrecker',
    muscleLatin: 'M. extensor carpi radialis longus',
    regionIds: ['ellenbogen_unterarm', 'handgelenk_hand'],
    bilateral: true,
    glbMuscleMeshes: ['forearm_muscles'],
    anatomyLocation:
      'Oberer äußerer Unterarm, ca. drei Fingerbreit unterhalb der äußeren Ellenbogenfalte.',
    palpationCue:
      'Lege den Unterarm ab und ziehe das Handgelenk nach oben — der Muskelbauch direkt drei Fingerbreit unter dem äußeren Ellenbogenknochen wölbt sich sofort hoch.',
    referredPainDescription:
      'Hauptauslöser für den „Tennisarm“: strahlt vom äußeren Ellenbogen bis zum Handrücken und Daumengrundgelenk.',
    symptoms: [
      'Stechender Schmerz beim Zugreifen oder Kaffeetasse heben',
      'Typischer Maus- und Tennisarm-Schmerz',
      'Schwächegefühl im Handgelenk',
    ],
    tool: 'Daumen / Fingerknöchel',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 45,
    massageSteps: [
      'Unterarm locker mit der Handfläche nach unten auf den Oberschenkel legen.',
      'Mit dem gegenüberliegenden Daumen 3 Fingerbreit unter dem äußeren Ellenbogenknorren den Muskelbauch drücken.',
      '45 Sekunden halten oder langsam Richtung Handgelenk ausstreichen.',
    ],
    stretch: {
      title: 'Unterarm-Strecker-Dehnung',
      targetMuscle: 'Unterarm-Extensoren',
      durationSec: 40,
      steps: [
        'Betroffenen Arm nach vorne ausstrecken, Handfläche zeigt nach unten.',
        'Handgelenk nach unten abknicken und mit der anderen Hand den Handrücken sanft zum Körper ziehen.',
        '40 Sekunden halten.',
      ],
      breathingTip:
        'Ellenbogen bleibt locker gestreckt, Schulter nicht hochziehen.',
    },
    posMale: { x: 0.346, y: 1.026, z: -0.033 },
    posFemale: { x: 0.294, y: 1.008, z: -0.058 },
    surfaceDir: { x: 0.7, y: 0.1, z: -0.71 },
  },
  {
    id: 'trp_brachioradialis',
    code: 'TrP 12',
    muscleGerman: 'Oberarmspeichenmuskel',
    muscleLatin: 'M. brachioradialis',
    regionIds: ['ellenbogen_unterarm', 'handgelenk_hand'],
    bilateral: true,
    glbMuscleMeshes: ['forearm_muscles', 'upper_arm_muscles'],
    anatomyLocation:
      'Daumenseitiger kräftiger Muskelbauch direkt auf Höhe und unterhalb der Ellenbeuge.',
    palpationCue:
      'Drehe den Daumen nach oben und beuge den Ellenbogen leicht gegen Widerstand — der oberste dicke Strang an der Unterarm-Oberkante ist der M. brachioradialis.',
    referredPainDescription:
      'Projiziert Schmerzen an die äußere Ellenbeuge und in den Daumensattel.',
    symptoms: [
      'Ziehen in der äußeren Ellenbeuge',
      'Schmerz an der Daumenbasis bei Tipparbeit',
      'Verhärtung nach schwerem Tragen',
    ],
    tool: 'Daumen / Fingerknöchel',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 40,
    massageSteps: [
      'Unterarm in Daumen-nach-oben-Position halten.',
      'Den prominenten Muskelwulst auf Höhe der Ellenbeuge zwischen Daumen und Zeigefinger greifen.',
      '40 Sekunden gleichmäßig halten und kleine kreisende Mobilisation ausführen.',
    ],
    stretch: {
      title: 'Daumen-Einwärtsdrehung',
      targetMuscle: 'M. brachioradialis & Pronatoren',
      durationSec: 35,
      steps: [
        'Daumen in die Faust legen, Arm nach vorne strecken.',
        'Handgelenk Richtung Kleinfingerseite abknicken und Arm leicht nach innen drehen.',
        '35 Sekunden sanft dehnen.',
      ],
      breathingTip: 'Ruhig weiteratmen, Schulter entspannt lassen.',
    },
    posMale: { x: 0.326, y: 1.063, z: 0.038 },
    posFemale: { x: 0.278, y: 1.027, z: -0.015 },
    surfaceDir: { x: 0.28, y: 0.22, z: 0.93 },
  },
  {
    id: 'trp_flexor_carpi',
    code: 'TrP 13',
    muscleGerman: 'Speichenseitiger Handbeuger',
    muscleLatin: 'M. flexor carpi radialis',
    regionIds: ['handgelenk_hand', 'ellenbogen_unterarm'],
    bilateral: true,
    glbMuscleMeshes: ['forearm_muscles'],
    anatomyLocation:
      'Innenseite des oberen Unterarms, unterhalb der inneren Ellenbeuge Richtung Handgelenk.',
    palpationCue:
      'Handfläche nach oben drehen und 3 Fingerbreit unterhalb der inneren Ellenbeuge in die weiche Unterarm-Innenseite tasten.',
    referredPainDescription:
      'Strahlt in die Beugefalte des Handgelenks und die Handfläche auf der Daumenseite.',
    symptoms: [
      'Ziehen an der Innenseite des Handgelenks',
      'Beschwerden durch viel Tastatur-/Smartphone-Nutzung',
      'Steifigkeit der Handbeugung',
    ],
    tool: 'Massageball',
    pressureLevel: 'Sanft',
    recommendedDurationSec: 40,
    massageSteps: [
      'Unterarm mit der Handfläche nach oben auf einen Tisch legen.',
      'Einen kleinen Massageball oder Daumen mit leichtem Gewicht auf den oberen inneren Unterarm aufsetzen.',
      '40 Sekunden langsam rollen und auf empfindlichen Punkten verweilen.',
    ],
    stretch: {
      title: 'Unterarm-Beuger-Dehnung',
      targetMuscle: 'Unterarm-Flexoren',
      durationSec: 40,
      steps: [
        'Arm nach vorne strecken, Handfläche zeigt nach vorne (Finger nach unten).',
        'Mit der anderen Hand alle Finger einschließlich Daumen sanft Richtung Körper ziehen.',
        '40 Sekunden halten.',
      ],
      breathingTip:
        'Bei jeder Ausatmung etwas mehr Länge in die Handfläche geben.',
    },
    posMale: { x: 0.334, y: 0.956, z: 0.045 },
    posFemale: { x: 0.3, y: 0.94, z: 0.006 },
    surfaceDir: { x: -0.48, y: -0.06, z: 0.87 },
  },
  {
    id: 'trp_quadratus_lumborum',
    code: 'TrP 14',
    muscleGerman: 'Quadratischer Lendenmuskel',
    muscleLatin: 'M. quadratus lumborum',
    regionIds: ['lendenwirbel_kreuz', 'gesaess_ischias'],
    bilateral: true,
    glbMuscleMeshes: ['back_muscles'],
    anatomyLocation:
      'Seitlich in der tiefen Lendengrube zwischen unterster Rippe und oberem Beckenkamm.',
    palpationCue:
      'Stütze die Hände in die Taille: genau hinten-seitlich oberhalb des knöchernen Beckenrandes und unterhalb der letzten Rippe liegt die tiefe Lendengrube.',
    referredPainDescription:
      'Klassischer Auslöser für tiefen Kreuzschmerz: strahlt zum Kreuzbein-Darmbein-Gelenk (ISG), zur Hüfte und ins obere Gesäß.',
    symptoms: [
      'Tiefer, einseitiger Kreuzschmerz beim Aufstehen',
      'Schmerz beim Umdrehen im Bett oder Husten',
      'Gefühl eines „schiefen Beckens“',
    ],
    tool: 'Massageball',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 60,
    massageSteps: [
      'Mit dem Rücken an eine Wand lehnen und den Ball seitlich neben der Lendenwirbelsäule (oberhalb des Beckenknochens) ansetzen.',
      'Nie direkt auf Knochen oder Wirbelkörper drücken — nur in die weiche Muskelgrube.',
      'Körper leicht zur Seite neigen, bis ein tiefer Punkt erreicht ist, und 60 Sekunden halten.',
    ],
    stretch: {
      title: 'Seitliche Lenden-Öffnung',
      targetMuscle: 'M. quadratus lumborum',
      durationSec: 45,
      steps: [
        'Im Stand die Beine hüftbreit aufstellen, Arm der betroffenen Seite über den Kopf heben.',
        'Oberkörper langsam und kontrolliert zur Gegenseite neigen, Becken bleibt stabil.',
        'Dehnung in der Flanke 45 Sekunden halten.',
      ],
      breathingTip:
        'Tief in die gedehnte Flanke einatmen, um die Rippenbögen zu weiten.',
    },
    posMale: { x: 0.099, y: 1.038, z: -0.069 },
    posFemale: { x: 0.087, y: 1.005, z: -0.046 },
    surfaceDir: { x: 0.39, y: 0.13, z: -0.91 },
  },
  {
    id: 'trp_erector_spinae',
    code: 'TrP 15',
    muscleGerman: 'Lenden-Rückenstrecker',
    muscleLatin: 'M. erector spinae (Lumbalteil)',
    regionIds: ['lendenwirbel_kreuz'],
    bilateral: true,
    glbMuscleMeshes: ['back_muscles'],
    anatomyLocation:
      'Kräftiger Muskelstrang links und rechts direkt neben der Lendenwirbelsäule.',
    palpationCue:
      'Tastet man die Dornfortsätze der unteren Wirbelsäule und gleitet jeweils 2–3 Fingerbreit nach links oder rechts auf die dicken Längswülste.',
    referredPainDescription:
      'Erzeugt gürtelförmigen Lenden- und Steißbeinschmerz sowie Ausstrahlung ins Gesäß.',
    symptoms: [
      'Langes Stehen wird schnell ermüdend',
      'Dumpfer Druck auf Höhe des Hosenbunds',
      'Morgensteifigkeit im unteren Rücken',
    ],
    tool: 'Doppelball',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 50,
    massageSteps: [
      'Den Doppelball so an der Wand oder auf der Matte ausrichten, dass die Wirbelsäule frei in der Aussparung liegt.',
      'Langsam die Lendenmuskelstränge entlangrollen und auf Verhärtungen jeweils 50 Sekunden pausieren.',
    ],
    stretch: {
      title: 'Kindeshaltung (Child’s Pose)',
      targetMuscle: 'M. erector spinae',
      durationSec: 60,
      steps: [
        'Auf die Knie setzen, Gesäß Richtung Fersen absenken.',
        'Oberkörper weit nach vorne ablegen, Arme entspannt ausstrecken.',
        'Unteren Rücken bewusst rund und schwer werden lassen.',
      ],
      breathingTip:
        'Mit jeder Einatmung den unteren Rücken leicht aufwölben.',
    },
    posMale: { x: 0.049, y: 1.035, z: -0.08 },
    posFemale: { x: 0.029, y: 0.997, z: -0.061 },
    surfaceDir: { x: 0.02, y: 0.09, z: -1.0 },
  },
  {
    id: 'trp_iliopsoas',
    code: 'TrP 16',
    muscleGerman: 'Lenden-Darmbein-Muskel',
    muscleLatin: 'M. iliopsoas',
    regionIds: ['bauch_leiste', 'lendenwirbel_kreuz'],
    bilateral: true,
    glbMuscleMeshes: ['iliopsoas'],
    anatomyLocation:
      'Tiefer Hüftbeuger zwischen Lendenwirbelsäule und innerer Beckenschaufel/Leiste.',
    palpationCue:
      'Halbiere die gedachte Linie zwischen Bauchnabel und vorderem Hüftknochen (Spina iliaca) — im Liegen mit angewinkelten Beinen dort tief einsinken.',
    referredPainDescription:
      'Typisch: Strahlt vorne in die Leiste und gleichzeitig vertikal die Lendenwirbelsäule hinauf.',
    symptoms: [
      'Senkrechter Rückenschmerz nach langem Sitzen',
      'Ziehen in der vorderen Leiste beim Joggen',
      'Schwierigkeiten, sich ganz aufzurichten',
    ],
    tool: 'Daumen / Fingerknöchel',
    pressureLevel: 'Sanft',
    recommendedDurationSec: 45,
    massageSteps: [
      'Auf dem Rücken liegen und Knie aufstellen, um die Bauchdecke komplett zu entspannen.',
      'Zwischen Bauchnabel und vorderem Hüftknochen beim Ausatmen mit flachen Fingerkuppen langsam in die Tiefe sinken.',
      'Kein Ruckeln; 45 Sekunden sanft halten (Pulsschlag meiden, leicht nach außen versetzen).',
    ],
    stretch: {
      title: 'Kniender Hüftbeuger-Ausfallschritt',
      targetMuscle: 'M. iliopsoas',
      durationSec: 45,
      steps: [
        'In den Ausfallschritt knien (hinteres Knie auf weicher Matte).',
        'Gesäß der hinteren Seite anspannen und Becken leicht nach hinten kippen (Schambein anheben).',
        'Hüfte minimal nach vorne schieben, bis ein Zug vorne in der Leiste entsteht.',
      ],
      breathingTip: 'Aufrecht bleiben, nicht ins Hohlkreuz fallen.',
    },
    posMale: { x: 0.074, y: 0.933, z: 0.09 },
    posFemale: { x: 0.074, y: 0.92, z: 0.092 },
    surfaceDir: { x: 0.33, y: -0.09, z: 0.94 },
  },
  {
    id: 'trp_rectus_abdominis',
    code: 'TrP 17',
    muscleGerman: 'Gerader Bauchmuskel',
    muscleLatin: 'M. rectus abdominis',
    regionIds: ['bauch_leiste', 'lendenwirbel_kreuz'],
    bilateral: true,
    glbMuscleMeshes: ['abdominal_muscles'],
    anatomyLocation:
      'Vordere Bauchwand knapp unterhalb und seitlich des Bauchnabels.',
    palpationCue:
      'Drei Fingerbreit unterhalb des Bauchnabels und zwei Fingerbreit seitlich der Mittellinie sanft in die gerade Bauchmuskelbahn tasten.',
    referredPainDescription:
      'Kann quer über den unteren Rücken ziehen (Somatoviszeraler Reflex) sowie in den Unterbauch ausstrahlen.',
    symptoms: [
      'Quer ziehender Rückenschmerz trotz Behandlung des Rückens',
      'Bauchdeckenverspannung nach intensivem Rumpftraining',
      'Druckempfindlichkeit unterhalb des Bauchnabels',
    ],
    tool: 'Massageball',
    pressureLevel: 'Sanft',
    recommendedDurationSec: 40,
    massageSteps: [
      'Bauchlage auf der Matte einnehmen und einen weichen Ball unter den Unterbauch (seitlich der Mittellinie) legen.',
      'Bauchmuskulatur locker lassen und tief in den Ball atmen.',
      '40 Sekunden sanft verweilen.',
    ],
    stretch: {
      title: 'Kobra-Bauchöffnung',
      targetMuscle: 'M. rectus abdominis',
      durationSec: 35,
      steps: [
        'Auf dem Bauch liegen, Unterarme unter den Schultern abstützen (Sphinx-Position).',
        'Brustbein sanft nach vorne-oben heben, Becken bleibt am Boden.',
        '35 Sekunden ruhig dehnen.',
      ],
      breathingTip: 'Tief in den Bauch atmen, Gesäß locker lassen.',
    },
    posMale: { x: 0.041, y: 1.025, z: 0.112 },
    posFemale: { x: 0.038, y: 0.991, z: 0.115 },
    surfaceDir: { x: 0.26, y: -0.05, z: 0.96 },
  },
  {
    id: 'trp_piriformis',
    code: 'TrP 18',
    muscleGerman: 'Birnenförmiger Gesäßmuskel',
    muscleLatin: 'M. piriformis',
    regionIds: ['gesaess_ischias'],
    bilateral: true,
    glbMuscleMeshes: ['gluteal'],
    anatomyLocation:
      'Tief im Gesäßzentrum zwischen Kreuzbein und äußerem Hüftknochen (Trochanter major).',
    palpationCue:
      'Verbinde in Gedanken den oberen Rand der Gesäßfalte (Kreuzbein) mit dem seitlichen Hüftknochen — exakt auf der Mitte dieser Linie liegt der Piriformis.',
    referredPainDescription:
      'Strahlt tief ins Gesäß und oft ischiasähnlich bis in die Rückseite des Oberschenkels aus.',
    symptoms: [
      'Tiefer Gesäßschmerz beim langen Sitzen (Autofahren)',
      'Ischias-ähnliches Ziehen ins Bein (Piriformis-Syndrom)',
      'Schmerzhafte Außenrotation der Hüfte',
    ],
    tool: 'Massageball',
    pressureLevel: 'Kräftig',
    recommendedDurationSec: 60,
    massageSteps: [
      'Auf den Boden setzen, Hände hinten abstützen und den Massageball mittig unter eine Gesäßhälfte legen.',
      'Betroffenes Bein über das andere Knie schlagen (öffnet die tiefe Gesäßmuskulatur).',
      'Körpergewicht langsam auf den Ball verlagern, tiefen Schmerzpunkt finden und 60 Sekunden halten.',
    ],
    stretch: {
      title: 'Liegendes Nadelöhr (Taube-Variation)',
      targetMuscle: 'M. piriformis',
      durationSec: 50,
      steps: [
        'Auf dem Rücken liegen, beide Knie anwinkeln.',
        'Knöchel der betroffenen Seite auf den anderen Oberschenkel legen.',
        'Unteren Oberschenkel mit beiden Händen fassen und sanft zur Brust ziehen, bis es tief im Gesäß dehnt.',
      ],
      breathingTip:
        'Beim Ausatmen das Knie noch ein paar Millimeter näher ziehen.',
    },
    posMale: { x: 0.087, y: 0.855, z: -0.119 },
    posFemale: { x: 0.092, y: 0.83, z: -0.132 },
    surfaceDir: { x: 0.32, y: 0.04, z: -0.95 },
  },
  {
    id: 'trp_gluteus_medius',
    code: 'TrP 19',
    muscleGerman: 'Mittlerer Gesäßmuskel',
    muscleLatin: 'M. gluteus medius',
    regionIds: ['gesaess_ischias', 'lendenwirbel_kreuz'],
    bilateral: true,
    glbMuscleMeshes: ['gluteal'],
    anatomyLocation:
      'Oberer seitlicher Rand des Gesäßes direkt unterhalb des hinteren Beckenkamms.',
    palpationCue:
      'Tastet man den hinteren oberen Rand der Jeans-Gesäßtasche — genau 2–3 Fingerbreit unter dem harten Beckenknochen sitzt der Triggerpunkt.',
    referredPainDescription:
      'Verursacht Schmerzen im unteren Kreuz, entlang des Beckenkamms und ins obere Gesäß.',
    symptoms: [
      'Schmerzen beim Gehen oder Stehen auf einem Bein',
      'Druckempfindlichkeit unter dem Beckenkamm',
      'Nächtlicher Seitenschläferschmerz auf der Hüfte',
    ],
    tool: 'Massageball',
    pressureLevel: 'Kräftig',
    recommendedDurationSec: 50,
    massageSteps: [
      'Seitlich an einer Wand stehen und den Ball direkt unter den oberen knöchernen Beckenrand setzen.',
      'Leicht nach hinten-außen lehnen und den empfindlichen Punkt suchen.',
      '50 Sekunden halten, während die Hüfte ruhig bleibt.',
    ],
    stretch: {
      title: 'Sitzender Gesäß-Twist',
      targetMuscle: 'M. gluteus medius',
      durationSec: 45,
      steps: [
        'Aufrecht auf dem Boden sitzen, betroffenes Bein über das gestreckte andere Bein stellen.',
        'Aufgestelltes Knie mit dem Gegenarm eng zur gegenüberliegenden Schulter heranziehen.',
        'Oberkörper aufrecht halten und 45 Sekunden dehnen.',
      ],
      breathingTip: 'Wirbelsäule lang ziehen, nicht zusammensacken.',
    },
    posMale: { x: 0.125, y: 0.928, z: -0.072 },
    posFemale: { x: 0.126, y: 0.903, z: -0.078 },
    surfaceDir: { x: 0.75, y: 0.24, z: -0.61 },
  },
  {
    id: 'trp_rectus_femoris',
    code: 'TrP 20',
    muscleGerman: 'Gerader Schenkelmuskel',
    muscleLatin: 'M. rectus femoris',
    regionIds: ['oberschenkel_vorn', 'knie_schienbein'],
    bilateral: true,
    glbMuscleMeshes: ['quadriceps'],
    anatomyLocation:
      'Mittig an der Vorderseite des oberen Oberschenkels, etwa eine Handbreit unter der Leiste.',
    palpationCue:
      'Setze eine Handbreit unter dem vorderen Hüftknochen exakt auf der Oberschenkel-Mitte an und strecke das Knie leicht an.',
    referredPainDescription:
      'Strahlt tief in die vordere Kniescheibe und bis ins obere Schienbein aus.',
    symptoms: [
      'Schmerz direkt rund um die Kniescheibe beim Treppensteigen',
      'Steifes Knie nach längerem Sitzen',
      'Ziehen vorne am Oberschenkel beim Sprinten',
    ],
    tool: 'Faszienrolle',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 60,
    massageSteps: [
      'Im Unterarmstütz mit der Oberschenkelvorderseite auf eine Faszienrolle legen.',
      'Langsam vom Knieansatz bis zur Hüfte rollen (ca. 1 cm pro Sekunde).',
      'Auf dem empfindlichen oberen Punkt 60 Sekunden verweilen und das Knie 2–3 Mal langsam beugen.',
    ],
    stretch: {
      title: 'Stehende Quadrizeps-Dehnung',
      targetMuscle: 'M. rectus femoris',
      durationSec: 45,
      steps: [
        'Sicher mit einer Hand abstützen, betroffenen Fußrücken hinten greifen.',
        'Ferse sanft zum Gesäß führen, Knie zeigen nebeneinander nach unten.',
        'Becken leicht nach vorne kippen, um den Zug im oberen Oberschenkel zu verstärken.',
      ],
      breathingTip: 'Knie nicht nach außen abspreizen, ruhig atmen.',
    },
    posMale: { x: 0.118, y: 0.669, z: 0.092 },
    posFemale: { x: 0.102, y: 0.653, z: 0.072 },
    surfaceDir: { x: 0.05, y: -0.12, z: 0.99 },
  },
  {
    id: 'trp_biceps_femoris',
    code: 'TrP 21',
    muscleGerman: 'Zweiköpfiger Schenkelbeuger',
    muscleLatin: 'M. biceps femoris',
    regionIds: ['oberschenkel_hinten'],
    bilateral: true,
    glbMuscleMeshes: ['hamstrings'],
    anatomyLocation:
      'Äußere Rückseite des Oberschenkels, mittig zwischen Gesäßfalte und Kniekehle.',
    palpationCue:
      'Auf halber Strecke zwischen Gesäßfalte und Kniekehle leicht zur Außenseite der Oberschenkelrückseite tasten.',
    referredPainDescription:
      'Strahlt in die Kniekehle sowie entlang der äußeren Oberschenkelrückseite.',
    symptoms: [
      'Schmerz hinter dem Knie beim Durchstrecken',
      'Ziehen an der Oberschenkelrückseite beim Sitzen',
      'Krampfanfälligkeit der hinteren Oberschenkel',
    ],
    tool: 'Massageball',
    pressureLevel: 'Kräftig',
    recommendedDurationSec: 50,
    massageSteps: [
      'Auf einem festen Stuhl sitzen und den Massageball unter die Oberschenkelrückseite legen.',
      'Bein langsam strecken und beugen, während der Druck auf der verhärteten Stelle bleibt.',
      '50 Sekunden gezielt bearbeiten.',
    ],
    stretch: {
      title: 'Erhöhte Fersen-Vorbeuge',
      targetMuscle: 'Ischiocrurale Muskulatur',
      durationSec: 45,
      steps: [
        'Ferse eines Beins auf einen niedrigen Hocker stellen, Knie minimal weich lassen.',
        'Mit geradem Rücken aus der Hüfte leicht nach vorne neigen, bis es hinten zieht.',
        '45 Sekunden halten ohne den Rücken zu runden.',
      ],
      breathingTip:
        'Bauchnabel beim Ausatmen sanft Richtung Oberschenkel führen.',
    },
    posMale: { x: 0.127, y: 0.615, z: -0.082 },
    posFemale: { x: 0.117, y: 0.597, z: -0.081 },
    surfaceDir: { x: 0.24, y: -0.04, z: -0.97 },
  },
  {
    id: 'trp_tibialis_anterior',
    code: 'TrP 22',
    muscleGerman: 'Vorderer Schienbeinmuskel',
    muscleLatin: 'M. tibialis anterior',
    regionIds: ['knie_schienbein'],
    bilateral: true,
    glbMuscleMeshes: ['shin_muscles'],
    anatomyLocation:
      'Oberes Drittel des Unterschenkels, direkt seitlich außen neben der harten Schienbeinkante.',
    palpationCue:
      'Tastet man die scharfe Schienbeinkante unterhalb des Knies und rutscht 1–2 Fingerbreit nach außen ins weiche Muskelbett.',
    referredPainDescription:
      'Strahlt entlang des Schienbeins nach unten über den Fußspann bis in den großen Zeh.',
    symptoms: [
      'Schienbeinkantensyndrom nach Gehen/Laufen',
      'Schmerz über dem Sprunggelenk und Großzeh',
      'Müdigkeit beim Anheben der Fußspitze',
    ],
    tool: 'Massageball',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 45,
    massageSteps: [
      'Nie direkt auf den Schienbeinknochen drücken, sondern leicht außen daneben ins weiche Muskelbett.',
      'Mit dem Ball oder Daumenknöchel langsam vom oberen Schienbein Richtung Knöchel ausstreichen.',
      'Empfindlichen Punkt 45 Sekunden drücken.',
    ],
    stretch: {
      title: 'Fußrücken-Dehnung im Fersensitz',
      targetMuscle: 'M. tibialis anterior',
      durationSec: 40,
      steps: [
        'Mit gestrecktem Fußrücken auf einer weichen Matte knien.',
        'Gesäß vorsichtig nach hinten auf die Fersen absetzen (bei Bedarf Hände seitlich abstützen).',
        'Optional Knie leicht anheben für intensiveren Zug.',
      ],
      breathingTip:
        'Langsam atmen und Druck über die Arme fein dosieren.',
    },
    posMale: { x: 0.193, y: 0.318, z: -0.019 },
    posFemale: { x: 0.152, y: 0.294, z: -0.016 },
    surfaceDir: { x: 0.61, y: -0.1, z: 0.78 },
  },
  {
    id: 'trp_gastrocnemius',
    code: 'TrP 23',
    muscleGerman: 'Zwillingswadenmuskel',
    muscleLatin: 'M. gastrocnemius',
    regionIds: ['wade_achillessehne'],
    bilateral: true,
    glbMuscleMeshes: ['calf'],
    anatomyLocation:
      'Oberer, kräftiger Wadenbauch (innerer und äußerer Wadenkopf) knapp unterhalb der Kniekehle.',
    palpationCue:
      'Stelle dich kurz auf die Zehenspitzen — am dicksten Punkt der oberen Wade treten die beiden Muskelköpfe deutlich hervor.',
    referredPainDescription:
      'Verursacht Schmerzen in der Wade, Kniekehle und bis ins Fußgewölbe (nächtliche Wadenkrämpfe).',
    symptoms: [
      'Nächtliche Wadenkrämpfe',
      'Stechen unter der Fußsohle beim ersten Schritt morgens',
      'Spannung beim Treppensteigen',
    ],
    tool: 'Faszienrolle',
    pressureLevel: 'Kräftig',
    recommendedDurationSec: 60,
    massageSteps: [
      'Auf dem Boden sitzen, Wade auf die Faszienrolle oder den Ball legen (anderes Bein zur Druckverstärkung darüber kreuzen).',
      'Langsam von der Achillessehne bis knapp unter die Kniekehle rollen.',
      'Schmerzpunkt 60 Sekunden halten und dabei den Fuß kreisen lassen.',
    ],
    stretch: {
      title: 'Waden-Dehnung an der Wand',
      targetMuscle: 'M. gastrocnemius',
      durationSec: 45,
      steps: [
        'Hände gegen eine Wand stützen, betroffenes Bein weit nach hinten stellen.',
        'Hinteres Knie gestreckt lassen und Ferse fest in den Boden drücken.',
        '45 Sekunden halten.',
      ],
      breathingTip:
        'Ferse bei jedem Ausatmen sanft schwerer in den Boden sinken lassen.',
    },
    posMale: { x: 0.154, y: 0.336, z: -0.127 },
    posFemale: { x: 0.13, y: 0.318, z: -0.111 },
    surfaceDir: { x: 0.04, y: 0.05, z: -1.0 },
  },
  {
    id: 'trp_soleus',
    code: 'TrP 24',
    muscleGerman: 'Schollenmuskel',
    muscleLatin: 'M. soleus',
    regionIds: ['wade_achillessehne'],
    bilateral: true,
    glbMuscleMeshes: ['calf'],
    anatomyLocation:
      'Tiefe untere Wadenmuskulatur knapp oberhalb des Übergangs zur Achillessehne.',
    palpationCue:
      'Gleite von der Ferse an der Achillessehne etwa eine Handbreit nach oben, genau dorthin, wo die Sehne in den unteren Wadenmuskel übergeht.',
    referredPainDescription:
      'Klassischer Auslöser für Schmerzen direkt an der Achillessehne und unter der Ferse.',
    symptoms: [
      'Achillessehnen-Schmerz ohne Entzündungszeichen',
      'Fersenschmerz beim Stehen und Laufen',
      'Gefühl verkürzter Waden bei Kniebeugen',
    ],
    tool: 'Massageball',
    pressureLevel: 'Kräftig',
    recommendedDurationSec: 50,
    massageSteps: [
      'Unterschenkel mit dem unteren Drittel der Wade auf einen Massageball legen.',
      'Ball leicht nach innen oder außen versetzen, um beide Ränder der Achillessehne abzudecken.',
      '50 Sekunden halten und Zehen langsam heranziehen und strecken.',
    ],
    stretch: {
      title: 'Tiefe Soleus-Dehnung (gebeugtes Knie)',
      targetMuscle: 'M. soleus',
      durationSec: 45,
      steps: [
        'In Schrittstellung nahe vor einer Wand stehen.',
        'Beide Knie leicht beugen, dabei die hintere Ferse fest am Boden lassen.',
        'Tiefer Zug direkt über der Achillessehne 45 Sekunden halten.',
      ],
      breathingTip: 'Knie stabil über der Fußmitte ausrichten.',
    },
    posMale: { x: 0.167, y: 0.218, z: -0.119 },
    posFemale: { x: 0.135, y: 0.204, z: -0.102 },
    surfaceDir: { x: 0.13, y: -0.11, z: -0.99 },
  },
];

export const TRIGGER_POINTS: TriggerPoint[] = [
  ...BASE_TRIGGER_POINTS,
  ...EXTRA_TRIGGER_POINTS,
];

const BASE_PAIN_REGIONS: PainRegion[] = [
  {
    id: 'schlaefe_kopfschmerz',
    title: 'Schläfe & Seitlicher Kopf',
    medicalRegion: 'Regio temporalis (Spannungskopfschmerz)',
    preferredView: 'front',
    summary:
      'Kopfschmerzen an der Schläfe und seitlich am Kopf entstehen sehr häufig durch übertragene Triggerpunkte im Schläfenmuskel, oberen Nacken und Kiefer.',
    typicalCauses: [
      'Lange Bildschirmarbeit mit vorgeschobenem Kopf',
      'Unbewusstes Zähnepressen bei Stress',
      'Zugluft im Nackenbereich',
    ],
    cameraFocusMale: {
      target: { x: 0, y: 1.54, z: 0.03 },
      position: { x: 0.42, y: 1.58, z: 0.72 },
    },
    cameraFocusFemale: {
      target: { x: 0, y: 1.49, z: 0.03 },
      position: { x: 0.4, y: 1.53, z: 0.7 },
    },
    painZones: [
      {
        centerMale: { x: 0.073, y: 1.571, z: 0.038 },
        centerFemale: { x: 0.073, y: 1.53, z: 0.044 },
        surfaceDir: { x: 0.95, y: 0.0, z: 0.31 },
        radius: 0.064,
        mirrorX: true,
      },
    ],
    primaryTriggerPointIds: ['trp_trapezius_upper', 'trp_temporalis'],
    triggerPointIds: [
      'trp_temporalis',
      'trp_trapezius_upper',
      'trp_scm',
      'trp_masseter',
      'trp_suboccipitales',
      'trp_splenius_capitis',
    ],
  },
  {
    id: 'nacken_hws',
    title: 'Nacken & Halswirbelsäule',
    medicalRegion: 'Regio cervicalis posterior & lateralis',
    preferredView: 'back',
    summary:
      'Verspannungen im Nackenbereich schränken oft die Kopfdrehung ein und senden ziehende Impulse bis hinter das Ohr.',
    typicalCauses: [
      'Hochgezogene Schultern am Schreibtisch',
      'Einseitiges Tragen schwerer Taschen',
      'Ungünstige Schlafposition',
    ],
    cameraFocusMale: {
      target: { x: 0, y: 1.44, z: -0.04 },
      position: { x: 0.28, y: 1.5, z: -0.84 },
    },
    cameraFocusFemale: {
      target: { x: 0, y: 1.4, z: -0.04 },
      position: { x: 0.28, y: 1.46, z: -0.8 },
    },
    painZones: [
      {
        centerMale: { x: 0, y: 1.45, z: -0.048 },
        centerFemale: { x: 0, y: 1.401, z: -0.051 },
        surfaceDir: { x: 0, y: 0.1, z: -0.99 },
        radius: 0.095,
        mirrorX: false,
      },
    ],
    primaryTriggerPointIds: ['trp_levator_scapulae', 'trp_trapezius_upper'],
    triggerPointIds: [
      'trp_trapezius_upper',
      'trp_levator_scapulae',
      'trp_suboccipitales',
      'trp_scaleni',
      'trp_splenius_capitis',
      'trp_scm',
      'trp_trapezius_lower',
    ],
  },
  {
    id: 'schulter_vorn',
    title: 'Vordere Schulter & Oberarm',
    medicalRegion: 'Regio deltoidea anterior',
    preferredView: 'front',
    summary:
      'Tiefer Schmerz an der Vorderseite der Schulter wird oft durch den hinteren Untergrätenmuskel (M. infraspinatus) oder den Brustmuskel ausgelöst.',
    typicalCauses: [
      'Überkopfsport oder Krafttraining',
      'Nach vorne eingerollte Schultern',
      'Seitliches Schlafen auf dem Arm',
    ],
    cameraFocusMale: {
      target: { x: 0.06, y: 1.33, z: 0.01 },
      position: { x: 0.44, y: 1.39, z: 0.94 },
    },
    cameraFocusFemale: {
      target: { x: 0.05, y: 1.28, z: 0.01 },
      position: { x: 0.42, y: 1.34, z: 0.9 },
    },
    painZones: [
      {
        centerMale: { x: 0.213, y: 1.334, z: 0.038 },
        centerFemale: { x: 0.18, y: 1.288, z: 0.017 },
        surfaceDir: { x: 0.62, y: 0.1, z: 0.78 },
        radius: 0.09,
        mirrorX: true,
      },
    ],
    primaryTriggerPointIds: ['trp_infraspinatus', 'trp_deltoid_anterior'],
    triggerPointIds: [
      'trp_infraspinatus',
      'trp_supraspinatus',
      'trp_subscapularis',
      'trp_deltoid_anterior',
      'trp_biceps_brachii',
      'trp_pectoralis_minor',
      'trp_pectoralis_major',
      'trp_teres_minor',
      'trp_deltoid_posterior',
    ],
  },
  {
    id: 'schulterblatt_ruecken',
    title: 'Schulterblatt & Oberer Rücken',
    medicalRegion: 'Regio scapularis & interscapularis',
    preferredView: 'back',
    summary:
      'Brennende Punkte zwischen den Schulterblättern oder direkt auf dem Schulterblatt zählen zu den häufigsten myofaszialen Beschwerden.',
    typicalCauses: [
      'Langes Sitzen ohne Rückenlehne',
      'Schwache obere Rückenmuskulatur',
      'Dauerstress mit flacher Brustatmung',
    ],
    cameraFocusMale: {
      target: { x: 0, y: 1.3, z: -0.06 },
      position: { x: 0.25, y: 1.36, z: -0.96 },
    },
    cameraFocusFemale: {
      target: { x: 0, y: 1.26, z: -0.06 },
      position: { x: 0.25, y: 1.32, z: -0.94 },
    },
    painZones: [
      {
        centerMale: { x: 0.098, y: 1.295, z: -0.123 },
        centerFemale: { x: 0.088, y: 1.258, z: -0.098 },
        surfaceDir: { x: 0.18, y: 0.0, z: -0.98 },
        radius: 0.105,
        mirrorX: true,
      },
    ],
    primaryTriggerPointIds: ['trp_rhomboideus', 'trp_trapezius_lower'],
    triggerPointIds: [
      'trp_infraspinatus',
      'trp_supraspinatus',
      'trp_rhomboideus',
      'trp_trapezius_lower',
      'trp_teres_minor',
      'trp_subscapularis',
      'trp_latissimus_dorsi',
      'trp_deltoid_posterior',
      'trp_levator_scapulae',
      'trp_serratus_post_inf',
      'trp_serratus_anterior',
      'trp_scaleni',
      'trp_triceps_brachii',
    ],
  },
  {
    id: 'brust_rippen',
    title: 'Brustkorb & Vordere Schulterfalte',
    medicalRegion: 'Regio pectoralis',
    preferredView: 'front',
    summary:
      'Verkürzte Brustmuskeln ziehen die Schultern nach vorne und erzeugen häufig ein Engegefühl bis in die Achselfalte.',
    typicalCauses: [
      'Vorgebeugte Haltung am Laptop',
      'Intensives Brusttraining ohne Ausgleich',
      'Schwere körperliche Vorhaltearbeit',
    ],
    cameraFocusMale: {
      target: { x: 0, y: 1.28, z: 0.05 },
      position: { x: 0.22, y: 1.34, z: 0.94 },
    },
    cameraFocusFemale: {
      target: { x: 0, y: 1.24, z: 0.04 },
      position: { x: 0.22, y: 1.3, z: 0.9 },
    },
    painZones: [
      {
        centerMale: { x: 0.104, y: 1.264, z: 0.111 },
        centerFemale: { x: 0.086, y: 1.238, z: 0.101 },
        surfaceDir: { x: 0.22, y: 0.18, z: 0.96 },
        radius: 0.1,
        mirrorX: true,
      },
    ],
    primaryTriggerPointIds: ['trp_pectoralis_major', 'trp_pectoralis_minor'],
    triggerPointIds: [
      'trp_pectoralis_major',
      'trp_pectoralis_minor',
      'trp_serratus_anterior',
      'trp_scaleni',
    ],
  },
  {
    id: 'ellenbogen_unterarm',
    title: 'Ellenbogen & Unterarm',
    medicalRegion: 'Regio cubitalis & antebrachii (Epicondylopathie)',
    preferredView: 'front',
    summary:
      'Typische Beschwerden des „Tennis-“ oder „Mausarms“ sitzen selten im Knochen selbst, sondern in Triggerpunkten der Unterarmstrecker.',
    typicalCauses: [
      'Dauerhafte Maus- und Tastaturnutzung',
      'Wiederholte Dreh- und Greifbewegungen',
      'Schläger- oder Klettersport',
    ],
    cameraFocusMale: {
      target: { x: 0.24, y: 1.04, z: 0.01 },
      position: { x: 0.86, y: 1.12, z: 0.68 },
    },
    cameraFocusFemale: {
      target: { x: 0.2, y: 1.02, z: -0.02 },
      position: { x: 0.8, y: 1.1, z: 0.65 },
    },
    painZones: [
      {
        centerMale: { x: 0.336, y: 1.044, z: 0.005 },
        centerFemale: { x: 0.285, y: 1.018, z: -0.036 },
        surfaceDir: { x: 0.78, y: 0.08, z: 0.62 },
        radius: 0.082,
        mirrorX: true,
      },
    ],
    primaryTriggerPointIds: ['trp_extensor_carpi', 'trp_supinator'],
    triggerPointIds: [
      'trp_supinator',
      'trp_extensor_carpi',
      'trp_brachioradialis',
      'trp_brachialis',
      'trp_pronator_teres',
      'trp_flexor_carpi',
      'trp_triceps_brachii',
      'trp_biceps_brachii',
      'trp_latissimus_dorsi',
    ],
  },
  {
    id: 'handgelenk_hand',
    title: 'Handgelenk & Handrücken',
    medicalRegion: 'Regio carpalis & manus',
    preferredView: 'front',
    summary:
      'Schmerzen im Handgelenk oder Daumenballen haben ihre Ursache häufig ein Stück weiter oben im mittleren Unterarm.',
    typicalCauses: [
      'Abgeknicktes Handgelenk an der Tastatur',
      'Monotone Smartphone-Daumenbewegung',
      'Handwerkliche Feinarbeit',
    ],
    cameraFocusMale: {
      target: { x: 0.3, y: 0.89, z: 0.05 },
      position: { x: 0.92, y: 0.97, z: 0.7 },
    },
    cameraFocusFemale: {
      target: { x: 0.26, y: 0.88, z: 0.01 },
      position: { x: 0.86, y: 0.95, z: 0.66 },
    },
    painZones: [
      {
        centerMale: { x: 0.373, y: 0.884, z: 0.077 },
        centerFemale: { x: 0.34, y: 0.875, z: 0.022 },
        surfaceDir: { x: 0.52, y: 0.0, z: 0.85 },
        radius: 0.075,
        mirrorX: true,
      },
    ],
    primaryTriggerPointIds: ['trp_extensor_carpi', 'trp_adductor_pollicis'],
    triggerPointIds: [
      'trp_adductor_pollicis',
      'trp_brachialis',
      'trp_pronator_teres',
      'trp_supinator',
      'trp_flexor_carpi',
      'trp_extensor_carpi',
      'trp_brachioradialis',
      'trp_subscapularis',
    ],
  },
  {
    id: 'lendenwirbel_kreuz',
    title: 'Unterer Rücken & Lendenbereich',
    medicalRegion: 'Regio lumbalis (LWS)',
    preferredView: 'back',
    summary:
      'Kreuzschmerzen entstehen durch ein Zusammenspiel aus tiefliegenden Lendenmuskeln, Rückenstreckern und oft verkürzten Hüftbeugern.',
    typicalCauses: [
      'Stundenlanges Sitzen mit verkürztem Hüftbeuger',
      'Heben mit rundem Rücken',
      'Einseitige Belastung im Alltag',
    ],
    cameraFocusMale: {
      target: { x: 0, y: 1.03, z: -0.06 },
      position: { x: 0.24, y: 1.09, z: -1.0 },
    },
    cameraFocusFemale: {
      target: { x: 0, y: 1.02, z: -0.05 },
      position: { x: 0.24, y: 1.08, z: -0.96 },
    },
    painZones: [
      {
        centerMale: { x: 0, y: 1.036, z: -0.074 },
        centerFemale: { x: 0, y: 1.01, z: -0.052 },
        surfaceDir: { x: 0, y: 0, z: -1 },
        radius: 0.115,
        mirrorX: false,
      },
    ],
    primaryTriggerPointIds: ['trp_quadratus_lumborum', 'trp_gluteus_medius'],
    triggerPointIds: [
      'trp_quadratus_lumborum',
      'trp_erector_spinae',
      'trp_serratus_post_inf',
      'trp_iliopsoas',
      'trp_gluteus_medius',
      'trp_gluteus_maximus',
      'trp_obliquus_externus',
      'trp_rectus_abdominis',
    ],
  },
  {
    id: 'bauch_leiste',
    title: 'Bauch & Leistenregion',
    medicalRegion: 'Regio abdominalis & inguinalis',
    preferredView: 'front',
    summary:
      'Tiefe Bauch- oder Leistenbeschwerden stehen häufig im Zusammenhang mit dem Hüftbeuger (M. iliopsoas), den Bauchmuskeln und den oberen Adduktoren.',
    typicalCauses: [
      'Verkürzter Hüftbeuger durch viel Sitzen',
      'Intensive Lauf- oder Fußballbelastung',
      'Überlastung bei Rumpfbeugen',
    ],
    cameraFocusMale: {
      target: { x: 0, y: 0.96, z: 0.05 },
      position: { x: 0.22, y: 1.03, z: 0.98 },
    },
    cameraFocusFemale: {
      target: { x: 0, y: 0.95, z: 0.05 },
      position: { x: 0.22, y: 1.01, z: 0.95 },
    },
    painZones: [
      {
        centerMale: { x: 0, y: 0.995, z: 0.12 },
        centerFemale: { x: 0, y: 0.981, z: 0.112 },
        surfaceDir: { x: 0, y: 0, z: 1 },
        radius: 0.105,
        mirrorX: false,
      },
      {
        centerMale: { x: 0, y: 0.905, z: 0.11 },
        centerFemale: { x: 0, y: 0.878, z: 0.092 },
        surfaceDir: { x: 0, y: -0.18, z: 0.98 },
        radius: 0.095,
        mirrorX: false,
      },
    ],
    primaryTriggerPointIds: ['trp_iliopsoas', 'trp_obliquus_externus'],
    triggerPointIds: [
      'trp_iliopsoas',
      'trp_obliquus_externus',
      'trp_adductor_magnus',
      'trp_rectus_abdominis',
    ],
  },
  {
    id: 'gesaess_ischias',
    title: 'Gesäß & Ischias-Region',
    medicalRegion: 'Regio glutealis',
    preferredView: 'back',
    summary:
      'Ein verspannter M. piriformis kann Druck auf den Ischiasnerv ausüben und ein tiefes Ziehen bis ins Bein verursachen.',
    typicalCauses: [
      'Sitzen mit überschlagenen Beinen oder Geldbörse in der Tasche',
      'Langes Autofahren',
      'Lauftraining auf hartem Untergrund',
    ],
    cameraFocusMale: {
      target: { x: 0, y: 0.89, z: -0.07 },
      position: { x: 0.28, y: 0.95, z: -1.04 },
    },
    cameraFocusFemale: {
      target: { x: 0, y: 0.88, z: -0.08 },
      position: { x: 0.28, y: 0.94, z: -1.0 },
    },
    painZones: [
      {
        centerMale: { x: 0.089, y: 0.875, z: -0.116 },
        centerFemale: { x: 0.091, y: 0.86, z: -0.126 },
        surfaceDir: { x: 0.28, y: 0, z: -0.96 },
        radius: 0.11,
        mirrorX: true,
      },
    ],
    primaryTriggerPointIds: ['trp_piriformis', 'trp_gluteus_minimus'],
    triggerPointIds: [
      'trp_piriformis',
      'trp_gluteus_minimus',
      'trp_gluteus_medius',
      'trp_gluteus_maximus',
      'trp_quadratus_lumborum',
    ],
  },
  {
    id: 'oberschenkel_vorn',
    title: 'Vorderer Oberschenkel',
    medicalRegion: 'Regio femoris anterior',
    preferredView: 'front',
    summary:
      'Triggerpunkte im großen vorderen Oberschenkelmuskel projizieren überraschend oft Schmerz direkt in die Kniescheibe.',
    typicalCauses: [
      'Bergablaufen oder intensive Kniebeugen',
      'Radfahren mit niedriger Sattelposition',
      'Langes Hocken',
    ],
    cameraFocusMale: {
      target: { x: 0, y: 0.68, z: 0.02 },
      position: { x: 0.26, y: 0.76, z: 1.08 },
    },
    cameraFocusFemale: {
      target: { x: 0, y: 0.68, z: 0.02 },
      position: { x: 0.26, y: 0.75, z: 1.05 },
    },
    painZones: [
      {
        centerMale: { x: 0.122, y: 0.675, z: 0.094 },
        centerFemale: { x: 0.108, y: 0.668, z: 0.075 },
        surfaceDir: { x: 0.08, y: 0, z: 0.99 },
        radius: 0.105,
        mirrorX: true,
      },
    ],
    primaryTriggerPointIds: ['trp_rectus_femoris', 'trp_vastus_lateralis'],
    triggerPointIds: [
      'trp_rectus_femoris',
      'trp_vastus_medialis',
      'trp_vastus_lateralis',
      'trp_adductor_magnus',
      'trp_tfl',
    ],
  },
  {
    id: 'oberschenkel_hinten',
    title: 'Hinterer Oberschenkel',
    medicalRegion: 'Regio femoris posterior',
    preferredView: 'back',
    summary:
      'Verkürzte und überlastete hintere Oberschenkelmuskeln lösen Schmerzen an der Sitzkante sowie in der Kniekehle aus.',
    typicalCauses: [
      'Drückende Stuhlkante beim langen Sitzen',
      'Sprints ohne ausreichende Erwärmung',
      'Fehlende Hüftbeweglichkeit',
    ],
    cameraFocusMale: {
      target: { x: 0, y: 0.63, z: -0.04 },
      position: { x: 0.26, y: 0.72, z: -1.08 },
    },
    cameraFocusFemale: {
      target: { x: 0, y: 0.63, z: -0.05 },
      position: { x: 0.26, y: 0.71, z: -1.05 },
    },
    painZones: [
      {
        centerMale: { x: 0.122, y: 0.618, z: -0.083 },
        centerFemale: { x: 0.111, y: 0.612, z: -0.083 },
        surfaceDir: { x: 0.18, y: 0, z: -0.98 },
        radius: 0.105,
        mirrorX: true,
      },
    ],
    primaryTriggerPointIds: ['trp_biceps_femoris', 'trp_semitendinosus'],
    triggerPointIds: [
      'trp_biceps_femoris',
      'trp_semitendinosus',
      'trp_popliteus',
      'trp_gluteus_minimus',
      'trp_piriformis',
    ],
  },
  {
    id: 'knie_schienbein',
    title: 'Vorderes Schienbein',
    medicalRegion: 'Regio cruris anterior',
    preferredView: 'front',
    summary:
      'Schienbeinschmerzen und Ziehen am vorderen Unterschenkel entstehen klassisch durch überlastete Fuß- und Zehenheber entlang der äußeren Schienbeinkante.',
    typicalCauses: [
      'Lauftraining auf Asphalt mit festem Schuhwerk',
      'Langes Stehen oder bergab Wandern',
      'Schneller Trainingsaufbau mit hoher Belastung der Fußheber',
    ],
    cameraFocusMale: {
      target: { x: 0, y: 0.32, z: 0.02 },
      position: { x: 0.26, y: 0.4, z: 0.98 },
    },
    cameraFocusFemale: {
      target: { x: 0, y: 0.31, z: 0.02 },
      position: { x: 0.26, y: 0.39, z: 0.95 },
    },
    painZones: [
      {
        centerMale: { x: 0.172, y: 0.315, z: -0.014 },
        centerFemale: { x: 0.138, y: 0.305, z: -0.008 },
        surfaceDir: { x: 0.18, y: -0.15, z: 0.97 },
        radius: 0.092,
        mirrorX: true,
      },
    ],
    primaryTriggerPointIds: ['trp_tibialis_anterior', 'trp_extensor_digitorum_longus'],
    triggerPointIds: [
      'trp_tibialis_anterior',
      'trp_extensor_digitorum_longus',
      'trp_peroneus_longus',
      'trp_rectus_femoris',
    ],
  },
  {
    id: 'wade_achillessehne',
    title: 'Wade, Achillessehne & Ferse',
    medicalRegion: 'Regio suralis & calcanea',
    preferredView: 'back',
    summary:
      'Tiefe Triggerpunkte in Zwillingswaden-, Schollen- und hinterem Schienbeinmuskel sind eine häufige Ursache für Achillessehnen- und Fersenschmerzen.',
    typicalCauses: [
      'Lauf- oder Sprungbelastung ohne Dehnung',
      'Häufiges Tragen von Schuhen mit Absatz',
      'Langes Stehen auf hartem Boden',
    ],
    cameraFocusMale: {
      target: { x: 0, y: 0.27, z: -0.04 },
      position: { x: 0.28, y: 0.36, z: -1.0 },
    },
    cameraFocusFemale: {
      target: { x: 0, y: 0.28, z: -0.04 },
      position: { x: 0.28, y: 0.37, z: -0.98 },
    },
    painZones: [
      {
        centerMale: { x: 0.162, y: 0.282, z: -0.124 },
        centerFemale: { x: 0.134, y: 0.275, z: -0.108 },
        surfaceDir: { x: 0.1, y: 0, z: -0.99 },
        radius: 0.1,
        mirrorX: true,
      },
    ],
    primaryTriggerPointIds: ['trp_gastrocnemius', 'trp_soleus'],
    triggerPointIds: [
      'trp_gastrocnemius',
      'trp_soleus',
      'trp_tibialis_posterior',
      'trp_peroneus_longus',
      'trp_abductor_hallucis',
      'trp_popliteus',
    ],
  },
];

const ALL_REGION_LOOKUP = new Map<string, PainRegion>(
  [...BASE_PAIN_REGIONS, ...EXTRA_PAIN_REGIONS].map((r) => [r.id, r]),
);

const REGION_ORDER: string[] = [
  'stirn_vorderkopf',
  'schlaefe_kopfschmerz',
  'kiefer_gesicht',
  'hinterkopf_schaedelbasis',
  'hals_vorn_seite',
  'nacken_hws',
  'schulter_vorn',
  'schulter_hinten_oberarm',
  'schulterblatt_ruecken',
  'mittlerer_ruecken_bws',
  'brust_rippen',
  'ellenbogen_unterarm',
  'handgelenk_hand',
  'lendenwirbel_kreuz',
  'bauch_leiste',
  'gesaess_ischias',
  'huefte_itband',
  'oberschenkel_vorn',
  'oberschenkel_innen',
  'oberschenkel_hinten',
  'knie_vorn',
  'kniekehle_hinten',
  'knie_schienbein',
  'wade_achillessehne',
  'knoechel_fusssohle',
  'fussruecken_zehen',
];

export const PAIN_REGIONS: PainRegion[] = REGION_ORDER.map((id) =>
  ALL_REGION_LOOKUP.get(id),
).filter((r): r is PainRegion => Boolean(r));

export function getTriggerPointsForRegion(regionId: string): TriggerPoint[] {
  const region = PAIN_REGIONS.find((r) => r.id === regionId);
  if (!region) return [];
  return region.triggerPointIds
    .map((id) => TRIGGER_POINTS.find((tp) => tp.id === id))
    .filter((tp): tp is TriggerPoint => Boolean(tp));
}

/**
 * Anatomical convention in open-anatomy-3d GLB:
 * Facing +Z: anatomical left (_l) is +X, anatomical right (_r) is -X.
 */
export function getPointPosition(
  point: TriggerPoint,
  gender: BodyGender,
  side: 'left' | 'right' = 'left',
): Vec3Tuple {
  const base = gender === 'male' ? point.posMale : point.posFemale;
  return {
    x: side === 'left' ? Math.abs(base.x) : -Math.abs(base.x),
    y: base.y,
    z: base.z,
  };
}

export function getPointSurfaceDir(
  point: TriggerPoint,
  side: 'left' | 'right' = 'left',
): Vec3Tuple {
  const d = point.surfaceDir;
  return {
    x: side === 'left' ? d.x : -d.x,
    y: d.y,
    z: d.z,
  };
}
