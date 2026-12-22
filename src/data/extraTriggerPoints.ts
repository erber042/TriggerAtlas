import type { PainRegion, TriggerPoint } from './triggerPoints';

/**
 * 34 clinically grounded Travell & Simons trigger points (TrP 25 – TrP 58),
 * raycast-calibrated to both Dan Ulrich male (0..1.690m) and female (0..1.639m) GLBs.
 */
export const EXTRA_TRIGGER_POINTS: TriggerPoint[] = [
  {
    id: 'trp_masseter',
    code: 'TrP 25',
    muscleGerman: 'Kaumuskel',
    muscleLatin: 'M. masseter',
    regionIds: ['kiefer_gesicht', 'schlaefe_kopfschmerz'],
    bilateral: true,
    glbMuscleMeshes: ['masseter'],
    anatomyLocation:
      'Kräftiger Kiefermuskel zwischen Jochbogen und äußerem Unterkieferwinkel.',
    palpationCue:
      'Zähne kurz leicht zusammenbeißen: Direkt vor dem Ohrläppchen unterhalb des Jochbogens wölbt sich der feste Muskelbauch deutlich vor.',
    referredPainDescription:
      'Strahlt intensiv in obere und untere Backenzähne, ins Kiefergelenk, tief ins Ohr (Druck- oder Tinnitusgefühl) sowie über die Augenbraue.',
    symptoms: [
      'Kieferschmerzen und Knacken beim Kauen (CMD)',
      'Morgendliche Verspannung durch Zähneknirschen',
      'Dumpfer Ohren- oder Zahnschmerz ohne zahnärztlichen Befund',
    ],
    tool: 'Daumen / Fingerknöchel',
    pressureLevel: 'Sanft',
    recommendedDurationSec: 40,
    massageSteps: [
      'Mund leicht entspannt öffnen (ca. ein Finger breit), damit die Zähne sich nicht berühren.',
      'Zeige- und Mittelfinger flach unterhalb des Jochbogens auf den Muskelbauch legen.',
      'Mit sanftem Druck langsam Richtung Kieferwinkel streichen und empfindliche Knoten 40 Sekunden ruhig halten.',
      'Während des Haltens den Unterkiefer behutsam 2–3 mm nach links und rechts lösen.',
    ],
    stretch: {
      title: 'Sanfte Kieferöffnung',
      targetMuscle: 'M. masseter & M. temporalis',
      durationSec: 30,
      steps: [
        'Zungenspitze locker an den vorderen Gaumen direkt hinter die Schneidezähne legen.',
        'Mund langsam so weit öffnen, wie die Zungenspitze am Gaumen bleiben kann.',
        'Position schmerzfrei halten und Gesichtsmuskulatur bewusst weich lassen.',
      ],
      breathingTip: 'Ruhig durch die Nase ein- und mit weichem Kiefer langsam ausatmen.',
    },
    posMale: { x: 0.063, y: 1.505, z: 0.052 },
    posFemale: { x: 0.061, y: 1.462, z: 0.05 },
    surfaceDir: { x: 0.85, y: -0.05, z: 0.52 },
  },
  {
    id: 'trp_suboccipitales',
    code: 'TrP 26',
    muscleGerman: 'Kurze Nackenmuskeln (Schädelbasis)',
    muscleLatin: 'Mm. suboccipitales',
    regionIds: ['hinterkopf_schaedelbasis', 'nacken_hws', 'schlaefe_kopfschmerz'],
    bilateral: true,
    glbMuscleMeshes: ['neck_muscles'],
    anatomyLocation:
      'Tief liegende kleine Muskelgruppe direkt unter dem unteren Hinterhauptsknochen zwischen Schädelbasis und erstem Halswirbel.',
    palpationCue:
      'Mit den Fingerspitzen am Hinterkopf nach unten gleiten, bis sie direkt unter der knöchernen Schädelkante in die weiche Nackengrube einsinken.',
    referredPainDescription:
      'Erzeugt das klassische „Widderhorn“-Kopfschmerzmuster vom Hinterkopf bogenförmig über den Schädel bis tief hinter das Auge und in die Stirn.',
    symptoms: [
      'Dumpfer Kopfschmerz vom Hinterkopf bis hinter die Augen',
      'Schwindelgefühl und Konzentrationsmüdigkeit bei Bildschirmarbeit',
      'Eingeschränktes feines Nicken und Drehen des Kopfes',
    ],
    tool: 'Doppelball',
    pressureLevel: 'Sanft',
    recommendedDurationSec: 50,
    massageSteps: [
      'Auf dem Rücken liegen und den Doppelball exakt unter den unteren Rand des Hinterhauptsknochens legen.',
      'Gewicht des Kopfes vollständig abgeben, ohne aktiv gegenzudrücken.',
      'Sehr kleine, langsame Ja- und Nein-Bewegungen (5 mm) ausführen und empfindliche Stellen 50 Sekunden ruhig halten.',
    ],
    stretch: {
      title: 'Doppelkinn-Längung der Schädelbasis',
      targetMuscle: 'Mm. suboccipitales',
      durationSec: 35,
      steps: [
        'Aufrecht sitzen und den Blick geradeaus richten.',
        'Das Kinn horizontal nach hinten ziehen (sanftes Doppelkinn) und gleichzeitig den Hinterkopf Richtung Decke strecken.',
        'Den sanften Zug direkt unterhalb der Schädelkante 35 Sekunden halten.',
      ],
      breathingTip: 'Beim Ausatmen die Schultern sinken lassen, ohne die Nackenlänge zu verlieren.',
    },
    posMale: { x: 0.025, y: 1.512, z: -0.036 },
    posFemale: { x: 0.021, y: 1.466, z: -0.032 },
    surfaceDir: { x: 0.25, y: -0.15, z: -0.95 },
  },
  {
    id: 'trp_scaleni',
    code: 'TrP 27',
    muscleGerman: 'Treppenmuskeln',
    muscleLatin: 'Mm. scaleni (anterior, medius, posterior)',
    regionIds: ['nacken_hws', 'brust_rippen', 'schulterblatt_ruecken'],
    bilateral: true,
    glbMuscleMeshes: ['neck_muscles'],
    anatomyLocation:
      'Seitliche Halsmuskelgruppe hinter dem Großen Kopfwender, zieht von der Halswirbelsäule zur ersten und zweiten Rippe.',
    palpationCue:
      'Finger seitlich hinter den Kopfwender oberhalb des Schlüsselbeins legen und kurz tief einatmen — die schrägen Muskelstränge spannen sich spürbar an.',
    referredPainDescription:
      'Strahlt in die vordere Brustwand, an den inneren Schulterblattrand sowie den gesamten Arm hinab bis in Daumen und Zeigefinger.',
    symptoms: [
      'Ziehen oder Kribbeln in Oberarm, Daumen und Zeigefinger',
      'Schmerz am inneren Schulterblattrand und oberer Brust',
      'Verstärkung bei flacher Stress- oder Brustatmung',
    ],
    tool: 'Daumen / Fingerknöchel',
    pressureLevel: 'Sanft',
    recommendedDurationSec: 35,
    massageSteps: [
      'Kopf leicht zur behandelten Seite neigen, um den Großen Kopfwender weich zu machen.',
      'Mit zwei Fingerkuppen sehr behutsam hinter dem Kopfwender entlang Richtung Schlüsselbein tasten (keinen Puls abdrücken!).',
      'Feste Stränge mit sanftem Druck 35 Sekunden halten oder langsam ausstreichen.',
    ],
    stretch: {
      title: 'Sanfte Scaleni-Dehnung',
      targetMuscle: 'Mm. scaleni',
      durationSec: 35,
      steps: [
        'Hand der Gegenseite flach unterhalb des Schlüsselbeins auflegen und sanft nach unten fixieren.',
        'Kopf zur Gegenseite neigen und das Kinn leicht schräg nach oben drehen.',
        'Sanfte Dehnung an der seitlichen Halsvorderseite 35 Sekunden halten.',
      ],
      breathingTip: 'Tief in den Bauch atmen, damit der obere Brustkorb sich entspannt.',
    },
    posMale: { x: 0.067, y: 1.43, z: 0.012 },
    posFemale: { x: 0.057, y: 1.385, z: 0.008 },
    surfaceDir: { x: 0.92, y: 0.12, z: 0.37 },
  },
  {
    id: 'trp_supraspinatus',
    code: 'TrP 28',
    muscleGerman: 'Obergrätenmuskel',
    muscleLatin: 'M. supraspinatus',
    regionIds: ['schulter_vorn', 'schulterblatt_ruecken'],
    bilateral: true,
    glbMuscleMeshes: ['supraspinatus'],
    anatomyLocation:
      'Liegt in der knöchernen Mulde oberhalb der Schulterblattgräte direkt unter dem oberen Kapuzenmuskel.',
    palpationCue:
      'Die harte Knochenleiste quer über das obere Schulterblatt ertasten und direkt darüber in die tiefe Muskelmulde drücken.',
    referredPainDescription:
      'Sendet einen tiefen, dumpfen Schmerz mitten in die äußere Schulter (Deltamuskel) sowie seitlich am Oberarm bis zum Ellenbogen.',
    symptoms: [
      'Schmerzhafter Bogen beim seitlichen Anheben des Arms',
      'Tiefer Schulterschmerz beim Liegen auf der betroffenen Seite',
      'Klicken oder Schwäche beim Überkopf-Greifen',
    ],
    tool: 'Massageball',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 45,
    massageSteps: [
      'Massageball oberhalb der Schulterblattgräte gegen eine Wand oder Türzarge positionieren.',
      'Oberkörper leicht vorbeugen, damit der Druck von schräg oben in die Mulde wirkt.',
      'Langsam zwischen Schulterblatt-Innenrand und Schulterdach abrollen und den schmerzhaftesten Punkt 45 Sekunden halten.',
    ],
    stretch: {
      title: 'Rückseitige Schulter-Querführung',
      targetMuscle: 'M. supraspinatus',
      durationSec: 40,
      steps: [
        'Betroffenen Arm hinter dem Rücken locker zur Gegenseite führen.',
        'Mit der anderen Hand am Handgelenk fassen und sanft seitlich ziehen, während die Schulter tief bleibt.',
        'Kopf leicht zur Gegenseite neigen, um den Zug zu intensivieren.',
      ],
      breathingTip: 'Gleichmäßig ausatmen und die Schulter bewusst vom Ohr wegschieben.',
    },
    posMale: { x: 0.106, y: 1.389, z: -0.092 },
    posFemale: { x: 0.095, y: 1.346, z: -0.081 },
    surfaceDir: { x: 0.22, y: 0.65, z: -0.73 },
  },
  {
    id: 'trp_subscapularis',
    code: 'TrP 29',
    muscleGerman: 'Unterschulterblattmuskel',
    muscleLatin: 'M. subscapularis',
    regionIds: ['schulterblatt_ruecken', 'schulter_vorn', 'handgelenk_hand'],
    bilateral: true,
    glbMuscleMeshes: ['subscapularis'],
    anatomyLocation:
      'Bedeckt die tiefe Vorderfläche des Schulterblatts zwischen Schulterblatt und Brustkorb; tastbar über die hintere Achselfalte.',
    palpationCue:
      'Arm locker nach vorne ablegen, mit den Fingern der Gegenseite in die Achselhöhle greifen und gegen die Rückwand (Vorderseite des Schulterblatts) tasten.',
    referredPainDescription:
      'Schlüsselmuskel bei „Frozen Shoulder“: verursacht ein tiefes Schmerzband an der Schulterrückseite, am Oberarm und wie ein Armband rund um das Handgelenk.',
    symptoms: [
      'Stark eingeschränkte Außenrotation und Armhebung („Frozen Shoulder“)',
      'Tiefer Schmerz an der hinteren Schulter auch in Ruhe',
      'Bandförmiger Schmerz rund um das Handgelenk',
    ],
    tool: 'Daumen / Fingerknöchel',
    pressureLevel: 'Sanft',
    recommendedDurationSec: 45,
    massageSteps: [
      'Auf dem Rücken liegen oder den Arm entspannt auf einem Kissen abstützen.',
      'Mit dem Daumen der Gegenseite behutsam seitlich unter den äußeren Schulterblattrand in der Achsel gleiten.',
      'Bei typischem tiefem Druckschmerz sanften, ruhigen Druck 45 Sekunden halten — nicht ruckartig drücken.',
    ],
    stretch: {
      title: 'Türrahmen-Außenrotation',
      targetMuscle: 'M. subscapularis',
      durationSec: 40,
      steps: [
        'Ellenbogen im 90°-Winkel seitlich auf Schulterhöhe an einen Türrahmen legen.',
        'Oberkörper langsam und kontrolliert nach vorne und leicht weg vom Arm drehen.',
        'Sanfte Öffnung in der tiefen vorderen Schulter 40 Sekunden halten.',
      ],
      breathingTip: 'Beim Ausatmen die vordere Schulter weich nach hinten öffnen.',
    },
    posMale: { x: 0.184, y: 1.241, z: -0.084 },
    posFemale: { x: 0.138, y: 1.211, z: -0.052 },
    surfaceDir: { x: 0.55, y: -0.1, z: -0.83 },
  },
  {
    id: 'trp_teres_minor',
    code: 'TrP 30',
    muscleGerman: 'Kleiner Rundmuskel',
    muscleLatin: 'M. teres minor',
    regionIds: ['schulterblatt_ruecken', 'schulter_vorn'],
    bilateral: true,
    glbMuscleMeshes: ['teres_minor'],
    anatomyLocation:
      'Schmaler Rotatorenmanschetten-Muskel am äußeren Schulterblattrand direkt unterhalb des Untergrätenmuskels.',
    palpationCue:
      'Zwei Finger breit unterhalb der hinteren Achselfalte entlang der äußeren Kante des Schulterblatts nach einem festen, erbsengroßen Strang suchen.',
    referredPainDescription:
      'Löst einen scharf begrenzten, tief stechenden Schmerz exakt an der hinteren Schulterkapsel aus, teils mit Kribbeln im Ring- und Kleinfinger.',
    symptoms: [
      'Punktuell stechender Schmerz an der Schulter-Rückseite',
      'Beschwerden beim Griff in die Gesäßtasche oder zum Rücken',
      'Verbleibender Restschmerz nach Behandlung des M. infraspinatus',
    ],
    tool: 'Massageball',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 45,
    massageSteps: [
      'Mit dem Rücken schräg an einer Wand stehen und den Massageball genau an den äußeren Rand des Schulterblatts legen.',
      'Arm locker vor der Brust verschränken, um den Muskel freizulegen.',
      'In kleinen Bewegungen die Außenkante abrollen und den empfindlichsten Punkt 45 Sekunden halten.',
    ],
    stretch: {
      title: 'Sleeper-Stretch (Hintere Kapsel)',
      targetMuscle: 'M. teres minor & M. infraspinatus',
      durationSec: 40,
      steps: [
        'In Seitenlage auf der betroffenen Schulter liegen, Oberarm im 90°-Winkel nach vorne strecken und Ellenbogen 90° beugen.',
        'Mit der freien Hand den Unterarm sanft Richtung Boden drücken.',
        'Nur bis zum angenehmen Zug an der hinteren Schulter gehen und 40 Sekunden halten.',
      ],
      breathingTip: 'Langsam ausatmen und Schulterblatt stabil an der Unterlage halten.',
    },
    posMale: { x: 0.172, y: 1.297, z: -0.109 },
    posFemale: { x: 0.14, y: 1.26, z: -0.088 },
    surfaceDir: { x: 0.55, y: -0.05, z: -0.83 },
  },
  {
    id: 'trp_trapezius_lower',
    code: 'TrP 31',
    muscleGerman: 'Unterer Kapuzenmuskel',
    muscleLatin: 'M. trapezius (Pars ascendens)',
    regionIds: ['schulterblatt_ruecken', 'hinterkopf_schaedelbasis', 'nacken_hws'],
    bilateral: true,
    glbMuscleMeshes: ['trapezius'],
    anatomyLocation:
      'Unterer dreieckiger Anteil des Kapuzenmuskels zwischen unterem Schulterblattwinkel und mittlerer Brustwirbelsäule.',
    palpationCue:
      'Entlang der gedachten Linie vom unteren Schulterblatt-Innenrand schräg abwärts zur Wirbelsäule nach einem tief brennenden Druckpunkt tasten.',
    referredPainDescription:
      'Projiziert überraschend weit nach oben in den oberen Nacken, die Schädelbasis, das Schulterdach sowie brennend zwischen die Schulterblätter.',
    symptoms: [
      'Brennender Schmerz im oberen Nacken trotz lokaler Nackenmassage',
      'Tiefer Druckpunkt neben der mittleren Brustwirbelsäule',
      'Ermüdungsschmerz im Rücken bei längerem aufrechtem Sitzen',
    ],
    tool: 'Massageball',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 50,
    massageSteps: [
      'Massageball neben der mittleren Brustwirbelsäule (nicht direkt auf den Dornfortsätzen) gegen die Wand drücken.',
      'Arme vor der Brust umarmen, damit die Schulterblätter auseinandergleiten.',
      'Empfindlichen Punkt 50 Sekunden mit gleichmäßigem Druck halten und tief ausatmen.',
    ],
    stretch: {
      title: 'Katzenbuckel-Schulterblattöffnung',
      targetMuscle: 'M. trapezius pars ascendens',
      durationSec: 40,
      steps: [
        'Hände vor der Brust ineinander verschränken und die Arme gestreckt nach vorne schieben.',
        'Oberen Rücken sanft runden und das Kinn locker Richtung Brustbein senken.',
        'Den weiten Zug zwischen den Schulterblättern 40 Sekunden halten.',
      ],
      breathingTip: 'Tief in den hinteren Brustkorb einatmen, um die Rippenbögen zu weiten.',
    },
    posMale: { x: 0.054, y: 1.2, z: -0.112 },
    posFemale: { x: 0.046, y: 1.17, z: -0.082 },
    surfaceDir: { x: 0.15, y: 0.0, z: -0.99 },
  },
  {
    id: 'trp_latissimus_dorsi',
    code: 'TrP 32',
    muscleGerman: 'Breiter Rückenmuskel',
    muscleLatin: 'M. latissimus dorsi',
    regionIds: ['schulterblatt_ruecken', 'ellenbogen_unterarm'],
    bilateral: true,
    glbMuscleMeshes: ['latissimus_dorsi'],
    anatomyLocation:
      'Großer flächiger Rückenmuskel an der seitlichen Rumpfrückseite von der hinteren Achselfalte bis zum Becken.',
    palpationCue:
      'Arm leicht anheben und den dicken Muskelwulst an der hinteren Achselfalte entlang der seitlichen Rippen zwischen Daumen und Fingern greifen.',
    referredPainDescription:
      'Verursacht hartnäckigen Schmerz direkt am unteren Schulterblattwinkel, der bis an die Rückseite von Oberarm, Unterarm sowie Ring- und Kleinfinger zieht.',
    symptoms: [
      'Dumpfer, anhaltender Schmerz unterhalb des Schulterblatts',
      'Ziehen beim Strecken der Arme weit über den Kopf',
      'Ausstrahlung über die Arm-Innenseite bis in den kleinen Finger',
    ],
    tool: 'Faszienrolle',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 50,
    massageSteps: [
      'In Seitenlage eine Faszienrolle knapp unterhalb der Achselhöhle quer unter den seitlichen Rücken legen.',
      'Unteren Arm locker nach oben ausstrecken und Oberkörper leicht nach hinten drehen.',
      'Langsam über den Bereich neben dem Schulterblatt rollen und druckempfindliche Stellen 50 Sekunden halten.',
    ],
    stretch: {
      title: 'Seitliche Latissimus-Streckung',
      targetMuscle: 'M. latissimus dorsi',
      durationSec: 40,
      steps: [
        'Mit der Hand auf Kopfhöhe an einem Türrahmen festhalten.',
        'Hüfte seitlich vom Türrahmen wegschieben und Oberkörper leicht nach vorne beugen.',
        'Langen Zug von der Achsel bis zur Flanke 40 Sekunden halten.',
      ],
      breathingTip: 'In die gedehnte Flanke einatmen und mit dem Ausatmen sanft tiefer sinken.',
    },
    posMale: { x: 0.149, y: 1.185, z: -0.09 },
    posFemale: { x: 0.114, y: 1.158, z: -0.058 },
    surfaceDir: { x: 0.62, y: 0.0, z: -0.78 },
  },
  {
    id: 'trp_serratus_anterior',
    code: 'TrP 33',
    muscleGerman: 'Vorderer Sägemuskel',
    muscleLatin: 'M. serratus anterior',
    regionIds: ['brust_rippen', 'schulterblatt_ruecken'],
    bilateral: true,
    glbMuscleMeshes: ['serratus_anterior'],
    anatomyLocation:
      'Fächerförmiger Muskel an der seitlichen Brustkorbwand über der 5. bis 7. Rippe unterhalb der Achsel.',
    palpationCue:
      'Hand flach seitlich auf die mittleren Rippen eine Handbreit unterhalb der Achsel legen und mit den Fingerkuppen zwischen den Rippenbögen tasten.',
    referredPainDescription:
      'Erzeugt typischen seitlichen Rippenschmerz („Seitenstechen“), Schmerz am unteren Schulterblattrand sowie ein Engegefühl beim tiefen Durchatmen.',
    symptoms: [
      'Stechen in der seitlichen Flanke beim Laufen oder tiefen Einatmen',
      'Druckgefühl an den seitlichen Rippen beim Liegen',
      'Ziehender Schmerz am unteren Schulterblattwinkel',
    ],
    tool: 'Daumen / Fingerknöchel',
    pressureLevel: 'Sanft',
    recommendedDurationSec: 40,
    massageSteps: [
      'Betroffenen Arm locker über den Kopf legen, um die seitlichen Rippen freizugeben.',
      'Mit den flachen Fingerkuppen der Gegenseite behutsam über die 5. bis 7. Rippe tasten.',
      'Empfindliche Stränge entlang der Rippenrichtung mit sanftem Druck 40 Sekunden ausstreichen.',
    ],
    stretch: {
      title: 'Offene Flanken- & Rippendehnung',
      targetMuscle: 'M. serratus anterior',
      durationSec: 35,
      steps: [
        'Aufrecht stehen, betroffenen Arm über den Kopf strecken und Oberkörper sanft zur Gegenseite neigen.',
        'Brustkorb leicht zur Decke aufdrehen.',
        'Weite Öffnung an der seitlichen Brustwand 35 Sekunden halten.',
      ],
      breathingTip: 'Ruhige, tiefe Flankenatmung unterstützt das Lösen der Zwischenrippen-Spannung.',
    },
    posMale: { x: 0.156, y: 1.165, z: 0.019 },
    posFemale: { x: 0.125, y: 1.14, z: 0.015 },
    surfaceDir: { x: 0.9, y: 0.0, z: 0.44 },
  },
  {
    id: 'trp_serratus_post_inf',
    code: 'TrP 34',
    muscleGerman: 'Unterer hinterer Sägemuskel',
    muscleLatin: 'M. serratus posterior inferior',
    regionIds: ['lendenwirbel_kreuz', 'schulterblatt_ruecken'],
    bilateral: true,
    glbMuscleMeshes: ['erector_spinae'],
    anatomyLocation:
      'Flacher Muskel am Übergang von Brust- zu Lendenwirbelsäule direkt über den unteren vier Rippen.',
    palpationCue:
      'Knapp unterhalb des unteren Schulterblattendes seitlich der Wirbelsäule über den tastbaren unteren Rippenbögen nach tiefem Druckschmerz suchen.',
    referredPainDescription:
      'Verursacht einen hartnäckigen, tief nagenden Rückenschmerz exakt im Bereich der unteren Rippen, der sich durch normales Strecken kaum bessert.',
    symptoms: [
      'Tiefer, dumpfer Schmerz am Übergang zwischen mittlerem und unterem Rücken',
      'Schmerz beim Drehen des Oberkörpers oder tiefen Einatmen',
      'Restschmerz nach Behandlung der Lendenmuskulatur',
    ],
    tool: 'Massageball',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 45,
    massageSteps: [
      'Massageball seitlich neben der unteren Brustwirbelsäule auf Höhe der unteren Rippen an der Wand ansetzen.',
      'Mit kontrolliertem, mäßigem Druck kleine kreisende Bewegungen ausführen (Rippen nicht ruckartig belasten).',
      'Den markantesten Druckpunkt 45 Sekunden ruhig halten und tief in den unteren Rücken atmen.',
    ],
    stretch: {
      title: 'Sitzende Brustkorb-Rotation',
      targetMuscle: 'M. serratus posterior inferior',
      durationSec: 40,
      steps: [
        'Aufrecht auf einem Stuhl sitzen, Füße fest am Boden.',
        'Oberkörper langsam zur Gegenseite drehen und die Hand locker an der Stuhllehne abstützen.',
        'Sanfte Rotation 40 Sekunden halten und Seite wechseln.',
      ],
      breathingTip: 'Beim Einatmen aufrichten, beim Ausatmen entspannt einige Millimeter weiterdrehen.',
    },
    posMale: { x: 0.094, y: 1.11, z: -0.09 },
    posFemale: { x: 0.076, y: 1.088, z: -0.056 },
    surfaceDir: { x: 0.38, y: 0.0, z: -0.92 },
  },
  {
    id: 'trp_deltoid_posterior',
    code: 'TrP 35',
    muscleGerman: 'Hinterer Deltamuskel',
    muscleLatin: 'M. deltoideus (Pars spinalis)',
    regionIds: ['schulterblatt_ruecken', 'schulter_vorn'],
    bilateral: true,
    glbMuscleMeshes: ['deltoid'],
    anatomyLocation:
      'Hinterer Anteil der Schulterkappe zwischen Schulterblattgräte und äußerem Oberarm.',
    palpationCue:
      'Mit den Fingern der Gegenseite direkt an die Rückseite der Schulterrundung knapp oberhalb der hinteren Achselfalte greifen.',
    referredPainDescription:
      'Projiziert lokal an die Rückseite und Außenseite der Schulter bis zur Mitte des Oberarms.',
    symptoms: [
      'Ziehender Schmerz an der hinteren Schulter bei Zug- oder Ruderbewegungen',
      'Druckempfindlichkeit beim Anlehnen oder Liegen auf der Schulter',
      'Steifigkeit beim Führen des Arms vor die Brust',
    ],
    tool: 'Massageball',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 45,
    massageSteps: [
      'Schräg mit der Schulterrückseite an einer Wand stehen und den Massageball auf den hinteren Deltamuskel legen.',
      'Arm locker hängen lassen, damit der Muskel nicht anspannt.',
      'Langsam abrollen und empfindliche Knoten 45 Sekunden mit moderatem Druck halten.',
    ],
    stretch: {
      title: 'Quer-Armdehnung vor der Brust',
      targetMuscle: 'M. deltoideus pars spinalis',
      durationSec: 35,
      steps: [
        'Betroffenen Arm gestreckt auf Schulterhöhe waagerecht vor die Brust führen.',
        'Mit dem anderen Unterarm oberhalb des Ellenbogens sanft näher zum Körper ziehen.',
        'Schulter dabei tief halten und 35 Sekunden dehnen.',
      ],
      breathingTip: 'Ruhig ausatmen und den Nacken völlig entspannt halten.',
    },
    posMale: { x: 0.213, y: 1.335, z: -0.075 },
    posFemale: { x: 0.184, y: 1.291, z: -0.072 },
    surfaceDir: { x: 0.65, y: 0.1, z: -0.75 },
  },
  {
    id: 'trp_biceps_brachii',
    code: 'TrP 36',
    muscleGerman: 'Zweiköpfiger Oberarmmuskel',
    muscleLatin: 'M. biceps brachii',
    regionIds: ['schulter_vorn', 'ellenbogen_unterarm'],
    bilateral: true,
    glbMuscleMeshes: ['biceps'],
    anatomyLocation:
      'Vorderseite des Oberarms zwischen Schultergelenk und Ellenbeuge.',
    palpationCue:
      'Ellenbogen leicht anwinkeln und den Muskelbauch in der Mitte der Oberarm-Vorderseite mit Daumen und Fingern sanft umgreifen.',
    referredPainDescription:
      'Sendet stechenden Schmerz nach oben in die vordere Schulterrinne (Bizepssehne) sowie nach unten in die Ellenbeuge.',
    symptoms: [
      'Vorderer Schulterschmerz beim Heben oder Tragen von Taschen',
      'Ziehen in der Ellenbeuge beim Ausstrecken des Arms',
      'Schnelle Ermüdung bei Zug- oder Hebebewegungen',
    ],
    tool: 'Daumen / Fingerknöchel',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 40,
    massageSteps: [
      'Unterarm entspannt auf dem Oberschenkel oder einer Armlehne ablegen.',
      'Muskelbauch im unteren bis mittleren Drittel zwischen Daumen und Fingern fassen.',
      'Druckempfindliche Knötchen 40 Sekunden halten oder langsam Richtung Schulter ausstreichen.',
    ],
    stretch: {
      title: 'Wand-Bizepsdehnung',
      targetMuscle: 'M. biceps brachii',
      durationSec: 35,
      steps: [
        'Seitlich neben einer Wand stehen, Handfläche auf Schulterhöhe flach nach hinten an die Wand legen (Daumen zeigt nach oben).',
        'Arm gestreckt lassen und Oberkörper behutsam von der Wand wegdrehen.',
        'Zug entlang der gesamten Oberarm-Vorderseite 35 Sekunden halten.',
      ],
      breathingTip: 'Gleichmäßig atmen und das Schulterblatt locker nach unten sinken lassen.',
    },
    posMale: { x: 0.26, y: 1.195, z: 0.018 },
    posFemale: { x: 0.216, y: 1.158, z: -0.008 },
    surfaceDir: { x: 0.45, y: 0.0, z: 0.89 },
  },
  {
    id: 'trp_triceps_brachii',
    code: 'TrP 37',
    muscleGerman: 'Dreiköpfiger Oberarmmuskel',
    muscleLatin: 'M. triceps brachii',
    regionIds: ['ellenbogen_unterarm', 'schulterblatt_ruecken'],
    bilateral: true,
    glbMuscleMeshes: ['triceps'],
    anatomyLocation:
      'Gesamte Rückseite des Oberarms zwischen Schulterblatt/Oberarmknochen und Ellenbogenspitze.',
    palpationCue:
      'Arm locker anwinkeln und die Rückseite des Oberarms mittig sowie knapp oberhalb der Ellenbogenspitze auf derbe Stränge abtasten.',
    referredPainDescription:
      'Strahlt in die hintere Schulter, direkt auf die Ellenbogenspitze (Olekranon) und an der Unterarm-Rückseite bis in Ring- und Kleinfinger.',
    symptoms: [
      'Schmerz direkt an der Ellenbogenspitze beim Abstützen',
      'Ziehen an der Oberarm-Rückseite bei Liegestützen oder Drückbewegungen',
      'Ausstrahlung in die ulnare Handkante und kleine Finger',
    ],
    tool: 'Massageball',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 45,
    massageSteps: [
      'Oberarm-Rückseite auf einen Massageball auf dem Tisch oder an der Wand legen.',
      'Langsam von knapp oberhalb des Ellenbogens bis zur Oberarm-Mitte rollen.',
      'Empfindliche Punkte 45 Sekunden halten und den Ellenbogen dabei langsam 2–3 Mal beugen und strecken.',
    ],
    stretch: {
      title: 'Überkopf-Trizepsdehnung',
      targetMuscle: 'M. triceps brachii',
      durationSec: 40,
      steps: [
        'Betroffenen Arm nach oben strecken und den Ellenbogen beugen, sodass die Hand zwischen die Schulterblätter zeigt.',
        'Mit der anderen Hand am Ellenbogen fassen und sanft nach hinten/innen ziehen.',
        'Oberkörper aufrecht halten und 40 Sekunden dehnen.',
      ],
      breathingTip: 'Kein Hohlkreuz machen — Bauch sanft stabilisieren und ruhig ausatmen.',
    },
    posMale: { x: 0.263, y: 1.205, z: -0.075 },
    posFemale: { x: 0.221, y: 1.168, z: -0.078 },
    surfaceDir: { x: 0.45, y: 0.0, z: -0.89 },
  },
  {
    id: 'trp_supinator',
    code: 'TrP 38',
    muscleGerman: 'Auswärtsdreher des Unterarms',
    muscleLatin: 'M. supinator',
    regionIds: ['ellenbogen_unterarm', 'handgelenk_hand'],
    bilateral: true,
    glbMuscleMeshes: ['forearm_extensors'],
    anatomyLocation:
      'Tief liegender Muskel rund um das obere Speichenköpfchen direkt unterhalb des äußeren Ellenbogens.',
    palpationCue:
      'Drei Finger breit unterhalb des äußeren Ellenbogenknochens tief durch die oberflächlichen Strecker hindurch gegen den Speichenknochen tasten.',
    referredPainDescription:
      'Häufigste tiefe Ursache für hartnäckige Tennisarm-Beschwerden; projiziert scharf auf den äußeren Ellenbogen und in die Daumen-Schwimmhaut am Handrücken.',
    symptoms: [
      'Stechender äußerer Ellenbogenschmerz beim Anheben einer Tasse',
      'Schmerz beim Drehen von Türgriffen oder Schraubdeckeln',
      'Dumpfes Ziehen am Handrücken zwischen Daumen und Zeigefinger',
    ],
    tool: 'Daumen / Fingerknöchel',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 45,
    massageSteps: [
      'Unterarm locker mit nach unten zeigender Handfläche auf dem Tisch ablegen.',
      'Mit dem Daumen der Gegenseite tief direkt unterhalb des äußeren Ellenbogens gegen die Speiche drücken.',
      '45 Sekunden halten und den Unterarm dabei ganz langsam 3–4 Mal auf- und zudrehen.',
    ],
    stretch: {
      title: 'Pronations- & Streckerdehnung',
      targetMuscle: 'M. supinator',
      durationSec: 35,
      steps: [
        'Betroffenen Arm nach vorne strecken und den Unterarm so weit wie möglich einwärts drehen (Handfläche zeigt nach außen/unten).',
        'Mit der freien Hand die Einwärtsdrehung am Handgelenk behutsam verstärken.',
        'Zug unterhalb des äußeren Ellenbogens 35 Sekunden halten.',
      ],
      breathingTip: 'Schulter locker unten lassen und ruhig weiteratmen.',
    },
    posMale: { x: 0.355, y: 1.055, z: 0.009 },
    posFemale: { x: 0.296, y: 1.028, z: -0.031 },
    surfaceDir: { x: 0.88, y: 0.0, z: 0.47 },
  },
  {
    id: 'trp_pronator_teres',
    code: 'TrP 39',
    muscleGerman: 'Runder Einwärtsdreher',
    muscleLatin: 'M. pronator teres',
    regionIds: ['ellenbogen_unterarm', 'handgelenk_hand'],
    bilateral: true,
    glbMuscleMeshes: ['forearm_flexors'],
    anatomyLocation:
      'Schräg verlaufender Muskel auf der Innenseite direkt unterhalb der Ellenbeuge.',
    palpationCue:
      'Handfläche nach oben drehen und zwei Finger breit unterhalb der inneren Ellenbeuge schräg nach außen Richtung Unterarmmitte tasten.',
    referredPainDescription:
      'Strahlt tief an die Innenseite des Unterarms und bis in die daumenseitige Handgelenk-Beugeseite aus — oft verwechselt mit einem Karpaltunnelsyndrom.',
    symptoms: [
      'Schmerz an der Unterarm-Innenseite und Handgelenk-Beugeseite',
      'Beschwerden nach langem Tippen mit einwärts gedrehten Händen',
      'Gelegentliches Kribbeln Richtung Daumen und Zeigefinger',
    ],
    tool: 'Daumen / Fingerknöchel',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 40,
    massageSteps: [
      'Unterarm mit der Handfläche nach oben auf einem Kissen oder Tisch ablegen.',
      'Mit dem gegenüberliegenden Daumen die empfindliche Stelle knapp unterhalb der inneren Ellenbeuge aufsuchen.',
      'Gleichmäßigen Druck 40 Sekunden halten und dabei Handgelenk und Finger locker entspannen.',
    ],
    stretch: {
      title: 'Auswärtsdrehungs-Dehnung',
      targetMuscle: 'M. pronator teres',
      durationSec: 35,
      steps: [
        'Arm gestreckt vor den Körper nehmen, Handfläche maximal nach oben/außen drehen.',
        'Mit der anderen Hand die Finger sanft nach hinten unten ziehen.',
        'Sanfte Dehnung über Unterarm-Innenseite und Ellenbeuge 35 Sekunden halten.',
      ],
      breathingTip: 'Gleichmäßig ausatmen und den Ellenbogen nicht überstrecken.',
    },
    posMale: { x: 0.289, y: 1.045, z: 0.022 },
    posFemale: { x: 0.244, y: 1.018, z: -0.016 },
    surfaceDir: { x: 0.2, y: 0.0, z: 0.98 },
  },
  {
    id: 'trp_adductor_pollicis',
    code: 'TrP 40',
    muscleGerman: 'Daumenanzieher (Daumenballen)',
    muscleLatin: 'M. adductor pollicis',
    regionIds: ['handgelenk_hand'],
    bilateral: true,
    glbMuscleMeshes: ['hand_muscles'],
    anatomyLocation:
      'Tiefer Muskel in der Schwimmhaut zwischen Daumen und Zeigefinger auf der Handflächenseite.',
    palpationCue:
      'Mit Daumen und Zeigefinger der Gegenseite die fleischige Falte zwischen Daumen und Zeigefinger im Zangengriff zusammendrücken.',
    referredPainDescription:
      'Verursacht hartnäckigen Schmerz direkt am Daumengrundgelenk, im Daumenballen und entlang der Daumen-Innenseite.',
    symptoms: [
      'Schmerz im Daumenballen bei Smartphone-Nutzung oder Schreiben',
      'Kraftverlust beim Öffnen von Gläsern oder beim Zupacken',
      'Druckempfindliche, verhärtete Daumen-Schwimmhaut',
    ],
    tool: 'Daumen / Fingerknöchel',
    pressureLevel: 'Sanft',
    recommendedDurationSec: 35,
    massageSteps: [
      'Hand entspannt auf dem Oberschenkel ablegen.',
      'Die Muskelhaut zwischen Daumen und Zeigefinger zwischen Daumen und Zeigefinger der anderen Hand greifen.',
      'Empfindlichen Knoten 35 Sekunden ruhig halten und langsam in kleinen Kreisen lockern.',
    ],
    stretch: {
      title: 'Sanfte Daumenballen-Öffnung',
      targetMuscle: 'M. adductor pollicis',
      durationSec: 30,
      steps: [
        'Handfläche öffnen und den Daumen weit von den übrigen Fingern abspreizen.',
        'Mit der anderen Hand den Daumen an der Basis sanft weiter nach außen/hinten dehnen.',
        'Weite Öffnung der Handfläche 30 Sekunden halten.',
      ],
      breathingTip: 'Handgelenk und Unterarm beim Dehnen völlig entspannt halten.',
    },
    posMale: { x: 0.398, y: 0.835, z: 0.113 },
    posFemale: { x: 0.365, y: 0.825, z: 0.066 },
    surfaceDir: { x: 0.2, y: 0.0, z: 0.98 },
  },
  {
    id: 'trp_obliquus_externus',
    code: 'TrP 41',
    muscleGerman: 'Äußerer schräger Bauchmuskel',
    muscleLatin: 'M. obliquus externus abdominis',
    regionIds: ['bauch_leiste', 'lendenwirbel_kreuz'],
    bilateral: true,
    glbMuscleMeshes: ['obliques'],
    anatomyLocation:
      'Seitliche Bauchwand zwischen den unteren Rippenbögen und dem vorderen Beckenkamm.',
    palpationCue:
      'Seitlich neben dem Nabel unterhalb des Rippenbogens bis knapp oberhalb der Beckenknochen-Kante flächig mit den Fingerkuppen tasten.',
    referredPainDescription:
      'Projiziert diagonal in die Leiste, den Unterbauch, seitlich über den Rippenbogen sowie teils in den unteren Rücken.',
    symptoms: [
      'Ziehender Flanken- oder Leistenschmerz beim Aufstehen oder Drehen',
      'Druckempfindlichkeit knapp unter dem seitlichen Rippenbogen',
      'Spannungsgefühl im Unterbauch nach intensiver Rumpfbelastung',
    ],
    tool: 'Daumen / Fingerknöchel',
    pressureLevel: 'Sanft',
    recommendedDurationSec: 40,
    massageSteps: [
      'Auf dem Rücken liegen und die Knie aufstellen, damit die Bauchdecke weich bleibt.',
      'Mit flachen Fingerkuppen sanft entlang des unteren Rippenrands und der seitlichen Bauchwand tasten.',
      'Verhärtete Stellen mit ruhigem, sanftem Druck 40 Sekunden halten und in den Bauch ausatmen.',
    ],
    stretch: {
      title: 'Liegende Flanken-Rotation',
      targetMuscle: 'M. obliquus externus abdominis',
      durationSec: 40,
      steps: [
        'In Rückenlage beide angewinkelten Knie langsam zur Gegenseite ablegen.',
        'Arm der gedehnten Seite locker schräg nach oben auf dem Boden ausstrecken.',
        'Sanfte Drehung über Flanke und Bauchwand 40 Sekunden genießen.',
      ],
      breathingTip: 'Tief in die geöffnete Seite einatmen und beim Ausatmen alle Spannung loslassen.',
    },
    posMale: { x: 0.131, y: 1.025, z: 0.061 },
    posFemale: { x: 0.117, y: 1.01, z: 0.06 },
    surfaceDir: { x: 0.75, y: 0.0, z: 0.66 },
  },
  {
    id: 'trp_gluteus_maximus',
    code: 'TrP 42',
    muscleGerman: 'Großer Gesäßmuskel',
    muscleLatin: 'M. gluteus maximus',
    regionIds: ['gesaess_ischias', 'lendenwirbel_kreuz'],
    bilateral: true,
    glbMuscleMeshes: ['gluteus_maximus'],
    anatomyLocation:
      'Großer oberflächlicher Gesäßmuskel neben dem Kreuzbein bis zur unteren Gesäßfalte.',
    palpationCue:
      'Neben dem seitlichen Kreuzbeinrand sowie oberhalb des Sitzbeinhöckers tief in den großen Muskelbauch drücken.',
    referredPainDescription:
      'Verursacht tiefen, dumpfen Schmerz im gesamten Gesäß, am Steißbein, an der Gesäßfalte sowie beim Bergaufgehen oder Aufstehen aus dem Sitzen.',
    symptoms: [
      'Schmerzen im Gesäß und am Sitzbein bei langem Sitzen',
      'Anlaufschmerz beim Aufstehen von niedrigen Stühlen',
      'Ziehen in der unteren Gesäßfalte beim Treppensteigen',
    ],
    tool: 'Massageball',
    pressureLevel: 'Kräftig',
    recommendedDurationSec: 60,
    massageSteps: [
      'Auf den Boden setzen, einen festen Massageball unter die Gesäßhälfte legen und mit den Händen abstützen.',
      'Bein der betroffenen Seite locker anwinkeln und langsam über den Bereich neben dem Kreuzbein rollen.',
      'Intensivsten Punkt 60 Sekunden halten und das Gesäß dabei bewusst entspannen.',
    ],
    stretch: {
      title: 'Knie-zur-Gegenschulter-Dehnung',
      targetMuscle: 'M. gluteus maximus',
      durationSec: 45,
      steps: [
        'Auf dem Rücken liegen und ein Bein lang ausgestreckt lassen.',
        'Das andere Knie mit beiden Händen greifen und langsam schräg Richtung gegenüberliegende Schulter ziehen.',
        'Becken dabei am Boden lassen und 45 Sekunden dehnen.',
      ],
      breathingTip: 'Mit jedem Ausatmen das Knie sanft 1–2 cm näher ziehen.',
    },
    posMale: { x: 0.077, y: 0.836, z: -0.122 },
    posFemale: { x: 0.082, y: 0.82, z: -0.135 },
    surfaceDir: { x: 0.22, y: -0.1, z: -0.97 },
  },
  {
    id: 'trp_gluteus_minimus',
    code: 'TrP 43',
    muscleGerman: 'Kleiner Gesäßmuskel',
    muscleLatin: 'M. gluteus minimus',
    regionIds: ['huefte_itband', 'gesaess_ischias', 'oberschenkel_hinten'],
    bilateral: true,
    glbMuscleMeshes: ['gluteus_minimus'],
    anatomyLocation:
      'Tief liegender Hüftmuskel an der seitlichen Beckenschaufel unterhalb des mittleren Gesäßmuskels, oberhalb des großen Rollhügels.',
    palpationCue:
      'Den äußeren Hüftknochen (Trochanter) seitlich ertasten und zwei bis drei Finger breit schräg nach oben hinten tief in das Muskelgewebe drücken.',
    referredPainDescription:
      'Berühmtestes „Pseudo-Ischias“-Muster nach Travell & Simons: strahlt tief durch das Gesäß und an der gesamten Außenseite oder Rückseite des Beins bis zum Knöchel aus.',
    symptoms: [
      'Ischias-ähnlicher Schmerz bis in Oberschenkel, Wade oder Außenknöchel',
      'Schmerz beim Liegen auf der betroffenen Hüftseite in der Nacht',
      'Hinken oder stechender Anlaufschmerz nach dem Aufstehen',
    ],
    tool: 'Massageball',
    pressureLevel: 'Kräftig',
    recommendedDurationSec: 60,
    massageSteps: [
      'Seitlich an einer Wand stehen (oder in Seitenlage auf dem Boden) und den Massageball oberhalb des äußeren Hüftknochens ansetzen.',
      'Becken leicht vor- und zurückdrehen, bis der tiefe, typisch ins Bein ausstrahlende Punkt spürbar wird.',
      'Gleichmäßigen Druck 60 Sekunden ruhig halten, bis die Ausstrahlung spürbar nachlässt.',
    ],
    stretch: {
      title: 'Stehende Hüft-Außendehnung',
      targetMuscle: 'M. gluteus minimus & medius',
      durationSec: 45,
      steps: [
        'Seitlich neben einer Wand stehen und das wandnahe Bein hinter dem Standbein überkreuzen.',
        'Hüfte sanft Richtung Wand schieben und den Oberkörper leicht von der Wand wegneigen.',
        'Tiefen Zug über der äußeren Hüfte 45 Sekunden halten.',
      ],
      breathingTip: 'Ruhig ausatmen und das Gewicht gleichmäßig auf beide Füße verteilen.',
    },
    posMale: { x: 0.156, y: 0.895, z: -0.013 },
    posFemale: { x: 0.159, y: 0.878, z: -0.018 },
    surfaceDir: { x: 0.96, y: 0.05, z: -0.27 },
  },
  {
    id: 'trp_tfl',
    code: 'TrP 44',
    muscleGerman: 'Schenkelbindenspanner (IT-Band)',
    muscleLatin: 'M. tensor fasciae latae',
    regionIds: ['huefte_itband', 'oberschenkel_vorn'],
    bilateral: true,
    glbMuscleMeshes: ['tfl'],
    anatomyLocation:
      'Kurzer, kräftiger Muskel an der vorderen seitlichen Hüfte (Hosentaschen-Bereich), spannt das äußere Oberschenkelband (Tractus iliotibialis).',
    palpationCue:
      'Eine Handbreit unterhalb des vorderen oberen Beckenknochens seitlich in der Hosentaschen-Region tasten — beim Einwärtsdrehen des Beins wölbt sich der Muskel deutlich vor.',
    referredPainDescription:
      'Sendet Schmerz tief in das äußere Hüftgelenk (Trochanter-Region) sowie an der gesamten Oberschenkel-Außenseite hinab bis zum äußeren Knie.',
    symptoms: [
      'Schmerz an der äußeren Hüfte beim schnellen Gehen oder Laufen',
      'Spannungsgefühl entlang des IT-Bands bis zum Außenknie',
      'Unangenehmes Druckgefühl beim Liegen auf der Seite',
    ],
    tool: 'Massageball',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 50,
    massageSteps: [
      'Schräg in Seitenlage auf dem Unterarm abstützen und den Massageball im vorderen Hosentaschen-Bereich platzieren.',
      'Langsam zwischen Beckenknochen und äußerem Hüftknochen rollen (nicht direkt auf den Knochen).',
      'Den druckempfindlichsten Knoten 50 Sekunden ruhig halten.',
    ],
    stretch: {
      title: 'Ausfallschritt mit Seitneigung',
      targetMuscle: 'M. tensor fasciae latae',
      durationSec: 40,
      steps: [
        'In einen Ausfallschritt gehen (betroffenes Bein hinten, Knie auf einer weichen Matte).',
        'Becken sanft nach vorne schieben, Arm derselben Seite über den Kopf strecken und Oberkörper zur Gegenseite neigen.',
        'Zug an der vorderen äußeren Hüfte 40 Sekunden halten.',
      ],
      breathingTip: 'Beim Ausatmen die Hüfte kontrolliert weich nach vorne sinken lassen.',
    },
    posMale: { x: 0.161, y: 0.885, z: 0.041 },
    posFemale: { x: 0.157, y: 0.87, z: 0.039 },
    surfaceDir: { x: 0.85, y: 0.0, z: 0.53 },
  },
  {
    id: 'trp_adductor_magnus',
    code: 'TrP 45',
    muscleGerman: 'Schenkelanzieher (Adduktoren)',
    muscleLatin: 'M. adductor longus & magnus',
    regionIds: ['bauch_leiste', 'oberschenkel_vorn'],
    bilateral: true,
    glbMuscleMeshes: ['adductors'],
    anatomyLocation:
      'Muskelgruppe an der Oberschenkel-Innenseite zwischen Schambein und innerem Oberschenkelknochen.',
    palpationCue:
      'Im Sitzen das Knie locker nach außen fallen lassen und die Innenseite des oberen bis mittleren Oberschenkels zwischen Daumen und Fingern abtasten.',
    referredPainDescription:
      'Verursacht tiefen Leistenschmerz, Ziehen an der Oberschenkel-Innenseite sowie Ausstrahlung bis an den inneren Rand der Kniescheibe.',
    symptoms: [
      'Tiefer Leistenschmerz bei Richtungswechseln oder weiten Schritten',
      'Ziehen an der Oberschenkel-Innenseite bis ins Innenknie',
      'Steifheit beim Spreizen der Beine',
    ],
    tool: 'Faszienrolle',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 45,
    massageSteps: [
      'In Bauchlage das betroffene Bein seitlich im 90°-Winkel anwinkeln und eine Faszienrolle unter die Oberschenkel-Innenseite legen.',
      'Langsam vom oberen Knie-Innenrand bis zur oberen Oberschenkel-Innenseite rollen.',
      'Empfindliche Stränge 45 Sekunden ruhig halten (nicht direkt in die weiche Leistenbeuge drücken).',
    ],
    stretch: {
      title: 'Schmetterlings-Adduktorendehnung',
      targetMuscle: 'Mm. adductores',
      durationSec: 45,
      steps: [
        'Aufrecht sitzen, Fußsohlen aneinanderlegen und Fersen locker Richtung Becken ziehen.',
        'Knie mit eigener Muskelkraft sanft Richtung Boden sinken lassen.',
        'Rücken gerade halten und den angenehmen Zug an den Oberschenkel-Innenseiten 45 Sekunden halten.',
      ],
      breathingTip: 'Langsam ausatmen und die Knie bei jedem Atemzug etwas tiefer entspannen.',
    },
    posMale: { x: 0.048, y: 0.72, z: 0.065 },
    posFemale: { x: 0.048, y: 0.71, z: 0.049 },
    surfaceDir: { x: -0.45, y: 0.0, z: 0.89 },
  },
  {
    id: 'trp_vastus_medialis',
    code: 'TrP 46',
    muscleGerman: 'Innerer Schenkelmuskel',
    muscleLatin: 'M. vastus medialis',
    regionIds: ['knie_schienbein', 'oberschenkel_vorn'],
    bilateral: true,
    glbMuscleMeshes: ['quadriceps'],
    anatomyLocation:
      'Tropfenförmiger Anteil des vorderen Oberschenkels direkt oberhalb der Knie-Innenseite.',
    palpationCue:
      'Bein gestreckt anspannen: Direkt schräg innen oberhalb der Kniescheibe wölbt sich der feste Muskelbauch sichtbar hervor.',
    referredPainDescription:
      'Projiziert stechenden Schmerz tief an die Innenseite und Vorderseite des Knies und kann plötzliches, schmerzloses „Wegknicken“ des Knies auslösen.',
    symptoms: [
      'Schmerz an der Knie-Innenseite beim Treppensteigen oder Aufstehen',
      'Gefühl von Instabilität oder plötzlichem Wegknicken im Knie',
      'Dumpfer Ruheschmerz rund um die Kniescheibe am Abend',
    ],
    tool: 'Daumen / Fingerknöchel',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 45,
    massageSteps: [
      'Im Sitzen das Bein entspannt und leicht gebeugt ablegen.',
      'Mit beiden Daumen oder einem Massageball 3–5 cm schräg oberhalb der inneren Kniescheibe nach empfindlichen Knoten tasten.',
      'Druck 45 Sekunden gleichmäßig halten und anschließend sanft Richtung Hüfte ausstreichen.',
    ],
    stretch: {
      title: 'Sanfte Quadrizeps-Fersendehnung',
      targetMuscle: 'M. vastus medialis',
      durationSec: 40,
      steps: [
        'Aufrecht stehen (an Wand oder Stuhl festhalten) und ein Fußgelenk hinter dem Körper greifen.',
        'Ferse sanft Richtung Gesäß ziehen, dabei beide Knie dicht nebeneinander halten.',
        'Becken leicht aufrichten und Dehnung 40 Sekunden halten.',
      ],
      breathingTip: 'Gleichmäßig ausatmen und den vorderen Oberschenkel weich werden lassen.',
    },
    posMale: { x: 0.093, y: 0.555, z: 0.055 },
    posFemale: { x: 0.083, y: 0.548, z: 0.044 },
    surfaceDir: { x: -0.25, y: 0.0, z: 0.97 },
  },
  {
    id: 'trp_vastus_lateralis',
    code: 'TrP 47',
    muscleGerman: 'Äußerer Schenkelmuskel',
    muscleLatin: 'M. vastus lateralis',
    regionIds: ['huefte_itband', 'knie_schienbein', 'oberschenkel_vorn'],
    bilateral: true,
    glbMuscleMeshes: ['quadriceps'],
    anatomyLocation:
      'Großer äußerer Anteil des Quadrizeps entlang der gesamten Oberschenkel-Außenseite direkt unter dem IT-Band.',
    palpationCue:
      'Entlang der Oberschenkel-Außenseite von der Mitte bis eine Handbreit oberhalb des äußeren Knies nach festen, schmerzhaften Muskelsträngen tasten.',
    referredPainDescription:
      'Zieht entlang der gesamten Oberschenkel-Außenseite bis an die äußere Kniescheibe und kann den Druck auf das äußere Kniegelenk stark erhöhen.',
    symptoms: [
      'Schmerz an der Knie-Außenseite beim Joggen oder Radfahren (Läuferknie)',
      'Steife, schmerzhafte Oberschenkel-Außenseite beim Liegen auf der Seite',
      'Spannung an der äußeren Kniescheibe beim Beugen',
    ],
    tool: 'Faszienrolle',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 55,
    massageSteps: [
      'In Seitenlage die Faszienrolle unter den mittleren äußeren Oberschenkel legen und mit Unterarm sowie oberem Bein Gewicht dosieren.',
      'Sehr langsam in Richtung oberhalb des äußeren Knies rollen (nicht über das Kniegelenk selbst).',
      'Am empfindlichsten Punkt 55 Sekunden ruhig pausieren und Knie 2–3 Mal langsam beugen.',
    ],
    stretch: {
      title: 'Seitenlage-Quadrizepsdehnung',
      targetMuscle: 'M. vastus lateralis',
      durationSec: 45,
      steps: [
        'Auf der gesunden Seite liegen, unteres Bein leicht anwinkeln.',
        'Oberen Fuß fassen, Ferse Richtung Gesäß ziehen und das Knie leicht nach hinten unten absenken.',
        'Zug an der vorderen und äußeren Oberschenkelseite 45 Sekunden halten.',
      ],
      breathingTip: 'Ruhig ausatmen und Becken stabil halten, ohne ins Hohlkreuz zu fallen.',
    },
    posMale: { x: 0.19, y: 0.64, z: 0.011 },
    posFemale: { x: 0.17, y: 0.63, z: 0.009 },
    surfaceDir: { x: 0.96, y: 0.0, z: 0.28 },
  },
  {
    id: 'trp_popliteus',
    code: 'TrP 48',
    muscleGerman: 'Kniekehlenmuskel',
    muscleLatin: 'M. popliteus',
    regionIds: ['oberschenkel_hinten', 'knie_schienbein', 'wade_achillessehne'],
    bilateral: true,
    glbMuscleMeshes: ['calves'],
    anatomyLocation:
      'Kleiner, tief liegender Muskel quer in der hinteren Kniekehle zwischen äußerem Oberschenkelknorren und oberem Schienbein.',
    palpationCue:
      'Knie im Sitzen 90° beugen, damit die Sehnen weich sind; behutsam knapp unterhalb der Kniekehlenfalte leicht nach innen gegen das obere Schienbein tasten.',
    referredPainDescription:
      'Verursacht tief sitzenden Schmerz direkt in der Kniekehle, der besonders beim Bergabgehen, Treppenabsteigen und Strecken des Knies auffällt.',
    symptoms: [
      'Tiefer Schmerz in der Kniekehle beim Treppenabsteigen oder Bergablaufen',
      'Gefühl einer Blockade bei voller Kniestreckung',
      'Ziehen in der Kniekehle nach langem Hocken oder Joggen',
    ],
    tool: 'Daumen / Fingerknöchel',
    pressureLevel: 'Sanft',
    recommendedDurationSec: 35,
    massageSteps: [
      'Auf einem Stuhl sitzen und das Knie locker 90° beugen, Ferse entspannt abstellen.',
      'Mit den Fingerkuppen sehr behutsam knapp unterhalb der Kniekehlenfalte an der hinteren Schienbeinkante tasten (keinen starken Druck auf die Kniekehlenmitte/Gefäße!).',
      'Empfindlichen Muskelstrang mit sanftem Druck 35 Sekunden halten.',
    ],
    stretch: {
      title: 'Sanfte Kniekehlen-Streckung',
      targetMuscle: 'M. popliteus & hintere Kniekapsel',
      durationSec: 40,
      steps: [
        'Auf der vorderen Stuhlkante sitzen, betroffenes Bein mit aufgesetzter Ferse locker nach vorne ausstrecken.',
        'Zehenspitzen sanft Richtung Schienbein ziehen und den geraden Oberkörper leicht vorbeugen.',
        'Sanfte Dehnung in der Kniekehle 40 Sekunden halten.',
      ],
      breathingTip: 'Knie nicht gewaltsam durchdrücken — ruhig ausatmen und weich längen.',
    },
    posMale: { x: 0.146, y: 0.45, z: -0.093 },
    posFemale: { x: 0.126, y: 0.44, z: -0.083 },
    surfaceDir: { x: 0.1, y: 0.0, z: -0.99 },
  },
  {
    id: 'trp_peroneus_longus',
    code: 'TrP 49',
    muscleGerman: 'Langer Wadenbeinmuskel',
    muscleLatin: 'M. fibularis (peroneus) longus',
    regionIds: ['knoechel_fusssohle', 'wade_achillessehne'],
    bilateral: true,
    glbMuscleMeshes: ['peroneals'],
    anatomyLocation:
      'Äußere Unterschenkelmuskulatur direkt unterhalb des tastbaren Wadenbeinköpfchens bis hinab zum Außenknöchel.',
    palpationCue:
      'Zwei bis drei Finger breit unterhalb des seitlichen Knieknochens (Wadenbeinköpfchen) entlang der äußeren Unterschenkelkante tasten.',
    referredPainDescription:
      'Strahlt charakteristisch direkt rund um den Außenknöchel und entlang des seitlichen Fußrands aus — sehr häufig nach früherem Umknicken.',
    symptoms: [
      'Schmerz direkt hinter und unter dem Außenknöchel',
      'Gefühl von Knöchel-Instabilität und Neigung zum Umknicken',
      'Ziehen am äußeren Unterschenkel beim Gehen auf unebenem Boden',
    ],
    tool: 'Massageball',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 45,
    massageSteps: [
      'Im Sitzen den äußeren Unterschenkel auf einen Massageball legen oder gezielt mit den Fingerknöcheln arbeiten.',
      'Den Bereich 4–8 cm unterhalb des äußeren Knieknochens langsam abrollen (nicht direkt auf den knöchernen Wadenbeinkopf drücken).',
      'Empfindlichen Punkt 45 Sekunden halten und den Fuß dabei sanft kreisen.',
    ],
    stretch: {
      title: 'Außenknöchel- & Wadenbeindehnung',
      targetMuscle: 'M. fibularis longus',
      durationSec: 40,
      steps: [
        'Im Sitzen den betroffenen Fuß auf dem gegenüberliegenden Oberschenkel ablegen.',
        'Fuß mit der Hand sanft nach innen drehen (Fußsohle zeigt Richtung Decke) und leicht Richtung Schienbein ziehen.',
        'Zug entlang der äußeren Unterschenkelkante 40 Sekunden halten.',
      ],
      breathingTip: 'Entspannt ausatmen und den Fuß nicht ruckartig überdehnen.',
    },
    posMale: { x: 0.208, y: 0.34, z: -0.046 },
    posFemale: { x: 0.17, y: 0.332, z: -0.037 },
    surfaceDir: { x: 0.96, y: 0.0, z: -0.28 },
  },
  {
    id: 'trp_abductor_hallucis',
    code: 'TrP 50',
    muscleGerman: 'Großzehenspreizer & Fußsohle',
    muscleLatin: 'M. abductor hallucis / Fascia plantaris',
    regionIds: ['knoechel_fusssohle', 'wade_achillessehne'],
    bilateral: true,
    glbMuscleMeshes: ['foot_muscles'],
    anatomyLocation:
      'Muskelpolster entlang des inneren Fußgewölbes vom inneren Fersenbein bis zum Großzehengrundgelenk.',
    palpationCue:
      'Im Sitzen den Fuß aufs Knie legen und mit dem Daumen entlang des fleischigen inneren Fußrands vor der Ferse nach druckempfindlichen Knötchen tasten.',
    referredPainDescription:
      'Projiziert typischen stechenden Schmerz an den inneren Fersenrand und in das Fußgewölbe — klassisches Bild bei Fersensporn- und Plantarfasziitis-Beschwerden.',
    symptoms: [
      'Stechender Fersenschmerz bei den ersten Schritten am Morgen',
      'Brennendes oder ermüdetes Fußgewölbe nach langem Stehen',
      'Druckempfindlichkeit am inneren Rand der Ferse',
    ],
    tool: 'Massageball',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 50,
    massageSteps: [
      'Im Sitzen oder Stehen einen kleinen Massageball unter das innere Fußgewölbe legen.',
      'Langsam von kurz vor der Ferse bis zum Großzehenballen abrollen.',
      'Am schmerzhaftesten Punkt vor der Ferse 50 Sekunden gleichmäßigen, gut erträglichen Druck halten und die Zehen locker spreizen.',
    ],
    stretch: {
      title: 'Fußgewölbe- & Großzehendehnung',
      targetMuscle: 'M. abductor hallucis & Plantarfaszie',
      durationSec: 40,
      steps: [
        'Im Sitzen den Fuß auf dem gegenüberliegenden Oberschenkel ablegen.',
        'Mit der Hand alle Zehen — besonders die Großzehe — sanft Richtung Schienbein nach hinten ziehen.',
        'Deutlichen Zug unter der gesamten Fußsohle 40 Sekunden halten.',
      ],
      breathingTip: 'Gleichmäßig ausatmen und mit der freien Hand sanft über das gespannte Gewölbe streichen.',
    },
    posMale: { x: 0.175, y: 0.035, z: 0.014 },
    posFemale: { x: 0.107, y: 0.038, z: 0.018 },
    surfaceDir: { x: -0.9, y: 0.2, z: 0.38 },
  },
  {
    id: 'trp_frontalis',
    code: 'TrP 51',
    muscleGerman: 'Stirnmuskel',
    muscleLatin: 'M. occipitofrontalis (Venter frontalis)',
    regionIds: ['stirn_vorderkopf', 'schlaefe_kopfschmerz'],
    bilateral: true,
    glbMuscleMeshes: ['head_muscles'],
    anatomyLocation:
      'Flacher mimischer Muskel an der Stirn oberhalb der Augenbrauen bis zum vorderen Haaransatz.',
    palpationCue:
      'Zwei Fingerbreit oberhalb der Augenbrauenmitte flach auf die Stirn drücken und nach kleinen, empfindlichen Verhärtungen tasten (beim Stirnrunzeln spannt der Muskel an).',
    referredPainDescription:
      'Erzeugt lokal ausstrahlenden, drückenden Kopfschmerz direkt über der Augenbraue und quer über die gesamte Stirn nach oben.',
    symptoms: [
      'Drückender Stirnkopfschmerz über einem oder beiden Augen',
      'Schweregefühl über den Augenbrauen bei Bildschirmarbeit',
      'Spannung beim Zusammenkneifen der Augen oder Stirnrunzeln',
    ],
    tool: 'Daumen / Fingerknöchel',
    pressureLevel: 'Sanft',
    recommendedDurationSec: 30,
    massageSteps: [
      'Mit zwei bis drei entspannten Fingerkuppen oberhalb der Augenbraue ansetzen.',
      'Sanften, ruhigen Druck gegen den Stirnknochen ausüben und empfindliche Punkte 30 Sekunden halten.',
      'Anschließend langsam in geraden Zügen von der Augenbraue nach oben Richtung Haaransatz ausstreichen.',
    ],
    stretch: {
      title: 'Sanfte Stirn- & Brauenentspannung',
      targetMuscle: 'M. occipitofrontalis (Venter frontalis)',
      durationSec: 30,
      steps: [
        'Beide Handflächen warm reiben und sanft flach auf die Stirn legen.',
        'Die Stirnhaut behutsam wenige Millimeter nach oben-außen glätten, ohne die Augen zu ziehen.',
        'Augen schließen, Kiefer lösen und 30 Sekunden entspannen.',
      ],
      breathingTip:
        'Mit jeder Ausatmung die Augenbrauen bewusst schwer und glatt werden lassen.',
    },
    posMale: { x: 0.032, y: 1.612, z: 0.118 },
    posFemale: { x: 0.032, y: 1.563, z: 0.114 },
    surfaceDir: { x: 0.45, y: 0.22, z: 0.86 },
  },
  {
    id: 'trp_digastricus',
    code: 'TrP 52',
    muscleGerman: 'Zweibäuchiger Kiefermuskel',
    muscleLatin: 'M. digastricus (Venter posterior)',
    regionIds: ['hals_vorn_seite', 'kiefer_gesicht'],
    bilateral: true,
    glbMuscleMeshes: ['neck_muscles'],
    anatomyLocation:
      'Verläuft im oberen seitlichen Halsdreieck unmittelbar unterhalb des Unterkieferwinkels hinter dem Kieferast.',
    palpationCue:
      'Direkt hinter und leicht unterhalb des knöchernen Unterkieferwinkels mit einer Fingerkuppe sehr behutsam in die weiche Grube vor dem Kopfwender tasten.',
    referredPainDescription:
      'Strahlt charakteristisch in den oberen Ansatz des Kopfwenders, hinter das Ohr, in den seitlichen Hals (Kloßgefühl) sowie beim vorderen Bauch in die unteren Schneidezähne.',
    symptoms: [
      'Ziehen direkt unter dem Kieferwinkel beim Schlucken oder Gähnen',
      'Fremdkörper- oder Engegefühl im vorderen Hals ohne Infekt',
      'Ausstrahlung in die unteren Schneidezähne und unter das Kinn',
    ],
    tool: 'Daumen / Fingerknöchel',
    pressureLevel: 'Sanft',
    recommendedDurationSec: 30,
    massageSteps: [
      'Kopf gerade halten und Zähne locker voneinander lösen.',
      'Mit Zeige- oder Mittelfingerkuppe sehr sanft unterhalb des Kieferwinkels tasten (keinen Puls und nicht auf den Kehlkopf drücken!).',
      'Auf druckempfindlichen Fasern 30 Sekunden federleichten Druck halten und ruhig schlucken.',
    ],
    stretch: {
      title: 'Sanfte Mundboden- & Halsdehnung',
      targetMuscle: 'M. digastricus & suprahyoidale Muskulatur',
      durationSec: 30,
      steps: [
        'Aufrecht sitzen, beide Hände sanft auf das obere Brustbein legen.',
        'Lippen locker schließen, Kinn langsam leicht anheben und den Kopf minimal zur Gegenseite drehen.',
        'Zug unterhalb des Kinns und am vorderen Hals 30 Sekunden halten.',
      ],
      breathingTip:
        'Ruhig durch die Nase atmen und den Nacken hinten nicht stauchen.',
    },
    posMale: { x: 0.049, y: 1.481, z: 0.051 },
    posFemale: { x: 0.046, y: 1.437, z: 0.048 },
    surfaceDir: { x: 0.78, y: -0.52, z: 0.35 },
  },
  {
    id: 'trp_teres_major',
    code: 'TrP 53',
    muscleGerman: 'Großer Rundmuskel',
    muscleLatin: 'M. teres major',
    regionIds: ['schulter_hinten_oberarm', 'schulterblatt_ruecken'],
    bilateral: true,
    glbMuscleMeshes: ['teres_major', 'shoulder_muscles'],
    anatomyLocation:
      'Kräftiger Muskelwulst an der hinteren Achselfalte zwischen unterem äußerem Schulterblattrand und Oberarmknochen.',
    palpationCue:
      'Arm leicht abspreizen und den dicken, runden Muskelstrang an der hinteren Achselwand direkt über dem unteren äußeren Schulterblattwinkel fassen.',
    referredPainDescription:
      'Projiziert scharfen Schmerz an die hintere Schulterkappe (hinterer Deltamuskel), über den langen Trizepskopf sowie gelegentlich bis zum hinteren Unterarm.',
    symptoms: [
      'Stechender Schmerz an der hinteren Schulter beim Überkopf-Greifen oder Autofahren',
      'Ziehen an der hinteren Achselfalte beim Anziehen von Jacken',
      'Bewegungseinschränkung beim Hochstrecken des Arms',
    ],
    tool: 'Massageball',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 45,
    massageSteps: [
      'In leichter Seitenlage oder schräg an einer Wand stehen und den Massageball unter den äußeren unteren Schulterblattrand legen.',
      'Arm entspannt nach vorne-oben lagern, damit die hintere Achselfalte frei zugänglich ist.',
      'Empfindlichen Knoten 45 Sekunden mit gut tolerierbarem Druck halten.',
    ],
    stretch: {
      title: 'Überkopf-Achselfalten-Dehnung',
      targetMuscle: 'M. teres major & M. latissimus dorsi',
      durationSec: 40,
      steps: [
        'Vor einem Tisch oder einer Stuhllehne knien und beide Ellbogen darauf ablegen.',
        'Handflächen zusammenführen und das Brustbein sanft Richtung Boden sinken lassen.',
        'Langen Zug an der hinteren Achselfalte 40 Sekunden halten.',
      ],
      breathingTip:
        'Tief in die seitlichen Rippen einatmen und die Schultern beim Ausatmen weich sinken lassen.',
    },
    posMale: { x: 0.165, y: 1.245, z: -0.107 },
    posFemale: { x: 0.132, y: 1.207, z: -0.064 },
    surfaceDir: { x: 0.68, y: -0.35, z: -0.64 },
  },
  {
    id: 'trp_brachialis',
    code: 'TrP 54',
    muscleGerman: 'Armbeuger',
    muscleLatin: 'M. brachialis',
    regionIds: ['handgelenk_hand', 'ellenbogen_unterarm'],
    bilateral: true,
    glbMuscleMeshes: ['upper_arm_muscles'],
    anatomyLocation:
      'Tiefer Beugemuskel unterhalb des Bizeps im unteren Drittel der Oberarm-Vorderseite knapp über der Ellenbeuge.',
    palpationCue:
      'Ellenbogen locker 90° beugen, den Bizepsbauch etwas zur Seite schieben und knapp oberhalb der Ellenbeuge direkt auf dem Oberarmknochen tasten.',
    referredPainDescription:
      'Klassisches Travell-&-Simons-Muster: Hauptschmerz sitzt nicht am Oberarm, sondern tief im Daumengrundgelenk (Sattelgelenk) sowie in der vorderen Ellenbeuge.',
    symptoms: [
      'Dumpfer Ruheschmerz an der Daumenbasis ohne Daumenverletzung',
      'Ziehen in der Ellenbeuge beim Tragen schwerer Einkaufstaschen',
      'Spannungsgefühl beim vollständigen Durchstrecken des Ellenbogens',
    ],
    tool: 'Daumen / Fingerknöchel',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 45,
    massageSteps: [
      'Unterarm entspannt auf dem Oberschenkel ablegen, damit der Bizeps weich bleibt.',
      'Mit dem gegenüberliegenden Daumen zwei bis drei Fingerbreit oberhalb der Ellenbeuge seitlich unter den Bizeps tasten.',
      'Empfindlichen Knoten gegen den Oberarmknochen 45 Sekunden ruhig halten.',
    ],
    stretch: {
      title: 'Sanfte Armbeuger-Streckung',
      targetMuscle: 'M. brachialis & M. biceps brachii',
      durationSec: 35,
      steps: [
        'Betroffenen Arm gestreckt nach hinten-unten führen, Handfläche zeigt nach vorne.',
        'Finger locker an einer Tischkante oder Wand abstützen und Oberkörper minimal nach vorne verlagern.',
        'Sanfte Dehnung über die Ellenbeuge 35 Sekunden halten.',
      ],
      breathingTip:
        'Ellenbogen nicht gewaltsam überstrecken, ruhig und gleichmäßig weiteratmen.',
    },
    posMale: { x: 0.295, y: 1.115, z: 0.02 },
    posFemale: { x: 0.245, y: 1.081, z: -0.025 },
    surfaceDir: { x: 0.22, y: 0.05, z: 0.97 },
  },
  {
    id: 'trp_gracilis',
    code: 'TrP 55',
    muscleGerman: 'Schlanker Schenkelmuskel',
    muscleLatin: 'M. gracilis',
    regionIds: ['oberschenkel_innen', 'knie_vorn'],
    bilateral: true,
    glbMuscleMeshes: ['adductors'],
    anatomyLocation:
      'Langer, schmaler Muskel an der oberflächlichen Innenseite des Oberschenkels vom Schambein bis unterhalb des Innenknies (Pes anserinus).',
    palpationCue:
      'Im Sitzen das Knie locker nach außen legen und genau mittig an der innersten Kante des Oberschenkels nach einem straffen, brennend empfindlichen Strang tasten.',
    referredPainDescription:
      'Verursacht einen charakteristischen heißen, brennenden oder stechenden Schmerz entlang der gesamten Oberschenkel-Innenseite bis an die Knie-Innenseite.',
    symptoms: [
      'Brennendes Ziehen an der Oberschenkel-Innenseite auch in Ruhe',
      'Druckempfindlichkeit knapp unterhalb des inneren Kniegelenks',
      'Unangenehmes Gefühl beim Übereinanderschlagen der Knie',
    ],
    tool: 'Faszienrolle',
    pressureLevel: 'Sanft',
    recommendedDurationSec: 45,
    massageSteps: [
      'In Bauchlage das betroffene Bein seitlich anwinkeln und die Oberschenkel-Innenseite auf eine weiche Faszienrolle legen.',
      'Langsam in der Mitte der Innenseite nach empfindlichen Strängen suchen (oder im Sitzen sanft mit Daumen und Fingern greifen).',
      'Punkt 45 Sekunden ruhig halten, bis das ziehende Brennen nachlässt.',
    ],
    stretch: {
      title: 'Gestreckte Innenschenkel-Dehnung',
      targetMuscle: 'M. gracilis & Mm. adductores',
      durationSec: 45,
      steps: [
        'Breiten Grätschstand einnehmen, beide Fußspitzen zeigen nach vorne.',
        'Gewicht langsam auf das gesunde Bein verlagern, während das betroffene Bein gestreckt bleibt.',
        'Zug von der Leiste bis zum Innenknie 45 Sekunden halten.',
      ],
      breathingTip:
        'Becken ruhig und tief atmen, nicht ruckartig nachfedern.',
    },
    posMale: { x: 0.031, y: 0.655, z: 0.015 },
    posFemale: { x: 0.043, y: 0.635, z: 0.013 },
    surfaceDir: { x: -0.9, y: -0.25, z: 0.36 },
  },
  {
    id: 'trp_semitendinosus',
    code: 'TrP 56',
    muscleGerman: 'Halbsehnen- & Plattsehnenmuskel',
    muscleLatin: 'M. semitendinosus & M. semimembranosus',
    regionIds: ['oberschenkel_hinten', 'kniekehle_hinten'],
    bilateral: true,
    glbMuscleMeshes: ['hamstrings'],
    anatomyLocation:
      'Innere Gruppe der Oberschenkelrückseite zwischen Sitzbeinhöcker und innerer Kniekehle.',
    palpationCue:
      'Auf halber Strecke zwischen Gesäßfalte und Kniekehle auf der inneren Hälfte der Oberschenkel-Rückseite nach festen Längssträngen tasten.',
    referredPainDescription:
      'Projiziert intensiven Schmerz direkt in die untere Gesäßfalte (Sitzbein) sowie entlang der inneren Oberschenkelrückseite hinab in die innere Kniekehle und obere Wade.',
    symptoms: [
      'Schmerz an der unteren Gesäßfalte beim Sitzen auf harten Stühlen',
      'Ziehen in der inneren Kniekehle beim Gehen oder Vorbeugen',
      'Eingeschränkte Beinstreckung nach langem Sitzen',
    ],
    tool: 'Massageball',
    pressureLevel: 'Kräftig',
    recommendedDurationSec: 50,
    massageSteps: [
      'Auf einen festen Stuhl setzen und den Massageball unter die innere Hälfte der Oberschenkel-Rückseite legen.',
      'Langsam zwischen Sitzbeinhöcker und oberer Kniekehle rollen.',
      'Am empfindlichsten Punkt 50 Sekunden pausieren und das Knie dabei langsam 3–4 Mal strecken und beugen.',
    ],
    stretch: {
      title: 'Innere Hamstring-Dehnung mit Fußdrehung',
      targetMuscle: 'M. semitendinosus & M. semimembranosus',
      durationSec: 45,
      steps: [
        'Ferse des betroffenen Beins auf einen niedrigen Hocker stellen und Fußspitze leicht nach außen drehen.',
        'Mit langem, geradem Rücken aus der Hüfte sanft nach vorne neigen.',
        'Zug an der inneren Oberschenkelrückseite 45 Sekunden halten.',
      ],
      breathingTip:
        'Beim Ausatmen die Schultern entspannen und die Hüfte minimal tiefer kippen.',
    },
    posMale: { x: 0.093, y: 0.625, z: -0.082 },
    posFemale: { x: 0.093, y: 0.606, z: -0.081 },
    surfaceDir: { x: -0.2, y: -0.08, z: -0.98 },
  },
  {
    id: 'trp_tibialis_posterior',
    code: 'TrP 57',
    muscleGerman: 'Hinterer Schienbeinmuskel',
    muscleLatin: 'M. tibialis posterior',
    regionIds: ['wade_achillessehne', 'knoechel_fusssohle'],
    bilateral: true,
    glbMuscleMeshes: ['calf'],
    anatomyLocation:
      'Tiefster Muskel der Unterschenkel-Rückseite direkt hinter dem Schienbein und unterhalb des Schollenmuskels.',
    palpationCue:
      'Im Sitzen den Unterschenkel locker ablegen und in der Mitte des Unterschenkels von hinten-innen hinter der inneren Schienbeinkante tief in Richtung Wadenmitte tasten.',
    referredPainDescription:
      'Zentraler Auslöser für tiefen Achillessehnenschmerz und großflächigen Schmerz unter der gesamten Fußsohle und Ferse beim Laufen auf unebenem Boden.',
    symptoms: [
      'Stechender Schmerz an der Achillessehne beim Abrollen des Fußes',
      'Tiefer Fußsohlen- und Innenknöchelschmerz nach längerem Gehen',
      'Ermüdung des Fußgewölbes bei Lauf- oder Wandertouren',
    ],
    tool: 'Massageball',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 50,
    massageSteps: [
      'Im Sitzen den betroffenen Fuß über das andere Knie legen, damit die Wadenmuskulatur weich bleibt.',
      'Mit beiden Daumen oder einem kleinen Ball behutsam hinter der inneren Schienbeinkante in die tiefe Wade einsinken.',
      'Den druckempfindlichen tiefen Strang 50 Sekunden ruhig halten und den Fuß sanft kreisen.',
    ],
    stretch: {
      title: 'Tiefe Waden- & Gewölbedehnung',
      targetMuscle: 'M. tibialis posterior & M. soleus',
      durationSec: 45,
      steps: [
        'In Ausfallschritt vor eine Wand stellen, hintere Ferse bleibt fest am Boden.',
        'Hinteres Knie leicht beugen und das Gewicht minimal zur Fußaußenkante führen, ohne das Gewölbe einzuknicken.',
        'Tiefen Zug hinter dem inneren Schienbein und der Achillessehne 45 Sekunden halten.',
      ],
      breathingTip:
        'Ruhig ausatmen und die Ferse schwer auf der Unterlage halten.',
    },
    posMale: { x: 0.132, y: 0.275, z: -0.118 },
    posFemale: { x: 0.134, y: 0.267, z: -0.109 },
    surfaceDir: { x: -0.35, y: -0.14, z: -0.92 },
  },
  {
    id: 'trp_extensor_digitorum_longus',
    code: 'TrP 58',
    muscleGerman: 'Langer Zehenstrecker',
    muscleLatin: 'M. extensor digitorum longus',
    regionIds: ['fussruecken_zehen', 'knie_schienbein'],
    bilateral: true,
    glbMuscleMeshes: ['shin_muscles'],
    anatomyLocation:
      'Oberer vorderer-äußerer Unterschenkel, direkt seitlich neben dem vorderen Schienbeinmuskel unterhalb des Wadenbeinköpfchens.',
    palpationCue:
      'Im Sitzen die Zehen aktiv nach oben ziehen: Drei bis vier Fingerbreit unterhalb des äußeren Knieknochens (zwischen Schienbein und Wadenbein) springt der Muskelbauch fühlbar an.',
    referredPainDescription:
      'Sendet charakteristischen Schmerz über den gesamten Fußrücken (Spann) bis in die mittleren drei Zehen (2. bis 4. Zeh) sowie an die Vorderseite des Sprunggelenks.',
    symptoms: [
      'Ziehender Schmerz auf dem Fußrücken und in den mittleren Zehen',
      'Druckgefühl vorne am Sprunggelenk beim Abrollen oder Treppensteigen',
      'Neigung zu Zehenkrämpfen oder Stolpern bei müden Füßen',
    ],
    tool: 'Massageball',
    pressureLevel: 'Moderat',
    recommendedDurationSec: 45,
    massageSteps: [
      'Auf einem Stuhl sitzen und den Fuß flach aufstellen.',
      'Mit dem Daumenknöchel oder Massageball drei Fingerbreit unterhalb des äußeren Knieknochens (vor dem Wadenbein) das feste Muskelbett aufsuchen.',
      'Empfindlichen Punkt 45 Sekunden drücken und die Zehen dabei langsam anheben und entspannen.',
    ],
    stretch: {
      title: 'Fußspann- & Zehenstrecker-Dehnung',
      targetMuscle: 'M. extensor digitorum longus',
      durationSec: 40,
      steps: [
        'Im Sitzen den betroffenen Fuß auf dem gegenüberliegenden Oberschenkel ablegen.',
        'Mit der Hand alle Zehen und den Vorfuß sanft Richtung Fußsohle einrollen (Plantarflexion).',
        'Langen Zug über Fußrücken und vorderen Unterschenkel 40 Sekunden halten.',
      ],
      breathingTip:
        'Langsam ausatmen und den Fußspann weich loslassen.',
    },
    posMale: { x: 0.192, y: 0.36, z: -0.017 },
    posFemale: { x: 0.152, y: 0.349, z: -0.008 },
    surfaceDir: { x: 0.66, y: -0.02, z: 0.75 },
  },
];

/**
 * 12 additional anatomical pain regions (expanding the atlas from 14 base regions to 26 complete regions).
 */
export const EXTRA_PAIN_REGIONS: PainRegion[] = [
  {
    id: 'kiefer_gesicht',
    title: 'Kiefer, Wange & Gesicht',
    medicalRegion: 'Regio masseterica & temporomandibularis (CMD)',
    preferredView: 'front',
    summary:
      'Kieferschmerzen, Zähneknirschen sowie unerklärliche Ohren- oder Backenzahnschmerzen stammen sehr häufig aus Triggerpunkten im Kaumuskel und Schläfenmuskel.',
    typicalCauses: [
      'Nächtliches Zähneknirschen oder unbewusstes Pressen bei Stress',
      'Häufiges Kaugummikauen oder einseitiges Kauen',
      'Fehlhaltung der Halswirbelsäule mit vorgeschobenem Kopf',
    ],
    cameraFocusMale: {
      target: { x: 0, y: 1.51, z: 0.04 },
      position: { x: 0.36, y: 1.54, z: 0.72 },
    },
    cameraFocusFemale: {
      target: { x: 0, y: 1.46, z: 0.04 },
      position: { x: 0.34, y: 1.5, z: 0.7 },
    },
    painZones: [
      {
        centerMale: { x: 0.063, y: 1.505, z: 0.052 },
        centerFemale: { x: 0.061, y: 1.462, z: 0.05 },
        surfaceDir: { x: 0.85, y: -0.05, z: 0.52 },
        radius: 0.062,
        mirrorX: true,
      },
    ],
    primaryTriggerPointIds: ['trp_masseter', 'trp_temporalis'],
    triggerPointIds: [
      'trp_masseter',
      'trp_temporalis',
      'trp_digastricus',
      'trp_scm',
    ],
  },
  {
    id: 'hinterkopf_schaedelbasis',
    title: 'Hinterkopf & Schädelbasis',
    medicalRegion: 'Regio occipitalis & suboccipitalis',
    preferredView: 'back',
    summary:
      'Verspannte kurze Nackenmuskeln an der Schädelbasis erzeugen einen tiefen Hinterkopf-Schmerz, der bogenförmig über den Kopf bis hinter die Augen ausstrahlt.',
    typicalCauses: [
      'Langes Hochschauen auf zu hoch platzierte Monitore',
      'Blick durch Gleitsichtbrillen mit überstrecktem Nacken',
      'Daueranspannung bei konzentrierter Bildschirmarbeit',
    ],
    cameraFocusMale: {
      target: { x: 0, y: 1.51, z: -0.04 },
      position: { x: 0.24, y: 1.54, z: -0.76 },
    },
    cameraFocusFemale: {
      target: { x: 0, y: 1.46, z: -0.04 },
      position: { x: 0.24, y: 1.49, z: -0.74 },
    },
    painZones: [
      {
        centerMale: { x: 0.025, y: 1.512, z: -0.036 },
        centerFemale: { x: 0.021, y: 1.466, z: -0.032 },
        surfaceDir: { x: 0.25, y: -0.15, z: -0.95 },
        radius: 0.072,
        mirrorX: true,
      },
    ],
    primaryTriggerPointIds: ['trp_suboccipitales', 'trp_splenius_capitis'],
    triggerPointIds: [
      'trp_suboccipitales',
      'trp_splenius_capitis',
      'trp_trapezius_upper',
      'trp_trapezius_lower',
    ],
  },
  {
    id: 'huefte_itband',
    title: 'Äußere Hüfte & IT-Band',
    medicalRegion: 'Regio trochanterica & tractus iliotibialis',
    preferredView: 'left',
    summary:
      'Schmerzen an der äußeren Hüfte, beim Liegen auf der Seite oder entlang der Oberschenkel-Außenseite werden meist durch den Kleinen Gesäßmuskel, den Schenkelbindenspanner und den äußeren Quadrizeps verursacht.',
    typicalCauses: [
      'Lauftraining mit schnellem Umfangsaufbau',
      'Langes Sitzen mit verkürzten Hüftbeugern und schwachen Gesäßmuskeln',
      'Seitliches Schlafen auf harter Matratze',
    ],
    cameraFocusMale: {
      target: { x: 0.14, y: 0.82, z: 0.01 },
      position: { x: 1.05, y: 0.88, z: 0.25 },
    },
    cameraFocusFemale: {
      target: { x: 0.13, y: 0.8, z: 0.01 },
      position: { x: 1.0, y: 0.86, z: 0.24 },
    },
    painZones: [
      {
        centerMale: { x: 0.161, y: 0.885, z: 0.025 },
        centerFemale: { x: 0.158, y: 0.874, z: 0.02 },
        surfaceDir: { x: 0.96, y: 0.0, z: 0.28 },
        radius: 0.115,
        mirrorX: true,
      },
    ],
    primaryTriggerPointIds: ['trp_gluteus_minimus', 'trp_tfl'],
    triggerPointIds: [
      'trp_gluteus_minimus',
      'trp_tfl',
      'trp_gluteus_medius',
      'trp_vastus_lateralis',
    ],
  },
  {
    id: 'knoechel_fusssohle',
    title: 'Außenknöchel, Ferse & Fußsohle',
    medicalRegion: 'Regio malleolaris lateralis & plantaris',
    preferredView: 'front',
    summary:
      'Beschwerden am Außenknöchel, an der Ferse oder im Fußgewölbe lassen sich wirksam über den langen Wadenbeinmuskel, die tiefe Wade und die Fußsohlenmuskulatur lösen.',
    typicalCauses: [
      'Früheres Umknicken des Sprunggelenks',
      'Langes Stehen oder Gehen in unflexiblen Schuhen',
      'Hohe Lauf- und Sprungbelastung auf hartem Boden',
    ],
    cameraFocusMale: {
      target: { x: 0.05, y: 0.14, z: 0.0 },
      position: { x: 0.45, y: 0.28, z: 0.88 },
    },
    cameraFocusFemale: {
      target: { x: 0.04, y: 0.13, z: 0.0 },
      position: { x: 0.42, y: 0.26, z: 0.85 },
    },
    painZones: [
      {
        centerMale: { x: 0.205, y: 0.094, z: -0.065 },
        centerFemale: { x: 0.152, y: 0.091, z: -0.058 },
        surfaceDir: { x: 0.98, y: 0.08, z: 0.12 },
        radius: 0.088,
        mirrorX: true,
      },
    ],
    primaryTriggerPointIds: ['trp_peroneus_longus', 'trp_abductor_hallucis'],
    triggerPointIds: [
      'trp_peroneus_longus',
      'trp_abductor_hallucis',
      'trp_tibialis_posterior',
      'trp_soleus',
      'trp_tibialis_anterior',
    ],
  },
  {
    id: 'stirn_vorderkopf',
    title: 'Stirn, Augenbraue & Scheitel',
    medicalRegion: 'Regio frontalis & parietalis',
    preferredView: 'front',
    summary:
      'Drückende Stirn-, Augenbrauen- und Scheitelkopfschmerzen entstehen klassisch durch übertragene Triggerpunkte aus Stirnmuskel, Kopfwender und kurzer Nackenmuskulatur.',
    typicalCauses: [
      'Langes konzentriertes Schauen auf Bildschirme oder Smartphones',
      'Verspannte Hals- und Nackenmuskulatur durch vorgeschobene Kopfhaltung',
      'Unbewusstes Stirnrunzeln bei Stress oder Blendlicht',
    ],
    cameraFocusMale: {
      target: { x: 0, y: 1.61, z: 0.05 },
      position: { x: 0.14, y: 1.68, z: 0.78 },
    },
    cameraFocusFemale: {
      target: { x: 0, y: 1.56, z: 0.05 },
      position: { x: 0.14, y: 1.63, z: 0.76 },
    },
    painZones: [
      {
        centerMale: { x: 0, y: 1.604, z: 0.127 },
        centerFemale: { x: 0, y: 1.555, z: 0.121 },
        surfaceDir: { x: 0, y: 0.12, z: 0.99 },
        radius: 0.072,
        mirrorX: false,
      },
      {
        centerMale: { x: 0, y: 1.685, z: 0.059 },
        centerFemale: { x: 0, y: 1.632, z: 0.061 },
        surfaceDir: { x: 0, y: 0.94, z: 0.34 },
        radius: 0.076,
        mirrorX: false,
      },
    ],
    primaryTriggerPointIds: ['trp_scm', 'trp_frontalis'],
    triggerPointIds: [
      'trp_frontalis',
      'trp_scm',
      'trp_suboccipitales',
      'trp_splenius_capitis',
      'trp_trapezius_upper',
      'trp_masseter',
    ],
  },
  {
    id: 'hals_vorn_seite',
    title: 'Vorderer & Seitlicher Hals',
    medicalRegion: 'Regio cervicalis anterior & lateralis',
    preferredView: 'front',
    summary:
      'Spannungs- oder Engegefühle an der Vorder- und Seitenfläche des Halses stammen nach Travell & Simons häufig aus Kopfwender, Treppenmuskeln und Kieferbodenmuskulatur.',
    typicalCauses: [
      'Flache Stress- und Brustatmung mit Überlastung der Atemhilfsmuskeln',
      'Langes Lesen oder Arbeiten mit nach vorne-unten geneigtem Kopf',
      'Zähnepressen und verspannte Kaumuskulatur',
    ],
    cameraFocusMale: {
      target: { x: 0, y: 1.44, z: 0.03 },
      position: { x: 0.28, y: 1.49, z: 0.8 },
    },
    cameraFocusFemale: {
      target: { x: 0, y: 1.4, z: 0.03 },
      position: { x: 0.28, y: 1.45, z: 0.78 },
    },
    painZones: [
      {
        centerMale: { x: 0.041, y: 1.435, z: 0.045 },
        centerFemale: { x: 0.038, y: 1.392, z: 0.038 },
        surfaceDir: { x: 0.55, y: -0.05, z: 0.83 },
        radius: 0.068,
        mirrorX: true,
      },
    ],
    primaryTriggerPointIds: ['trp_scm', 'trp_scaleni'],
    triggerPointIds: [
      'trp_scm',
      'trp_digastricus',
      'trp_scaleni',
      'trp_trapezius_upper',
    ],
  },
  {
    id: 'schulter_hinten_oberarm',
    title: 'Hintere Schulter & Oberarm-Rückseite',
    medicalRegion: 'Regio deltoidea posterior & brachii posterior',
    preferredView: 'back',
    summary:
      'Stechende oder tief ziehende Schmerzen an der Schulterrückseite und Oberarm-Rückseite entstehen oft durch den hinteren Deltamuskel, die Rundmuskeln und den Trizeps.',
    typicalCauses: [
      'Zug-, Wurf- oder Überkopfsportarten mit hoher Schulterbelastung',
      'Langfristig vorgestreckte Armhaltung am Lenkrad oder Schreibtisch',
      'Krafttraining mit hoher Druck- oder Zuglast ohne Ausgleichsdehnung',
    ],
    cameraFocusMale: {
      target: { x: 0.14, y: 1.27, z: -0.07 },
      position: { x: 0.62, y: 1.33, z: -0.92 },
    },
    cameraFocusFemale: {
      target: { x: 0.12, y: 1.23, z: -0.06 },
      position: { x: 0.58, y: 1.29, z: -0.88 },
    },
    painZones: [
      {
        centerMale: { x: 0.186, y: 1.325, z: -0.1 },
        centerFemale: { x: 0.173, y: 1.285, z: -0.079 },
        surfaceDir: { x: 0.42, y: 0.25, z: -0.87 },
        radius: 0.088,
        mirrorX: true,
      },
      {
        centerMale: { x: 0.263, y: 1.205, z: -0.075 },
        centerFemale: { x: 0.221, y: 1.168, z: -0.078 },
        surfaceDir: { x: 0.45, y: 0.0, z: -0.89 },
        radius: 0.085,
        mirrorX: true,
      },
    ],
    primaryTriggerPointIds: ['trp_deltoid_posterior', 'trp_teres_minor'],
    triggerPointIds: [
      'trp_deltoid_posterior',
      'trp_teres_major',
      'trp_teres_minor',
      'trp_triceps_brachii',
      'trp_subscapularis',
      'trp_infraspinatus',
      'trp_latissimus_dorsi',
    ],
  },
  {
    id: 'mittlerer_ruecken_bws',
    title: 'Mittlerer Rücken & Brustwirbelsäule',
    medicalRegion: 'Regio thoracica & infrascapularis (BWS)',
    preferredView: 'back',
    summary:
      'Dumpfe, nagende Schmerzen im mittleren Rücken und über den unteren hinteren Rippenbögen werden häufig durch Sägemuskeln, unteren Kapuzenmuskel und Rückenstrecker ausgelöst.',
    typicalCauses: [
      'Langes Sitzen in gekrümmter Rundrücken-Haltung',
      'Dreh- und Hebebewegungen mit einseitiger Rumpfbelastung',
      'Stark eingeschränkte Brustkorb-Beweglichkeit und flache Atmung',
    ],
    cameraFocusMale: {
      target: { x: 0, y: 1.15, z: -0.07 },
      position: { x: 0.24, y: 1.22, z: -0.98 },
    },
    cameraFocusFemale: {
      target: { x: 0, y: 1.12, z: -0.05 },
      position: { x: 0.24, y: 1.18, z: -0.94 },
    },
    painZones: [
      {
        centerMale: { x: 0, y: 1.145, z: -0.085 },
        centerFemale: { x: 0, y: 1.11, z: -0.057 },
        surfaceDir: { x: 0, y: -0.16, z: -0.99 },
        radius: 0.105,
        mirrorX: false,
      },
    ],
    primaryTriggerPointIds: ['trp_serratus_post_inf', 'trp_trapezius_lower'],
    triggerPointIds: [
      'trp_serratus_post_inf',
      'trp_trapezius_lower',
      'trp_latissimus_dorsi',
      'trp_erector_spinae',
      'trp_serratus_anterior',
      'trp_rhomboideus',
    ],
  },
  {
    id: 'oberschenkel_innen',
    title: 'Oberschenkel-Innenseite (Adduktoren)',
    medicalRegion: 'Regio femoris medialis',
    preferredView: 'front',
    summary:
      'Ziehende oder brennende Beschwerden an der Innenseite des Oberschenkels bis zur Leiste und Knie-Innenseite stammen meist aus der Adduktorengruppe und dem M. gracilis.',
    typicalCauses: [
      'Schnelle Richtungswechsel beim Sport (Fußball, Tennis, Laufen)',
      'Langes Sitzen mit eng zusammengepressten oder überschlagenen Beinen',
      'Fehlbelastung der Hüfte bei schwacher Gesäßmuskulatur',
    ],
    cameraFocusMale: {
      target: { x: 0, y: 0.68, z: 0.03 },
      position: { x: 0.2, y: 0.74, z: 1.06 },
    },
    cameraFocusFemale: {
      target: { x: 0, y: 0.66, z: 0.03 },
      position: { x: 0.2, y: 0.72, z: 1.02 },
    },
    painZones: [
      {
        centerMale: { x: 0.032, y: 0.675, z: 0.031 },
        centerFemale: { x: 0.045, y: 0.655, z: 0.027 },
        surfaceDir: { x: -0.82, y: -0.22, z: 0.53 },
        radius: 0.1,
        mirrorX: true,
      },
    ],
    primaryTriggerPointIds: ['trp_adductor_magnus', 'trp_gracilis'],
    triggerPointIds: [
      'trp_adductor_magnus',
      'trp_gracilis',
      'trp_vastus_medialis',
      'trp_iliopsoas',
    ],
  },
  {
    id: 'knie_vorn',
    title: 'Vorderes Knie & Kniescheibe',
    medicalRegion: 'Regio genus anterior & patellaris',
    preferredView: 'front',
    summary:
      'Schmerzen direkt rund um die Kniescheibe oder an der Knie-Innenseite werden nach Travell & Simons sehr häufig von Triggerpunkten im vorderen Oberschenkel (Quadrizeps) übertragen.',
    typicalCauses: [
      'Treppensteigen, Bergabgehen oder tiefe Kniebeugen unter Last',
      'Langes Sitzen mit stark angewinkelten Knien',
      'Lauf- oder Radtraining mit erhöhter Zugspannung auf der Kniescheibe',
    ],
    cameraFocusMale: {
      target: { x: 0, y: 0.49, z: 0.03 },
      position: { x: 0.24, y: 0.55, z: 0.98 },
    },
    cameraFocusFemale: {
      target: { x: 0, y: 0.47, z: 0.03 },
      position: { x: 0.24, y: 0.53, z: 0.95 },
    },
    painZones: [
      {
        centerMale: { x: 0.135, y: 0.485, z: 0.04 },
        centerFemale: { x: 0.115, y: 0.47, z: 0.034 },
        surfaceDir: { x: 0.22, y: -0.2, z: 0.95 },
        radius: 0.088,
        mirrorX: true,
      },
    ],
    primaryTriggerPointIds: ['trp_rectus_femoris', 'trp_vastus_medialis'],
    triggerPointIds: [
      'trp_rectus_femoris',
      'trp_vastus_medialis',
      'trp_vastus_lateralis',
      'trp_adductor_magnus',
      'trp_gracilis',
      'trp_tfl',
    ],
  },
  {
    id: 'kniekehle_hinten',
    title: 'Kniekehle & Hinteres Knie',
    medicalRegion: 'Regio genus posterior (Fossa poplitea)',
    preferredView: 'back',
    summary:
      'Tiefe Schmerzen in der Kniekehle beim Strecken, Treppenabsteigen oder Bergabgehen stehen meist im Zusammenhang mit Kniekehlenmuskel, hinterem Oberschenkel und oberer Wade.',
    typicalCauses: [
      'Bergablaufen und häufiges Treppenabsteigen',
      'Verkürzte hintere Oberschenkel- und Wadenmuskulatur durch langes Sitzen',
      'Langes Hocken oder plötzliche Drehbewegungen im Kniegelenk',
    ],
    cameraFocusMale: {
      target: { x: 0, y: 0.47, z: -0.06 },
      position: { x: 0.24, y: 0.53, z: -0.98 },
    },
    cameraFocusFemale: {
      target: { x: 0, y: 0.45, z: -0.06 },
      position: { x: 0.24, y: 0.51, z: -0.95 },
    },
    painZones: [
      {
        centerMale: { x: 0.135, y: 0.465, z: -0.086 },
        centerFemale: { x: 0.114, y: 0.451, z: -0.081 },
        surfaceDir: { x: -0.05, y: 0.2, z: -0.98 },
        radius: 0.085,
        mirrorX: true,
      },
    ],
    primaryTriggerPointIds: ['trp_popliteus', 'trp_gastrocnemius'],
    triggerPointIds: [
      'trp_popliteus',
      'trp_semitendinosus',
      'trp_biceps_femoris',
      'trp_gastrocnemius',
    ],
  },
  {
    id: 'fussruecken_zehen',
    title: 'Fußrücken & Zehen',
    medicalRegion: 'Regio dorsalis pedis & digitorum',
    preferredView: 'front',
    summary:
      'Schmerzen auf dem Fußspann, vorne am Sprunggelenk oder in den Zehen entstehen häufig nicht im Fuß selbst, sondern durch Triggerpunkte im vorderen Unterschenkel.',
    typicalCauses: [
      'Langes Autofahren oder häufiges Anheben der Fußspitze beim Laufen',
      'Eng geschnürtes oder zu steifes Schuhwerk',
      'Ermüdung der Fußheber nach Bergauf-Gehen oder Joggen',
    ],
    cameraFocusMale: {
      target: { x: 0, y: 0.11, z: 0.04 },
      position: { x: 0.24, y: 0.36, z: 0.86 },
    },
    cameraFocusFemale: {
      target: { x: 0, y: 0.1, z: 0.04 },
      position: { x: 0.22, y: 0.34, z: 0.82 },
    },
    painZones: [
      {
        centerMale: { x: 0.205, y: 0.04, z: 0.06 },
        centerFemale: { x: 0.15, y: 0.037, z: 0.06 },
        surfaceDir: { x: 0.18, y: 0.88, z: 0.44 },
        radius: 0.082,
        mirrorX: true,
      },
    ],
    primaryTriggerPointIds: ['trp_extensor_digitorum_longus', 'trp_tibialis_anterior'],
    triggerPointIds: [
      'trp_extensor_digitorum_longus',
      'trp_tibialis_anterior',
      'trp_peroneus_longus',
      'trp_abductor_hallucis',
    ],
  },
];
