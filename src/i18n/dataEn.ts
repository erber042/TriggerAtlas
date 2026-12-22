import type { AnatomyLocalePack } from './types';

export const ANATOMY_EN: AnatomyLocalePack = {
  regions: {
    schlaefe_kopfschmerz: {
      title: 'Temple & Side Head',
      medicalRegion: 'Temporal region (tension headache)',
      summary:
        'Temple and side-of-head aches frequently originate from myofascial trigger points in the temporalis, upper neck, and jaw muscles.',
      typicalCauses: [
        'Prolonged screen work with forward head posture',
        'Unconscious jaw clenching under stress',
        'Cold drafts across the neck and upper shoulders',
      ],
    },
    kiefer_gesicht: {
      title: 'Jaw, Cheek & Face',
      medicalRegion: 'Masseteric & temporomandibular region (TMJ)',
      summary:
        'Jaw pain, teeth grinding, and unexplained ear or molar aches frequently stem from hyperirritable trigger points in the masseter and temporalis muscles.',
      typicalCauses: [
        'Nighttime teeth grinding (bruxism) or daytime clenching',
        'Frequent gum chewing or one-sided chewing',
        'Cervical posture strain with a forward-shifted head',
      ],
    },
    hinterkopf_schaedelbasis: {
      title: 'Occiput & Skull Base',
      medicalRegion: 'Occipital & suboccipital region',
      summary:
        'Tight short suboccipital muscles at the base of the skull create a deep occiput ache that sweeps over the head to behind the eye.',
      typicalCauses: [
        'Looking slightly upward at a monitor placed too high',
        'Tilting the head back through progressive lenses',
        'Sustained concentration strain at a desk',
      ],
    },
    nacken_hws: {
      title: 'Neck & Cervical Spine',
      medicalRegion: 'Posterior & lateral cervical region',
      summary:
        'Neck muscle tension commonly restricts head rotation and sends aching impulses along the side of the neck to behind the ear.',
      typicalCauses: [
        'Elevated, tense shoulders while working at a desk',
        'Carrying heavy bags on one shoulder',
        'Unsupportive sleeping posture or pillow height',
      ],
    },
    schulter_vorn: {
      title: 'Anterior Shoulder & Upper Arm',
      medicalRegion: 'Anterior deltoid & shoulder joint region',
      summary:
        'Deep pain at the front of the shoulder is very often referred from the posterior infraspinatus, supraspinatus, subscapularis, or chest muscles.',
      typicalCauses: [
        'Overhead sports or heavy pressing workouts',
        'Rounded-forward shoulder posture',
        'Sleeping on the affected arm and shoulder',
      ],
    },
    schulterblatt_ruecken: {
      title: 'Shoulder Blade & Upper Back',
      medicalRegion: 'Scapular & interscapular region',
      summary:
        'Burning spots between the shoulder blades or directly over the scapula rank among the most frequent myofascial pain complaints.',
      typicalCauses: [
        'Extended sitting without mid-back support',
        'Fatigued upper-back postural stabilizers',
        'Chronic stress with shallow upper-chest breathing',
      ],
    },
    brust_rippen: {
      title: 'Chest Wall & Anterior Axilla',
      medicalRegion: 'Pectoral & lateral costal region',
      summary:
        'Shortened chest and rib muscles pull the shoulders forward and often create tightness into the front armpit fold or lateral ribs.',
      typicalCauses: [
        'Slouched posture over a laptop or steering wheel',
        'Heavy chest workouts without posterior balance',
        'Sustained forward-reaching manual work',
      ],
    },
    ellenbogen_unterarm: {
      title: 'Elbow & Forearm',
      medicalRegion: 'Cubital & antebrachial region (epicondylopathy)',
      summary:
        'Classic "tennis elbow" or "mouse arm" discomfort rarely originates in the bone — it is driven by trigger points in the forearm extensors, supinator, and flexors.',
      typicalCauses: [
        'Continuous computer mouse and keyboard use',
        'Repetitive twisting, gripping, and lifting',
        'Racquet sports, climbing, or tool work',
      ],
    },
    handgelenk_hand: {
      title: 'Wrist, Thumb & Hand',
      medicalRegion: 'Carpal & palmar/dorsal hand region',
      summary:
        'Aching in the wrist or base of the thumb frequently traces back to tight muscle knots higher up in the forearm or inside the thumb web.',
      typicalCauses: [
        'Extended wrist angle at a keyboard',
        'Repetitive smartphone thumb scrolling',
        'Precision manual work and sustained pinching',
      ],
    },
    lendenwirbel_kreuz: {
      title: 'Lower Back & Lumbar Spine',
      medicalRegion: 'Lumbar region (LBP)',
      summary:
        'Low back pain usually results from an interplay of deep quadratus lumborum knots, spinal erectors, glutes, and shortened hip flexors.',
      typicalCauses: [
        'Hours of sitting with shortened hip flexors',
        'Lifting loads with a rounded lower back',
        'Asymmetric standing or carrying habits',
      ],
    },
    bauch_leiste: {
      title: 'Abdomen & Groin',
      medicalRegion: 'Abdominal & inguinal region',
      summary:
        'Deep abdominal or groin discomfort is closely linked to trigger points in the iliopsoas hip flexor, abdominal wall muscles, and upper adductors.',
      typicalCauses: [
        'Shortened hip flexors from prolonged sitting',
        'Intense running, kicking, or core training',
        'Overload during twisting or sit-ups',
      ],
    },
    gesaess_ischias: {
      title: 'Glutes & Sciatic Region',
      medicalRegion: 'Gluteal region (pseudo-sciatica)',
      summary:
        'A tight piriformis or gluteus minimus can irritate surrounding structures and mimic sciatic pain radiating down the leg.',
      typicalCauses: [
        'Sitting with crossed legs or a wallet in the back pocket',
        'Long hours of car driving',
        'Running on hard surfaces without hip recovery',
      ],
    },
    huefte_itband: {
      title: 'Outer Hip & IT Band',
      medicalRegion: 'Trochanteric & iliotibial tract region',
      summary:
        'Outer hip tenderness when lying on your side or aching along the outer thigh typically stems from the gluteus minimus, TFL, and vastus lateralis.',
      typicalCauses: [
        'Rapid mileage increases in running or hiking',
        'Prolonged sitting with weak hip abductors',
        'Side-sleeping on a firm mattress',
      ],
    },
    oberschenkel_vorn: {
      title: 'Front Thigh',
      medicalRegion: 'Anterior femoral region',
      summary:
        'Trigger points in the quadriceps and adductors surprisingly often project aching pain directly into the front or sides of the kneecap.',
      typicalCauses: [
        'Downhill running or high-volume squats',
        'Cycling with a low saddle position',
        'Prolonged kneeling or deep squatting',
      ],
    },
    oberschenkel_hinten: {
      title: 'Back Thigh (Hamstrings)',
      medicalRegion: 'Posterior femoral region',
      summary:
        'Overloaded hamstring muscles trigger aching at the sitting bone and deep behind the knee joint.',
      typicalCauses: [
        'Chair-edge pressure during long sitting sessions',
        'Sprinting without an adequate warm-up',
        'Limited hip mobility and posterior tightness',
      ],
    },
    knie_schienbein: {
      title: 'Anterior Shin',
      medicalRegion: 'Anterior crural region',
      summary:
        'Front shin pain and tightness along the shinbone classically arise from overloaded foot and toe dorsiflexors along the outer edge of the tibia.',
      typicalCauses: [
        'Road running in stiff or worn shoes',
        'Long standing or steep downhill hiking',
        'Rapid mileage increases overloading the shin muscles',
      ],
    },
    wade_achillessehne: {
      title: 'Calf, Achilles & Heel',
      medicalRegion: 'Sural & calcaneal region',
      summary:
        'Deep trigger points in the gastrocnemius, soleus, and tibialis posterior are among the leading myofascial drivers of Achilles tendon and heel pain.',
      typicalCauses: [
        'Running or jumping without calf recovery',
        'Frequent wearing of raised-heel shoes',
        'Standing long hours on hard floors',
      ],
    },
    knoechel_fusssohle: {
      title: 'Outer Ankle, Heel & Sole',
      medicalRegion: 'Lateral malleolar & plantar region',
      summary:
        'Outer ankle aching, morning heel pain, and arch fatigue can be effectively eased by releasing the peroneus longus, deep calf, and plantar foot muscles.',
      typicalCauses: [
        'Prior ankle sprains or rolling the ankle',
        'Standing or walking in rigid, narrow footwear',
        'High-impact running on hard pavement',
      ],
    },
    stirn_vorderkopf: {
      title: 'Forehead, Brow & Crown',
      medicalRegion: 'Frontal & parietal region',
      summary:
        'Pressing forehead, eyebrow, and crown headaches are classically referred from trigger points in the frontalis, sternocleidomastoid, and suboccipital muscles.',
      typicalCauses: [
        'Prolonged focused screen or smartphone viewing',
        'Neck and suboccipital tension from forward head posture',
        'Unconscious brow furrowing under stress or glare',
      ],
    },
    hals_vorn_seite: {
      title: 'Front & Side Neck',
      medicalRegion: 'Anterior & lateral cervical region',
      summary:
        'Tightness or a lump-in-the-throat feeling along the front and side of the neck commonly traces to the SCM, scalenes, and digastric muscles.',
      typicalCauses: [
        'Shallow upper-chest stress breathing overworking neck muscles',
        'Long reading or desk work with a downward head tilt',
        'Jaw clenching and tight floor-of-mouth muscles',
      ],
    },
    schulter_hinten_oberarm: {
      title: 'Posterior Shoulder & Back Arm',
      medicalRegion: 'Posterior deltoid & brachial region',
      summary:
        'Sharp or deep aching across the back of the shoulder and rear upper arm commonly originates in the posterior deltoid, teres muscles, and triceps.',
      typicalCauses: [
        'Throwing, pulling, or overhead sports under high load',
        'Sustained forward-reaching posture at a desk or wheel',
        'Heavy pushing or pulling workouts without recovery stretches',
      ],
    },
    mittlerer_ruecken_bws: {
      title: 'Mid-Back & Thoracic Spine',
      medicalRegion: 'Thoracic & infrascapular region',
      summary:
        'Deep, nagging mid-back pain over the lower rear ribs is frequently referred from the serratus posterior inferior, lower trapezius, and spinal erectors.',
      typicalCauses: [
        'Extended slouched sitting with a rounded mid-back',
        'Twisting or lifting loads asymmetrically',
        'Stiff ribcage mobility paired with shallow breathing',
      ],
    },
    oberschenkel_innen: {
      title: 'Inner Thigh (Adductors)',
      medicalRegion: 'Medial femoral region',
      summary:
        'Pulling or burning discomfort along the inner thigh toward the groin and inner knee most often arises from the adductor group and gracilis muscle.',
      typicalCauses: [
        'Sharp cutting and lateral movements in field or court sports',
        'Long sitting with tightly pressed or crossed knees',
        'Hip overload when gluteal stabilizers are fatigued',
      ],
    },
    knie_vorn: {
      title: 'Front Knee & Kneecap',
      medicalRegion: 'Anterior knee & patellar region',
      summary:
        'Pain directly around the kneecap or inner front knee is very frequently referred from myofascial trigger points in the quadriceps and adductors.',
      typicalCauses: [
        'Stair climbing, downhill hiking, or loaded squats',
        'Sitting for long periods with deeply bent knees',
        'Running or cycling with high tension across the kneecap',
      ],
    },
    kniekehle_hinten: {
      title: 'Back of Knee (Popliteal Fossa)',
      medicalRegion: 'Posterior knee region (popliteal)',
      summary:
        'Deep aching behind the knee during full extension, stair descent, or downhill walking usually involves the popliteus, medial hamstrings, and upper calf.',
      typicalCauses: [
        'Downhill running and frequent stair descent',
        'Tight hamstrings and calves from prolonged sitting',
        'Extended crouching or sudden twisting at the knee',
      ],
    },
    fussruecken_zehen: {
      title: 'Top of Foot & Toes',
      medicalRegion: 'Dorsal foot & toe region',
      summary:
        'Aching across the top of the foot, front ankle, or middle toes frequently originates higher up in trigger points of the anterior lower leg muscles.',
      typicalCauses: [
        'Long driving or repetitive foot-lifting during running',
        'Tightly laced or overly rigid footwear',
        'Fatigue of the dorsiflexors after uphill walking or jogging',
      ],
    },
  },
  points: {
    trp_trapezius_upper: {
      muscleName: 'Upper Trapezius',
      anatomyLocation: 'Along the upper shoulder ridge midway between the neck base and shoulder tip.',
      palpationCue: 'Use the opposite hand to pinch the free upper muscle ridge on top of the shoulder like a handle between thumb and index finger.',
      referredPainDescription: 'Classically refers pain up the side of the neck to behind the ear, into the temple, and over the eyebrow.',
      symptoms: [
        'Tension headache in the temple',
        'Pulling neck pain when turning the head',
        'Elevated, tight shoulders',
      ],
      massageSteps: [
        'Let the shoulder on the affected side hang completely loose.',
        'Grasp the upper muscle ridge between thumb and index finger (pincer grip).',
        'Search for a firm, tender nodule (often radiates into the temple).',
        'Hold steady, tolerable pressure for 45 seconds or stroke in slow 1 cm passes.',
      ],
      stretch: {
        title: 'Lateral Neck Stretch',
        steps: [
          'Sit upright and anchor the affected hand beneath the chair seat to keep the shoulder down.',
          'Gently tilt your head to the opposite side until a clear stretch develops.',
          'Optionally rest the free hand lightly on the temple — use weight only, never pull hard.',
        ],
        breathingTip: 'Let the shoulder drop slightly lower on each slow exhale.',
      },
    },
    trp_scm: {
      muscleName: 'Sternocleidomastoid',
      anatomyLocation: 'Diagonal strap muscle along the side of the neck from behind the ear down to the breastbone.',
      palpationCue: 'Turn your head slightly away to make the thick diagonal cord stand out; gently roll it between thumb and fingertips without pressing onto the throat.',
      referredPainDescription: 'Refers pain over the forehead, around the eye, deep into the ear, and can trigger dizziness or sinus-like pressure.',
      symptoms: [
        'Forehead headache and pressure behind the eye',
        'Unexplained earache or lightheadedness',
        'Soreness along the front-side neck when turning',
      ],
      massageSteps: [
        'Slightly tilt your head toward the treated side so the muscle slackens.',
        'Pinch only the superficial muscle belly lightly between thumb and index finger (never press deep into the carotid pulse).',
        'Hold gentle pressure for 35 seconds along 2–3 tender spots from top to bottom.',
      ],
      stretch: {
        title: 'Gentle Anterior-Lateral Neck Stretch',
        steps: [
          'Place one hand gently over the collarbone to stabilize the lower attachment.',
          'Tilt your head back slightly and turn your chin upward toward the opposite side.',
          'Hold the mild stretch along the side-front of the neck for 35 seconds.',
        ],
        breathingTip: 'Keep your jaw unclenched and breathe slowly into the lower ribs.',
      },
    },
    trp_temporalis: {
      muscleName: 'Temporalis',
      anatomyLocation: 'Fan-shaped chewing muscle spread across the side of the skull above and slightly in front of the ear.',
      palpationCue: 'Lightly clench your teeth while placing fingertips above the ear — you will immediately feel the muscle bulge beneath your fingers.',
      referredPainDescription: 'Refers throbbing pain across the temple, over the eyebrow, and directly into the upper teeth.',
      symptoms: [
        'Throbbing temple headache',
        'Sensitivity or aching in the upper teeth',
        'Tightness around the temples after stress',
      ],
      massageSteps: [
        'Part your teeth slightly so the jaw relaxes.',
        'Use index and middle fingertips to glide gently in small circles above and in front of the ear.',
        'Hold tender spots with light, steady pressure for 35 seconds.',
      ],
      stretch: {
        title: 'Relaxed Jaw Opening',
        steps: [
          'Rest the tip of your tongue lightly on the roof of your mouth behind the front teeth.',
          'Slowly open your mouth comfortably while keeping the tongue anchored.',
          'Hold the gentle stretch for 30 seconds without forcing the jaw.',
        ],
        breathingTip: 'Exhale slowly through the mouth while softening the temples.',
      },
    },
    trp_levator_scapulae: {
      muscleName: 'Levator Scapulae',
      anatomyLocation: 'Runs from the upper cervical vertebrae down to the superior inner corner of the shoulder blade.',
      palpationCue: 'Follow the inner edge of your shoulder blade upward until you reach its upper bony corner — the tender cord sits directly above it.',
      referredPainDescription: 'Creates a sharp "stiff neck" angle pain that severely limits turning the head to check over the shoulder.',
      symptoms: [
        'Classic "stiff neck" when looking sideways',
        'Deep knot at the top inner corner of the shoulder blade',
        'Aching after carrying a backpack or shoulder bag',
      ],
      massageSteps: [
        'Trap a massage ball between the upper inner corner of the shoulder blade and a wall.',
        'Slightly tuck your chin and lean in until a distinct, relieving ache appears.',
        'Hold calmly for 50 seconds while taking slow, deep breaths.',
      ],
      stretch: {
        title: 'Armpit-Look Neck Stretch',
        steps: [
          'Sit upright and hold the chair edge with the hand on the affected side.',
          'Turn your head 45° to the opposite side and look down toward your opposite armpit.',
          'Gently guide the back of the head with the free hand for 40 seconds.',
        ],
        breathingTip: 'Keep the anchored shoulder dropped low throughout every exhale.',
      },
    },
    trp_splenius_capitis: {
      muscleName: 'Splenius Capitis',
      anatomyLocation: 'Deep posterior neck muscle running obliquely from the lower cervical spine up behind the ear.',
      palpationCue: 'Palpate two finger-widths beside the upper spine in the hollow just below the base of the skull.',
      referredPainDescription: 'Refers a sharp, localized ache directly to the crown (top) of the head and behind the eye.',
      symptoms: [
        'Pain focused directly on the top of the head',
        'Deep stiffness at the upper back of the neck',
        'Blurry eye fatigue after prolonged reading',
      ],
      massageSteps: [
        'Support your head on a pillow or rest back against a headrest.',
        'Press two fingertips gently into the deep neck hollow below the skull ridge.',
        'Hold steady moderate pressure for 40 seconds and make tiny 3 mm nods.',
      ],
      stretch: {
        title: 'Diagonal Neck Flexion',
        steps: [
          'Sit tall and drop your chin smoothly toward your chest.',
          'Rotate your head slightly (about 20°) away from the tight side.',
          'Hold the deep stretch at the back of the neck for 35 seconds.',
        ],
        breathingTip: 'Relax the tongue and shoulders on each exhale.',
      },
    },
    trp_infraspinatus: {
      muscleName: 'Infraspinatus',
      anatomyLocation: 'Covers the broad rear surface of the shoulder blade below the scapular spine.',
      palpationCue: 'Feel the flat back of your shoulder blade just below its horizontal bony ridge — tender spots here often radiate straight to the front of the shoulder.',
      referredPainDescription: 'Classic hidden culprit of anterior shoulder pain: sends a deep ache straight through the joint to the front shoulder and down the outer arm.',
      symptoms: [
        'Deep pain at the front of the shoulder despite a posterior knot',
        'Pain when reaching behind your back or fastening a seatbelt',
        'Difficulty sleeping on the affected shoulder',
      ],
      massageSteps: [
        'Place a massage ball directly on the center of the shoulder blade against a wall.',
        'Cross the affected arm loosely in front of your chest to open the muscle.',
        'Roll slowly in tiny circles until the referral into the front shoulder appears; hold 50 seconds.',
      ],
      stretch: {
        title: 'Cross-Body Posterior Shoulder Stretch',
        steps: [
          'Bring the affected arm horizontally across your chest at shoulder height.',
          'Gently hug the arm closer with your opposite forearm just above the elbow.',
          'Keep the shoulder blade low and hold for 40 seconds.',
        ],
        breathingTip: 'Exhale smoothly and avoid shrugging the shoulder toward the ear.',
      },
    },
    trp_rhomboideus: {
      muscleName: 'Rhomboid Major',
      anatomyLocation: 'Lies between the thoracic spine and the inner medial border of the shoulder blade.',
      palpationCue: 'Locate the tight band right along the inner rim of your shoulder blade midway down the upper back.',
      referredPainDescription: 'Produces a sharp, burning surface ache along the inner border of the shoulder blade and between the scapulae.',
      symptoms: [
        'Burning ache between the shoulder blades at rest',
        'Snapping or crunching sensation when rolling shoulders',
        'Upper-back fatigue during desk work',
      ],
      massageSteps: [
        'Position a massage ball between your spine and the inner edge of the shoulder blade against a wall (never on the spine itself).',
        'Hug your opposite shoulder to spread the shoulder blades apart.',
        'Roll slowly up and down and hold the tenderest knot for 50 seconds.',
      ],
      stretch: {
        title: 'Scapular Protraction Hug',
        steps: [
          'Interlace your fingers in front of your chest and turn palms forward.',
          'Push your hands away while gently rounding your upper back.',
          'Drop your chin lightly and hold the wide upper-back stretch for 40 seconds.',
        ],
        breathingTip: 'Breathe deeply into the space between your shoulder blades.',
      },
    },
    trp_deltoid_anterior: {
      muscleName: 'Anterior Deltoid',
      anatomyLocation: 'Front rounded cap of the shoulder descending from the outer collarbone to the upper arm.',
      palpationCue: 'Raise your arm slightly forward and feel the front curve of the shoulder cap just outside the armpit fold.',
      referredPainDescription: 'Projects local aching directly into the front and upper-outer part of the shoulder and upper arm.',
      symptoms: [
        'Anterior shoulder ache when lifting the arm forward',
        'Soreness during push-ups or bench pressing',
        'Localized tenderness along the front shoulder cap',
      ],
      massageSteps: [
        'Rest the affected arm loosely at your side or on a cushion.',
        'Press thumb or massage ball gently into the front-upper shoulder belly.',
        'Hold steady moderate pressure for 45 seconds and glide slowly downward.',
      ],
      stretch: {
        title: 'Rear-Clasp Shoulder Opening',
        steps: [
          'Stand tall and clasp your hands behind your lower back (or hold a towel).',
          'Roll your shoulders back and gently lift your hands slightly away from your hips.',
          'Hold the front-shoulder stretch for 35 seconds without arching your lower back.',
        ],
        breathingTip: 'Inhale across the collarbone and exhale while keeping the ribs soft.',
      },
    },
    trp_pectoralis_major: {
      muscleName: 'Pectoralis Major',
      anatomyLocation: 'Broad chest muscle spanning from the sternum and collarbone across to the upper arm.',
      palpationCue: 'Palpate two finger-widths below the collarbone and along the fleshy anterior armpit fold between thumb and fingers.',
      referredPainDescription: 'Refers aching across the front chest, anterior shoulder, and down the inner side of the arm into the ring and little fingers.',
      symptoms: [
        'Chest tightness and forward-rounded shoulders',
        'Aching along the front shoulder fold',
        'Discomfort down the inner arm during prolonged desk posture',
      ],
      massageSteps: [
        'Place a massage ball under the collarbone against a wall or door frame, or grasp the front armpit fold with your fingers.',
        'Work slowly from the center of the chest outward toward the shoulder.',
        'Hold tender spots for 45 seconds while letting the shoulder relax backward.',
      ],
      stretch: {
        title: 'Doorway Chest Opener',
        steps: [
          'Place your forearm vertically against a doorway at shoulder height.',
          'Step gently forward with the same-side foot until a wide chest stretch appears.',
          'Hold smoothly for 40 seconds without forcing the shoulder joint.',
        ],
        breathingTip: 'Take slow, expansive breaths into the upper chest.',
      },
    },
    trp_pectoralis_minor: {
      muscleName: 'Pectoralis Minor',
      anatomyLocation: 'Deep triangular chest muscle beneath pectoralis major, running from the 3rd–5th ribs to the coracoid process.',
      palpationCue: 'Find the small bony knob just below the outer third of the collarbone and press gently inward and slightly downward beneath the outer chest edge.',
      referredPainDescription: 'Refers deep anterior shoulder pain and can compress nerves/vessels beneath it, causing tingling into the arm and fingers.',
      symptoms: [
        'Deep pain at the front of the shoulder',
        'Tingling or numbness in the hand when raising the arm',
        'Persistently forward-tipped shoulder blade',
      ],
      massageSteps: [
        'Let the arm rest relaxed on a table or cushion so the outer chest softens.',
        'Use a massage ball against a doorframe or gentle fingertips just below the outer collarbone.',
        'Hold steady, gentle-to-moderate pressure for 45 seconds (stop immediately if sharp tingling occurs).',
      ],
      stretch: {
        title: 'High-Angle Doorway Stretch',
        steps: [
          'Rest your forearm against a doorframe slightly above shoulder height (about 120°).',
          'Lean smoothly forward until you feel a deep stretch beneath the outer collarbone.',
          'Hold for 40 seconds while keeping the head neutral.',
        ],
        breathingTip: 'Exhale deeply and allow the shoulder blade to glide down the back.',
      },
    },
    trp_extensor_carpi: {
      muscleName: 'Extensor Carpi Radialis Longus',
      anatomyLocation: 'Outer-top forearm ridge just below the outer elbow crease.',
      palpationCue: 'Cock your wrist backward slightly — the taut muscle ridge pops out 2–3 finger-widths below the outer elbow.',
      referredPainDescription: 'Primary driver of lateral elbow pain ("tennis elbow") radiating straight down to the back of the wrist and hand.',
      symptoms: [
        'Sharp outer elbow pain when gripping or pouring',
        'Aching across the back of the wrist after computer work',
        'Weakened grip strength',
      ],
      massageSteps: [
        'Rest your forearm palm-down on a table or your thigh.',
        'Press the opposite thumb or knuckles firmly into the tender belly below the outer elbow.',
        'Hold 45 seconds or make slow strokes toward the elbow while relaxing the wrist.',
      ],
      stretch: {
        title: 'Forearm Extensor Stretch',
        steps: [
          'Extend your arm straight ahead with the palm facing down.',
          'Use the other hand to gently bend the wrist downward until you feel a pull along the top forearm.',
          'Hold smoothly for 35 seconds.',
        ],
        breathingTip: 'Keep the shoulder relaxed and avoid locking the elbow forcefully.',
      },
    },
    trp_brachioradialis: {
      muscleName: 'Brachioradialis',
      anatomyLocation: 'Thick thumb-side muscle forming the outer contour of the upper forearm across the elbow crease.',
      palpationCue: 'Hold your thumb pointing upward like a hammer and lift lightly — the thick muscle ridge on the outer elbow pops right into view.',
      referredPainDescription: 'Refers pain directly to the outer elbow and all the way down the thumb side of the forearm into the web of the thumb.',
      symptoms: [
        'Outer elbow and thumb-side wrist aching',
        'Soreness after carrying bags or using tools',
        'Fatigue in the outer forearm during typing',
      ],
      massageSteps: [
        'Rest your arm with the thumb pointing up.',
        'Pinch the thick outer muscle ridge just below the elbow crease between thumb and fingers.',
        'Hold tender spots for 45 seconds while gently flexing and extending the wrist.',
      ],
      stretch: {
        title: 'Pronated Wrist-Flexion Stretch',
        steps: [
          'Extend the arm forward, rotate the forearm inward so the thumb points down.',
          'Use the free hand to gently flex the wrist and fingers toward the body.',
          'Hold the stretch along the outer forearm for 35 seconds.',
        ],
        breathingTip: 'Exhale steadily and keep the neck soft.',
      },
    },
    trp_flexor_carpi: {
      muscleName: 'Flexor Carpi Radialis',
      anatomyLocation: 'Inner-front (palm side) of the upper forearm just below the inner elbow.',
      palpationCue: 'Turn your palm upward and palpate three finger-widths below the inner elbow crease slightly toward the thumb side.',
      referredPainDescription: 'Projects concentrated aching right into the crease on the palm side of the wrist.',
      symptoms: [
        'Pain on the palm side of the wrist when bending or pushing',
        'Inner elbow tightness ("golfer’s elbow" pattern)',
        'Stiffness after gripping racquets, handlebars, or weights',
      ],
      massageSteps: [
        'Lay the forearm palm-up on a cushion or table.',
        'Press the opposite thumb into the upper third of the inner forearm.',
        'Hold steady pressure for 40 seconds while letting the fingers curl naturally.',
      ],
      stretch: {
        title: 'Forearm Flexor Stretch',
        steps: [
          'Extend your arm forward with the palm facing outward and fingers pointing down.',
          'Use your other hand to gently pull the fingers back toward you.',
          'Hold the stretch along the inner forearm for 35 seconds.',
        ],
        breathingTip: 'Breathe evenly and keep the shoulder low.',
      },
    },
    trp_quadratus_lumborum: {
      muscleName: 'Quadratus Lumborum',
      anatomyLocation: 'Deep lateral lower-back muscle bridging the 12th rib and the top rim of the pelvis.',
      palpationCue: 'Find the soft waist hollow between your lowest rib and the top of your hip bone, slightly toward the back beside the spine.',
      referredPainDescription: 'Classic source of deep, stabbing low back pain radiating into the sacroiliac joint, outer hip (greater trochanter), and lower buttock.',
      symptoms: [
        'Sharp low back pain when turning in bed or standing up',
        'Pain aggravated by coughing, sneezing, or prolonged standing',
        'Deep ache into the side of the hip and buttock',
      ],
      massageSteps: [
        'Stand with your back angled against a wall and place a massage ball in the soft flank space between lowest rib and pelvis (stay off the spine and ribs).',
        'Bend your knees slightly to control pressure smoothly.',
        'Hold the tenderest deep point for 55 seconds while exhaling slowly.',
      ],
      stretch: {
        title: 'Standing Lateral Side Bend',
        steps: [
          'Stand tall and reach the arm on the tight side overhead.',
          'Slowly bend your torso toward the opposite side while pushing the hip gently out.',
          'Hold the open flank stretch for 40 seconds.',
        ],
        breathingTip: 'Breathe deeply into the stretched waist side to soften the deep fibers.',
      },
    },
    trp_erector_spinae: {
      muscleName: 'Lumbar Erector Spinae',
      anatomyLocation: 'Thick vertical muscle columns running parallel to both sides of the lumbar spine.',
      palpationCue: 'Feel the firm rope-like muscle ridges two finger-widths to the left and right of the lower spinal bumps.',
      referredPainDescription: 'Creates a broad, dull band of low back ache that extends downward into the buttock and upper sacrum.',
      symptoms: [
        'Stiff, tired lower back after prolonged sitting or standing',
        'Dull aching band across the lower spine',
        'Difficulty bending forward smoothly in the morning',
      ],
      massageSteps: [
        'Place a peanut (double) ball horizontally on the lower back so the spine sits safely in the center groove.',
        'Lean lightly against a wall or lie on a mat with bent knees.',
        'Roll slowly up and down the lumbar muscles and pause 50 seconds on tight knots.',
      ],
      stretch: {
        title: 'Child’s Pose Lower-Back Release',
        steps: [
          'Kneel on a mat, sit your hips back toward your heels, and fold your torso forward.',
          'Reach your arms comfortably forward and rest your forehead down.',
          'Hold the gentle lumbar decompression for 45 seconds.',
        ],
        breathingTip: 'Send each inhale wide into the lower back.',
      },
    },
    trp_iliopsoas: {
      muscleName: 'Iliopsoas (Hip Flexor)',
      anatomyLocation: 'Deep core hip flexor running from the lumbar spine through the pelvis to the inner upper thigh.',
      palpationCue: 'Lie on your back with knees bent; gently sink fingertips halfway between the navel and front hip bone, angling slightly inward toward the spine.',
      referredPainDescription: 'Unique vertical pain band running up and down the lower back beside the spine, plus aching in the front groin and upper thigh.',
      symptoms: [
        'Vertical lower-back ache worse when standing upright',
        'Difficulty straightening up fully after sitting',
        'Deep front hip or groin tightness',
      ],
      massageSteps: [
        'Lie on your back with both knees bent so the abdominal wall is completely soft.',
        'Place flat fingertips halfway between the navel and front pelvic bone; sink in slowly on an exhale (stop if you feel a strong pulse).',
        'Hold gentle, steady pressure for 40 seconds while keeping the abdomen relaxed.',
      ],
      stretch: {
        title: 'Half-Kneeling Hip Flexor Stretch',
        steps: [
          'Kneel on one knee (padded mat) with the opposite foot planted in front.',
          'Gently tuck your tailbone under (engage the rear glute) and glide the hips slightly forward.',
          'Hold the front-hip opening for 45 seconds without arching your lower back.',
        ],
        breathingTip: 'Exhale smoothly while keeping your glute softly engaged.',
      },
    },
    trp_rectus_abdominis: {
      muscleName: 'Rectus Abdominis',
      anatomyLocation: 'Vertical front abdominal muscle running from the lower breastbone/ribs to the pubic bone.',
      palpationCue: 'With knees bent, gently palpate along the outer edges of the abdominal wall near the navel and just above the pubic rim.',
      referredPainDescription: 'Can refer horizontal pain straight through to the mid- or lower back, as well as aching in the lower abdomen and groin.',
      symptoms: [
        'Horizontal back ache across the waist or mid-back',
        'Lower abdominal tightness after intense core workouts',
        'Discomfort when straightening the torso fully',
      ],
      massageSteps: [
        'Lie on your back with knees bent to keep the belly soft.',
        'Use flat fingertips to search gently along the abdominal muscle just beside the midline.',
        'Hold tender spots with soft, calm pressure for 40 seconds while breathing into the belly.',
      ],
      stretch: {
        title: 'Gentle Sphinx Abdominal Stretch',
        steps: [
          'Lie face down and prop yourself lightly on your forearms with elbows under shoulders.',
          'Lift your chest gently while keeping your hips relaxed on the mat.',
          'Hold the mild abdominal lengthening for 35 seconds.',
        ],
        breathingTip: 'Breathe slowly down into your lower abdomen.',
      },
    },
    trp_piriformis: {
      muscleName: 'Piriformis',
      anatomyLocation: 'Deep pear-shaped rotator muscle running from the sacrum across the deep buttock to the outer hip bone.',
      palpationCue: 'Find the midpoint between your tailbone/sacrum and the prominent outer hip bone (greater trochanter) — press deeply right in the center of the buttock.',
      referredPainDescription: 'Sends deep aching through the buttock, sacroiliac joint, and down the back of the thigh — classic piriformis / pseudo-sciatica pattern.',
      symptoms: [
        'Deep buttock pain worse when sitting on firm seats or driving',
        'Radiating ache down the back of the thigh',
        'Pain when crossing the legs or rotating the hip outward',
      ],
      massageSteps: [
        'Sit on a firm massage ball placed under the center of the affected buttock, hands braced behind you.',
        'Cross the affected ankle over the opposite knee to expose the deep muscle.',
        'Roll slowly to the tenderest spot and hold steady pressure for 60 seconds.',
      ],
      stretch: {
        title: 'Supine Figure-4 Piriformis Stretch',
        steps: [
          'Lie on your back with both knees bent and place the affected ankle across the opposite knee.',
          'Thread your hands around the back of the lower thigh and pull gently toward your chest.',
          'Keep your tailbone heavy on the mat and hold for 45 seconds.',
        ],
        breathingTip: 'Soften the deep glute on every slow exhale.',
      },
    },
    trp_gluteus_medius: {
      muscleName: 'Gluteus Medius',
      anatomyLocation: 'Upper-outer buttock directly beneath the curved rim of the pelvic crest.',
      palpationCue: 'Trace the bony top rim of your pelvis at the back-side hip and press two finger-widths directly underneath it.',
      referredPainDescription: 'Major hidden source of "lumbago" — projects a wide band of pain across the lower back, sacrum, and upper buttock.',
      symptoms: [
        'Pain across the lower back right along the belt line',
        'Discomfort when standing on one leg or walking uphill',
        'Tenderness when lying on the affected hip',
      ],
      massageSteps: [
        'Stand angled against a wall with a massage ball just below the upper pelvic rim.',
        'Roll slowly along the curved pelvic ridge from the sacrum toward the outer hip.',
        'Pause 55 seconds on the most sensitive knot while exhaling deeply.',
      ],
      stretch: {
        title: 'Seated Glute Twist Stretch',
        steps: [
          'Sit on a mat with one leg extended and cross the affected foot over the opposite thigh.',
          'Hug the raised knee gently toward your opposite shoulder while sitting tall.',
          'Hold the stretch across the upper-outer glute for 45 seconds.',
        ],
        breathingTip: 'Keep your spine tall on the inhale and deepen gently on the exhale.',
      },
    },
    trp_rectus_femoris: {
      muscleName: 'Rectus Femoris',
      anatomyLocation: 'Central superficial muscle of the front thigh running from the front pelvis down to the kneecap.',
      palpationCue: 'Locate the upper third of the front thigh about a hand-width below the front hip bone and press straight into the firm muscle belly.',
      referredPainDescription: 'Projects a surprisingly sharp ache directly into the front of the kneecap and deep inside the knee joint, especially at night or on stairs.',
      symptoms: [
        'Front knee pain when walking down stairs',
        'Deep aching around the kneecap after sitting or cycling',
        'Tightness at the front hip during walking',
      ],
      massageSteps: [
        'Lie face down with a foam roller placed beneath the upper-middle front thigh.',
        'Support yourself on forearms and roll slowly from just below the hip bone down toward mid-thigh.',
        'Pause 50 seconds on tender spots and slowly bend/straighten the knee twice.',
      ],
      stretch: {
        title: 'Standing Quadriceps Stretch',
        steps: [
          'Stand tall holding a wall or chair and grasp your ankle behind you.',
          'Bring your heel gently toward your buttock while keeping knees close together.',
          'Tuck your pelvis slightly under and hold for 40 seconds.',
        ],
        breathingTip: 'Avoid overarching the lower back — breathe steadily into the ribs.',
      },
    },
    trp_biceps_femoris: {
      muscleName: 'Biceps Femoris (Hamstring)',
      anatomyLocation: 'Outer muscle of the posterior thigh running from the sitting bone down to the outer back of the knee.',
      palpationCue: 'While seated, press fingertips upward into the outer half of the back thigh midway between the sitting bone and the back of the knee.',
      referredPainDescription: 'Refers sharp aching directly into the outer back of the knee, up the back thigh, and into the buttock crease.',
      symptoms: [
        'Pain at the back of the thigh after sitting on hard chairs',
        'Pulling behind the outer knee when straightening the leg',
        'Tightness during running or bending forward',
      ],
      massageSteps: [
        'Sit on a firm chair or bench with a massage ball placed under the outer middle back thigh.',
        'Roll slowly forward and back until you locate a firm, tender cord.',
        'Hold steady pressure for 50 seconds while slowly extending and bending the knee.',
      ],
      stretch: {
        title: 'Elevated-Heel Hamstring Stretch',
        steps: [
          'Place your heel on a low stool or step with the knee softly unlocked.',
          'Hinge forward from your hips with a straight back until a clear stretch develops.',
          'Hold comfortably for 45 seconds.',
        ],
        breathingTip: 'Lengthen through the spine on each inhale and relax the thigh on the exhale.',
      },
    },
    trp_tibialis_anterior: {
      muscleName: 'Tibialis Anterior',
      anatomyLocation: 'Runs right alongside the outer edge of the shinbone from below the outer knee down to the front ankle.',
      palpationCue: 'Pull your toes upward — the firm muscle ridge immediately to the outside of your sharp shinbone stands out clearly.',
      referredPainDescription: 'Sends aching straight down the front of the shin into the front of the ankle and out to the top of the big toe.',
      symptoms: [
        'Front shin soreness ("shin splints") during walking or running',
        'Aching at the front ankle crease and big toe',
        'Foot-slap fatigue on long uphill walks',
      ],
      massageSteps: [
        'Sit comfortably and cross the ankle over your opposite thigh, or kneel gently over a foam roller angled slightly outward.',
        'Press thumb or massage ball just to the outside of the shinbone (never directly on bone).',
        'Hold tender spots in the upper third for 45 seconds while flexing and pointing the foot.',
      ],
      stretch: {
        title: 'Front Shin & Ankle Stretch',
        steps: [
          'Sit on a chair and tuck the top of your toes gently onto the floor behind your heel.',
          'Press the front of the ankle gently forward until a pleasant stretch runs up the shin.',
          'Hold for 35 seconds.',
        ],
        breathingTip: 'Keep the ankle aligned and breathe calmly without cramping the toes.',
      },
    },
    trp_gastrocnemius: {
      muscleName: 'Gastrocnemius (Upper Calf)',
      anatomyLocation: 'Two-headed prominent upper calf muscle forming the shape of the back lower leg.',
      palpationCue: 'Palpate both the inner and outer fleshy bellies of the upper calf a hand-width below the knee crease.',
      referredPainDescription: 'Causes nighttime calf cramps and refers deep aching down the back of the calf straight into the instep (arch) of the foot.',
      symptoms: [
        'Nighttime calf cramps or sudden tightness',
        'Aching in the calf and under the foot arch when walking',
        'Soreness behind the knee when climbing stairs',
      ],
      massageSteps: [
        'Sit on the floor with your upper calf resting on a foam roller or massage ball.',
        'Cross the other leg on top if needed for extra pressure and rotate the leg gently inward and outward.',
        'Pause 55 seconds on tender knots while slowly circling the ankle.',
      ],
      stretch: {
        title: 'Straight-Knee Wall Calf Stretch',
        steps: [
          'Stand facing a wall in a split stance with the rear leg completely straight and heel flat.',
          'Lean your hips gently toward the wall until a strong stretch fills the upper calf.',
          'Hold for 45 seconds.',
        ],
        breathingTip: 'Keep the rear toes pointing straight ahead and exhale smoothly.',
      },
    },
    trp_soleus: {
      muscleName: 'Soleus (Deep Calf)',
      anatomyLocation: 'Deep, wide calf muscle beneath the gastrocnemius extending down alongside the Achilles tendon.',
      palpationCue: 'Pinch or press deep into the lower third of the calf just above and beside the Achilles tendon.',
      referredPainDescription: 'Leading myofascial cause of heel and Achilles tendon pain — mimics plantar fasciitis or Achilles tendinitis even without inflammation.',
      symptoms: [
        'Achilles tendon pain without signs of inflammation',
        'Heel aching when standing or running',
        'Feeling of tight ankles during squats',
      ],
      massageSteps: [
        'Rest the lower third of the calf onto a massage ball.',
        'Shift slightly inward and outward to cover both sides beside the Achilles tendon.',
        'Hold 50 seconds while slowly pulling toes up and pointing them down.',
      ],
      stretch: {
        title: 'Bent-Knee Soleus Stretch',
        steps: [
          'Stand close to a wall in a short split stance.',
          'Bend both knees gently while keeping the rear heel firmly planted on the floor.',
          'Hold the deep stretch right above the Achilles tendon for 45 seconds.',
        ],
        breathingTip: 'Track the knee steadily over the middle of the foot.',
      },
    },
    trp_masseter: {
      muscleName: 'Masseter',
      anatomyLocation: 'Powerful jaw-closing muscle spanning from the cheekbone down to the outer angle of the lower jaw.',
      palpationCue: 'Clench your teeth lightly for a second: the thick muscle belly immediately bulges just in front of the earlobe below the cheekbone.',
      referredPainDescription: 'Refers intense pain into the upper and lower molars, jaw joint (TMJ), deep inside the ear (fullness or tinnitus sensation), and above the eyebrow.',
      symptoms: [
        'Jaw pain and clicking when chewing (TMJ)',
        'Morning facial stiffness from teeth grinding',
        'Dull earache or molar ache without dental cause',
      ],
      massageSteps: [
        'Let your mouth hang slightly open (about one finger-width) so teeth do not touch.',
        'Place index and middle fingertips flat on the muscle belly below the cheekbone.',
        'Glide slowly downward toward the jaw angle and hold tender knots gently for 40 seconds.',
        'While holding, slowly shift the lower jaw 2–3 mm left and right to release tension.',
      ],
      stretch: {
        title: 'Gentle Controlled Jaw Opening',
        steps: [
          'Rest the tip of your tongue gently against the roof of the mouth behind your upper front teeth.',
          'Slowly open your mouth as wide as comfortable while keeping the tongue on the palate.',
          'Hold pain-free for 30 seconds while keeping facial muscles soft.',
        ],
        breathingTip: 'Inhale gently through the nose and soften your jaw on every exhale.',
      },
    },
    trp_suboccipitales: {
      muscleName: 'Suboccipital Muscles',
      anatomyLocation: 'Small deep muscle group directly beneath the lower skull ridge between the occiput and top cervical vertebrae.',
      palpationCue: 'Slide your fingertips down the back of your head until they sink into the soft hollow directly under the bony skull rim.',
      referredPainDescription: 'Creates the classic "ram’s horn" headache sweeping from the skull base over the side of the head to deep behind the eye and forehead.',
      symptoms: [
        'Deep headache from the base of the skull to behind the eyes',
        'Lightheadedness and visual fatigue during screen work',
        'Stiffness with fine nodding or head rotation',
      ],
      massageSteps: [
        'Lie on your back and place a peanut (double) ball right under the bony base of your skull.',
        'Let the full weight of your head settle gently without pushing down.',
        'Perform tiny, slow yes/no micro-movements (5 mm) and hold tender spots for 50 seconds.',
      ],
      stretch: {
        title: 'Chin-Tuck Occipital Lengthening',
        steps: [
          'Sit tall and look straight ahead.',
          'Draw your chin horizontally back (gentle double chin) while lengthening the back of the skull upward.',
          'Hold the soft stretch right below the skull rim for 35 seconds.',
        ],
        breathingTip: 'Drop your shoulders on each exhale while keeping the neck long.',
      },
    },
    trp_scaleni: {
      muscleName: 'Scalenes (Anterior, Medius, Posterior)',
      anatomyLocation: 'Lateral neck muscles behind the sternocleidomastoid running from the cervical spine down to the 1st and 2nd ribs.',
      palpationCue: 'Place fingertips gently behind the sternocleidomastoid just above the collarbone and take a brief sharp inhale — the diagonal cords tense noticeably.',
      referredPainDescription: 'Refers pain across the upper chest, along the inner shoulder blade border, and all the way down the arm into the thumb and index finger.',
      symptoms: [
        'Aching or tingling down the arm into thumb and index finger',
        'Pain along the inner edge of the shoulder blade and upper chest',
        'Worsened by shallow stress breathing',
      ],
      massageSteps: [
        'Tilt your head slightly toward the treated side so the sternocleidomastoid softens.',
        'Gently palpate with two fingertips behind that muscle toward the collarbone (never compress a pulse).',
        'Hold taut bands with very light, steady pressure for 35 seconds.',
      ],
      stretch: {
        title: 'Gentle Scalene Stretch',
        steps: [
          'Anchor the opposite hand flat just below your collarbone and gently draw the skin downward.',
          'Tilt your head to the opposite side and turn your chin slightly upward.',
          'Hold the gentle side-front neck stretch for 35 seconds.',
        ],
        breathingTip: 'Breathe slowly into your abdomen so the upper ribs stay relaxed.',
      },
    },
    trp_supraspinatus: {
      muscleName: 'Supraspinatus',
      anatomyLocation: 'Lies in the bony trough above the spine of the shoulder blade beneath the upper trapezius.',
      palpationCue: 'Feel the horizontal bony ridge across the top of your shoulder blade and press into the deep muscular hollow directly above it.',
      referredPainDescription: 'Sends a deep, dull ache into the middle deltoid (outer shoulder) and down the outer arm toward the elbow.',
      symptoms: [
        'Painful arc when lifting the arm out to the side',
        'Deep shoulder ache when lying on the affected side',
        'Clicking or weakness when reaching overhead',
      ],
      massageSteps: [
        'Trap a massage ball above the shoulder blade ridge against a wall or doorframe.',
        'Lean your torso slightly forward so pressure angles downward into the hollow.',
        'Roll slowly from the inner blade edge toward the shoulder cap and hold 45 seconds.',
      ],
      stretch: {
        title: 'Behind-the-Back Shoulder Adduction',
        steps: [
          'Bring the affected arm gently behind your lower back.',
          'Hold the wrist with your opposite hand and draw it lightly across while keeping the shoulder down.',
          'Tilt your head slightly away to deepen the stretch for 40 seconds.',
        ],
        breathingTip: 'Exhale smoothly and consciously drop the shoulder away from the ear.',
      },
    },
    trp_subscapularis: {
      muscleName: 'Subscapularis',
      anatomyLocation: 'Covers the deep front face of the shoulder blade between the scapula and ribcage; accessed via the rear armpit.',
      palpationCue: 'Rest your arm forward, reach opposite fingers into the armpit, and press backward against the front surface of the shoulder blade.',
      referredPainDescription: 'Key driver of "frozen shoulder": produces a deep band of pain across the back of the shoulder, down the arm, and like a bracelet around the wrist.',
      symptoms: [
        'Severely restricted external rotation and arm elevation ("frozen shoulder")',
        'Deep posterior shoulder ache even at rest',
        'Band-like aching wrapped around the wrist',
      ],
      massageSteps: [
        'Lie on your back or rest the affected arm comfortably on a pillow.',
        'Slide the opposite thumb gently under the outer edge of the shoulder blade inside the armpit.',
        'When you find the deep tender band, hold gentle, steady pressure for 45 seconds — never jab abruptly.',
      ],
      stretch: {
        title: 'Doorway External Rotation Stretch',
        steps: [
          'Bend the elbow 90° and place the forearm against a doorframe at shoulder height.',
          'Turn your torso slowly forward and slightly away from the arm.',
          'Hold the gentle deep anterior shoulder opening for 40 seconds.',
        ],
        breathingTip: 'Soften the front of the shoulder on every slow exhale.',
      },
    },
    trp_teres_minor: {
      muscleName: 'Teres Minor',
      anatomyLocation: 'Slender rotator cuff muscle on the outer lateral border of the shoulder blade just below the infraspinatus.',
      palpationCue: 'Palpate two finger-widths below the rear armpit crease along the outer bony edge of the shoulder blade for a firm, pea-sized knot.',
      referredPainDescription: 'Produces a sharp, intensely localized pain directly in the back of the shoulder joint, sometimes with tingling in the ring and little fingers.',
      symptoms: [
        'Pinpoint sharp pain at the back of the shoulder joint',
        'Discomfort reaching into a back pocket',
        'Residual rear shoulder ache after releasing infraspinatus',
      ],
      massageSteps: [
        'Stand angled against a wall and position a massage ball right on the outer edge of the shoulder blade.',
        'Cross your arm loosely across your chest to expose the border.',
        'Roll slowly in short passes and hold the tenderest knot for 45 seconds.',
      ],
      stretch: {
        title: 'Gentle Sleeper Stretch',
        steps: [
          'Lie on your affected side with upper arm straight forward at 90° and elbow bent 90°.',
          'Use the opposite hand to press the forearm gently downward toward the floor.',
          'Stop at a mild posterior shoulder stretch and hold for 40 seconds.',
        ],
        breathingTip: 'Keep your shoulder blade pinned gently down and breathe evenly.',
      },
    },
    trp_trapezius_lower: {
      muscleName: 'Lower Trapezius',
      anatomyLocation: 'Lower triangular portion of the trapezius spanning from the lower shoulder blade down to the mid-thoracic spine.',
      palpationCue: 'Palpate diagonally downward from the lower inner corner of the shoulder blade toward the middle spine for a deep burning point.',
      referredPainDescription: 'Refers surprisingly far upward into the upper neck, base of the skull, shoulder cap, and burning between the shoulder blades.',
      symptoms: [
        'Burning upper-neck ache that persists despite local neck massage',
        'Deep tender knot beside the mid-thoracic spine',
        'Mid-back fatigue during prolonged upright sitting',
      ],
      massageSteps: [
        'Place a massage ball beside the mid-thoracic spine against a wall (stay off the spinous processes).',
        'Hug both shoulders to draw the shoulder blades apart.',
        'Hold steady moderate pressure for 50 seconds while taking slow deep breaths.',
      ],
      stretch: {
        title: 'Upper-Back Scapular Spread',
        steps: [
          'Clasp your hands in front of your chest and reach your arms straight forward.',
          'Gently round the upper back and tuck your chin lightly toward your chest.',
          'Hold the wide mid-back stretch for 40 seconds.',
        ],
        breathingTip: 'Inhale deeply into the back of your ribcage.',
      },
    },
    trp_latissimus_dorsi: {
      muscleName: 'Latissimus Dorsi',
      anatomyLocation: 'Broad back muscle along the lateral-posterior torso from the rear armpit fold down to the pelvis.',
      palpationCue: 'Lift your arm slightly and pinch the thick muscle fold forming the rear wall of the armpit along the outer ribs.',
      referredPainDescription: 'Causes a stubborn ache right at the lower tip of the shoulder blade, often radiating down the back of the arm into the ring and little fingers.',
      symptoms: [
        'Persistent dull ache just below the shoulder blade tip',
        'Tightness when reaching both arms overhead',
        'Pain radiating down the inner/back arm to the little finger',
      ],
      massageSteps: [
        'Lie on your side with a foam roller placed just below the armpit under the outer back.',
        'Extend the bottom arm overhead and roll slightly backward onto the broad muscle belly.',
        'Roll slowly beside the shoulder blade and hold tender spots for 50 seconds.',
      ],
      stretch: {
        title: 'Doorway Side Lat Stretch',
        steps: [
          'Grasp a doorframe overhead at head height with the affected hand.',
          'Shift your hips sideways away from the frame and hinge slightly forward.',
          'Hold the long stretch from armpit to waist for 40 seconds.',
        ],
        breathingTip: 'Breathe into the stretched flank and soften deeper on each exhale.',
      },
    },
    trp_serratus_anterior: {
      muscleName: 'Serratus Anterior',
      anatomyLocation: 'Fan-shaped muscle wrapping the lateral ribcage over ribs 5–7 directly below the armpit.',
      palpationCue: 'Place your hand flat on the side ribs a hand-width below your armpit and gently palpate between the rib ridges.',
      referredPainDescription: 'Generates classic side-rib pain ("side stitch"), aching along the lower shoulder blade border, and discomfort during deep inhalation.',
      symptoms: [
        'Sharp side-rib stitch while running or breathing deeply',
        'Tenderness along the side ribs when lying down',
        'Pulling ache at the lower angle of the shoulder blade',
      ],
      massageSteps: [
        'Rest the affected arm comfortably overhead to open the lateral ribs.',
        'Use flat fingertips of the opposite hand to palpate gently over ribs 5–7.',
        'Stroke tenderly along the rib direction and hold sensitive spots for 40 seconds.',
      ],
      stretch: {
        title: 'Open Side-Rib Stretch',
        steps: [
          'Stand tall, reach the affected arm overhead, and side-bend gently away.',
          'Rotate your chest slightly upward toward the ceiling.',
          'Hold the open ribcage stretch for 35 seconds.',
        ],
        breathingTip: 'Take slow lateral rib breaths to soften intercostal tension.',
      },
    },
    trp_serratus_post_inf: {
      muscleName: 'Serratus Posterior Inferior',
      anatomyLocation: 'Flat deep muscle at the thoracolumbar junction directly overlying the lowest four ribs.',
      palpationCue: 'Palpate just below the lower shoulder blade beside the spine directly over the palpable lower posterior ribs.',
      referredPainDescription: 'Produces a deep, nagging mid-to-low back ache centered over the lower ribs that rarely eases with simple stretching.',
      symptoms: [
        'Deep, stubborn ache at the mid-to-lower back transition',
        'Discomfort when twisting the torso or taking a deep breath',
        'Residual back ache after treating lower lumbar muscles',
      ],
      massageSteps: [
        'Place a massage ball beside the lower thoracic spine over the bottom ribs against a wall.',
        'Apply controlled, moderate pressure in tiny circles (never press abruptly on ribs).',
        'Hold the sharpest tender spot for 45 seconds while breathing into the lower back.',
      ],
      stretch: {
        title: 'Seated Thoracic Rotation',
        steps: [
          'Sit tall on a chair with feet planted firmly on the floor.',
          'Rotate your upper torso slowly to the opposite side, resting one hand on the chair back.',
          'Hold the smooth twist for 40 seconds and switch sides.',
        ],
        breathingTip: 'Grow taller on the inhale and rotate a few millimeters further on the exhale.',
      },
    },
    trp_deltoid_posterior: {
      muscleName: 'Posterior Deltoid',
      anatomyLocation: 'Rear portion of the shoulder cap spanning from the scapular spine to the outer upper arm.',
      palpationCue: 'Reach across with your opposite hand to feel the fleshy rear curve of the shoulder just above the rear armpit fold.',
      referredPainDescription: 'Projects localized aching directly into the back and outer cap of the shoulder down to mid-upper arm.',
      symptoms: [
        'Rear shoulder aching during rowing or pulling movements',
        'Tenderness when leaning back or lying on the shoulder',
        'Stiffness reaching the arm across the chest',
      ],
      massageSteps: [
        'Stand angled with the back of your shoulder against a wall and a massage ball on the posterior deltoid.',
        'Keep the arm completely relaxed at your side.',
        'Roll gently and hold tender knots with moderate pressure for 45 seconds.',
      ],
      stretch: {
        title: 'Horizontal Cross-Chest Stretch',
        steps: [
          'Bring the affected arm straight across your chest at shoulder height.',
          'Use the opposite forearm above the elbow to hug it gently closer.',
          'Keep the shoulder dropped and hold for 35 seconds.',
        ],
        breathingTip: 'Exhale smoothly while keeping your neck completely relaxed.',
      },
    },
    trp_biceps_brachii: {
      muscleName: 'Biceps Brachii',
      anatomyLocation: 'Front of the upper arm spanning from the shoulder joint down to the front elbow crease.',
      palpationCue: 'Slightly bend the elbow and gently grasp the front upper-arm muscle belly between thumb and fingers.',
      referredPainDescription: 'Sends sharp pain upward into the anterior shoulder groove (biceps tendon) and downward into the front elbow crease.',
      symptoms: [
        'Front shoulder pain when lifting or carrying bags',
        'Pulling in the front elbow crease when straightening the arm',
        'Early fatigue during pulling or lifting tasks',
      ],
      massageSteps: [
        'Rest your forearm relaxed on your thigh or an armrest.',
        'Grasp the middle-to-lower muscle belly between thumb and fingers.',
        'Hold tender knots for 40 seconds or glide slowly upward toward the shoulder.',
      ],
      stretch: {
        title: 'Wall Biceps Stretch',
        steps: [
          'Stand sideways next to a wall and place your palm flat behind you at shoulder height (thumb pointing up).',
          'Keep the arm straight and slowly rotate your chest away from the wall.',
          'Hold the stretch down the front of the upper arm for 35 seconds.',
        ],
        breathingTip: 'Breathe calmly and keep the shoulder blade tucked downward.',
      },
    },
    trp_triceps_brachii: {
      muscleName: 'Triceps Brachii',
      anatomyLocation: 'Entire back of the upper arm spanning from the shoulder/humerus down to the point of the elbow.',
      palpationCue: 'Rest the arm slightly bent and palpate the back of the upper arm midway and just above the elbow tip for taut bands.',
      referredPainDescription: 'Refers pain into the posterior shoulder, directly onto the tip of the elbow (olecranon), and down the dorsal forearm to the ring and little fingers.',
      symptoms: [
        'Tenderness right on the tip of the elbow when leaning on it',
        'Rear upper-arm aching during push-ups or pressing',
        'Pain radiating to the outer edge of the hand and little finger',
      ],
      massageSteps: [
        'Rest the back of your upper arm onto a massage ball on a tabletop or against a wall.',
        'Roll slowly from just above the elbow up to mid-upper arm.',
        'Hold tender spots for 45 seconds while slowly bending and straightening the elbow 2–3 times.',
      ],
      stretch: {
        title: 'Overhead Triceps Stretch',
        steps: [
          'Raise the affected arm overhead and bend the elbow so the hand reaches between your shoulder blades.',
          'Use the opposite hand on the elbow to guide it gently back and inward.',
          'Keep your torso tall and hold for 40 seconds.',
        ],
        breathingTip: 'Avoid arching the lower back — brace your core lightly and exhale smoothly.',
      },
    },
    trp_supinator: {
      muscleName: 'Supinator',
      anatomyLocation: 'Deep muscle wrapping the upper radius bone directly beneath the outer elbow.',
      palpationCue: 'Press three finger-widths below the outer elbow bone deeply through the superficial extensors toward the radius.',
      referredPainDescription: 'Most common deep source of stubborn tennis elbow; projects sharply onto the outer elbow and into the dorsal thumb web.',
      symptoms: [
        'Sharp outer elbow pain when lifting a cup or kettle',
        'Pain when turning doorknobs or opening jars',
        'Dull aching in the web between thumb and index finger',
      ],
      massageSteps: [
        'Rest your forearm palm-down on a table.',
        'Press the opposite thumb deeply right below the outer elbow toward the radius bone.',
        'Hold 45 seconds while slowly rotating the forearm palm-up and palm-down 3–4 times.',
      ],
      stretch: {
        title: 'Forearm Pronation Stretch',
        steps: [
          'Extend the arm forward and rotate the forearm inward as far as comfortable (palm facing out/down).',
          'Use the free hand at the wrist to gently assist the inward rotation.',
          'Hold the stretch below the outer elbow for 35 seconds.',
        ],
        breathingTip: 'Keep the shoulder dropped and breathe steadily.',
      },
    },
    trp_pronator_teres: {
      muscleName: 'Pronator Teres',
      anatomyLocation: 'Diagonal muscle on the inner-front forearm directly below the elbow crease.',
      palpationCue: 'Turn your palm upward and palpate two finger-widths below the inner elbow crease angled diagonally toward mid-forearm.',
      referredPainDescription: 'Refers deep aching along the inner forearm down into the thumb-side palm crease of the wrist — frequently mistaken for carpal tunnel syndrome.',
      symptoms: [
        'Inner forearm and palm-side wrist aching',
        'Discomfort after prolonged typing with inward-turned hands',
        'Occasional tingling toward thumb and index finger',
      ],
      massageSteps: [
        'Rest your forearm palm-up on a pillow or desk.',
        'Use the opposite thumb to locate the tender diagonal band just below the inner elbow crease.',
        'Hold steady moderate pressure for 40 seconds while keeping wrist and fingers relaxed.',
      ],
      stretch: {
        title: 'Forearm Supination Stretch',
        steps: [
          'Extend your arm forward and turn the palm maximally upward and outward.',
          'Use the other hand to gently draw the fingers backward and downward.',
          'Hold the stretch along the inner forearm and elbow for 35 seconds.',
        ],
        breathingTip: 'Exhale evenly and avoid hyperextending the elbow.',
      },
    },
    trp_adductor_pollicis: {
      muscleName: 'Adductor Pollicis (Thumb Web)',
      anatomyLocation: 'Deep muscle inside the fleshy web between the thumb and index finger on the palm side.',
      palpationCue: 'Use the thumb and index finger of your opposite hand to pinch the thick muscular web between thumb and index finger.',
      referredPainDescription: 'Causes persistent aching directly at the base joint of the thumb, across the thumb pad, and along the inner thumb.',
      symptoms: [
        'Thumb-base aching from smartphone use or writing',
        'Weakened pinch grip when opening lids or jars',
        'Tender, tight thumb web muscle',
      ],
      massageSteps: [
        'Rest your hand relaxed on your thigh.',
        'Pinch the muscular fold between thumb and index finger with your opposite thumb and forefinger.',
        'Hold tender knots gently for 35 seconds and knead in slow tiny circles.',
      ],
      stretch: {
        title: 'Gentle Thumb Web Opener',
        steps: [
          'Open your palm wide and spread the thumb away from the fingers.',
          'Use the opposite hand at the base of the thumb to gently extend it outward and back.',
          'Hold the wide palm opening for 30 seconds.',
        ],
        breathingTip: 'Keep the wrist and forearm completely relaxed during the stretch.',
      },
    },
    trp_obliquus_externus: {
      muscleName: 'External Abdominal Oblique',
      anatomyLocation: 'Lateral abdominal wall spanning between the lower ribs and the front pelvic crest.',
      palpationCue: 'Palpate gently with flat fingertips along the side abdomen below the lower rib arch down toward the front hip crest.',
      referredPainDescription: 'Refers diagonally into the groin, lower abdomen, along the lower rib margin, and occasionally into the lower back.',
      symptoms: [
        'Pulling flank or groin pain when rising or twisting',
        'Tenderness just below the lateral rib arch',
        'Lower-abdominal tightness after intense core exertion',
      ],
      massageSteps: [
        'Lie on your back with knees bent so the abdominal wall stays completely soft.',
        'Palpate gently with flat fingertips along the lower rib edge and side belly.',
        'Hold taut areas with soft, calm pressure for 40 seconds while exhaling into the abdomen.',
      ],
      stretch: {
        title: 'Supine Flank Rotation Stretch',
        steps: [
          'Lie on your back with knees bent and lower both knees slowly to the opposite side.',
          'Extend the arm of the stretched side diagonally overhead on the floor.',
          'Hold the gentle flank twist for 40 seconds.',
        ],
        breathingTip: 'Inhale into the open side waist and release tension on each exhale.',
      },
    },
    trp_gluteus_maximus: {
      muscleName: 'Gluteus Maximus',
      anatomyLocation: 'Large superficial buttock muscle spanning from the sacrum down to the lower gluteal fold.',
      palpationCue: 'Press deeply alongside the outer edge of the sacrum and just above the sitting bone into the thick muscle belly.',
      referredPainDescription: 'Produces deep, dull aching across the buttock, tailbone, lower gluteal crease, and when walking uphill or rising from low chairs.',
      symptoms: [
        'Buttock and sitting-bone aching during prolonged sitting',
        'Stiff, painful first steps when standing up from low seats',
        'Pulling in the lower buttock crease on stairs',
      ],
      massageSteps: [
        'Sit on the floor with a firm massage ball under the buttock, braced by your hands.',
        'Bend the affected leg loosely and roll slowly alongside the sacrum and upper-mid glute.',
        'Hold the most intense tender spot for 60 seconds while letting the glute relax.',
      ],
      stretch: {
        title: 'Knee-to-Opposite-Shoulder Stretch',
        steps: [
          'Lie on your back with one leg extended long on the floor.',
          'Grasp the opposite knee with both hands and draw it gently diagonally toward the opposite shoulder.',
          'Keep the pelvis grounded and hold for 45 seconds.',
        ],
        breathingTip: 'Draw the knee 1–2 cm closer on each slow exhale.',
      },
    },
    trp_gluteus_minimus: {
      muscleName: 'Gluteus Minimus',
      anatomyLocation: 'Deep lateral hip muscle on the side of the pelvis beneath gluteus medius, just above the outer hip bone.',
      palpationCue: 'Locate the prominent outer hip bone (greater trochanter) and press deeply 2–3 finger-widths obliquely up and slightly back.',
      referredPainDescription: 'Travell & Simons’ classic "pseudo-sciatica" pattern: radiates deeply through the buttock and all the way down the outer or back leg to the ankle.',
      symptoms: [
        'Sciatica-like pain radiating to thigh, calf, or outer ankle',
        'Pain when lying on the affected hip side at night',
        'Limping or sharp start-up pain after rising from a chair',
      ],
      massageSteps: [
        'Stand sideways against a wall (or lie on your side) with a massage ball positioned above the outer hip bone.',
        'Rotate your pelvis slightly forward and back until the deep leg-radiating knot appears.',
        'Hold steady pressure calmly for 60 seconds until the referral softens.',
      ],
      stretch: {
        title: 'Standing Lateral Hip Stretch',
        steps: [
          'Stand sideways next to a wall and cross the wall-side leg behind the standing leg.',
          'Glide your hips gently toward the wall while leaning your torso slightly away.',
          'Hold the deep outer-hip stretch for 45 seconds.',
        ],
        breathingTip: 'Exhale calmly and keep weight balanced evenly on both feet.',
      },
    },
    trp_tfl: {
      muscleName: 'Tensor Fasciae Latae (IT Band)',
      anatomyLocation: 'Short, powerful muscle at the front-outer hip (trouser-pocket area) that tensions the iliotibial band.',
      palpationCue: 'Palpate a hand-width below the front upper pelvic bone in the front-pocket zone — rotating the leg inward makes it bulge distinctly.',
      referredPainDescription: 'Sends aching straight into the outer hip joint (trochanter) and down the entire outer thigh toward the lateral knee.',
      symptoms: [
        'Outer hip pain during brisk walking or running',
        'Tightness along the IT band down to the outer knee',
        'Uncomfortable pressure when sleeping on your side',
      ],
      massageSteps: [
        'Lie angled on your side propped on a forearm and place a massage ball in the front-pocket area.',
        'Roll slowly between the front pelvic bone and outer hip bone (stay off the bony prominences).',
        'Hold the most tender knot calmly for 50 seconds.',
      ],
      stretch: {
        title: 'Kneeling Lunge with Side Bend',
        steps: [
          'Enter a half-kneeling lunge (affected leg behind, knee cushioned).',
          'Glide your pelvis slightly forward, raise the same-side arm overhead, and bend gently to the opposite side.',
          'Hold the front-outer hip stretch for 40 seconds.',
        ],
        breathingTip: 'Allow the hip to soften forward on every exhale.',
      },
    },
    trp_adductor_magnus: {
      muscleName: 'Adductor Longus & Magnus',
      anatomyLocation: 'Inner-thigh muscle group spanning from the pubic bone down the medial femur.',
      palpationCue: 'While seated, let your knee fall loosely outward and palpate the inner upper-to-middle thigh between thumb and fingers.',
      referredPainDescription: 'Produces deep groin pain, pulling along the inner thigh, and referral down to the inner border of the kneecap.',
      symptoms: [
        'Deep groin pain during cutting movements or wide strides',
        'Aching along the inner thigh into the medial knee',
        'Stiffness when opening the knees apart',
      ],
      massageSteps: [
        'Lie face down with the affected leg bent 90° out to the side over a foam roller under the inner thigh.',
        'Roll slowly from just above the inner knee up toward the upper inner thigh.',
        'Pause 45 seconds on tight bands (never press forcefully into the soft groin crease).',
      ],
      stretch: {
        title: 'Butterfly Adductor Stretch',
        steps: [
          'Sit tall with the soles of your feet together and heels drawn comfortably toward your pelvis.',
          'Allow your knees to drop gently toward the floor under their own weight.',
          'Keep your back upright and hold for 45 seconds.',
        ],
        breathingTip: 'Exhale slowly and let the inner thighs soften with each breath.',
      },
    },
    trp_vastus_medialis: {
      muscleName: 'Vastus Medialis',
      anatomyLocation: 'Teardrop-shaped inner portion of the quadriceps directly above the inner knee.',
      palpationCue: 'Straighten and tense your thigh: the distinct teardrop muscle belly pops up diagonally inward just above the kneecap.',
      referredPainDescription: 'Projects sharp pain deep to the inner and front knee and can trigger sudden, painless knee "buckling" while walking.',
      symptoms: [
        'Inner knee pain on stairs or when rising from a chair',
        'Feeling of knee instability or sudden buckling',
        'Dull evening ache around the kneecap',
      ],
      massageSteps: [
        'Sit with your leg relaxed and slightly bent.',
        'Use both thumbs or a massage ball 3–5 cm diagonally above the inner kneecap to find tender knots.',
        'Hold steady moderate pressure for 45 seconds and stroke gently upward toward the hip.',
      ],
      stretch: {
        title: 'Gentle Heel-to-Glute Quad Stretch',
        steps: [
          'Stand tall holding a support and grasp your ankle behind you.',
          'Draw the heel gently toward your buttock while keeping both knees aligned.',
          'Tuck the pelvis lightly and hold for 40 seconds.',
        ],
        breathingTip: 'Exhale smoothly and let the front thigh soften.',
      },
    },
    trp_vastus_lateralis: {
      muscleName: 'Vastus Lateralis',
      anatomyLocation: 'Large outer quadriceps belly spanning the entire outer thigh directly beneath the IT band.',
      palpationCue: 'Palpate along the outer thigh from mid-thigh down to a hand-width above the outer knee for dense, tender muscle cords.',
      referredPainDescription: 'Refers pain all along the outer thigh into the lateral kneecap and increases compressive tension on the outer knee ("runner’s knee").',
      symptoms: [
        'Outer knee pain while running or cycling (runner’s knee)',
        'Sore, stiff outer thigh when lying on your side',
        'Pulling along the outer kneecap when squatting',
      ],
      massageSteps: [
        'Lie on your side with a foam roller under the mid-outer thigh, regulating weight with your forearm and top leg.',
        'Roll very slowly down toward a hand-width above the outer knee (never directly over the knee joint).',
        'Pause 55 seconds on the tenderest knot and slowly bend/straighten the knee 2–3 times.',
      ],
      stretch: {
        title: 'Side-Lying Quadriceps Stretch',
        steps: [
          'Lie on your unaffected side with the lower leg slightly bent.',
          'Grasp the top ankle, draw the heel toward your buttock, and lower the knee gently downward.',
          'Hold the front-outer thigh stretch for 45 seconds.',
        ],
        breathingTip: 'Keep your pelvis neutral without arching the lower back.',
      },
    },
    trp_popliteus: {
      muscleName: 'Popliteus',
      anatomyLocation: 'Small deep muscle crossing diagonally behind the knee joint between outer femur and upper shinbone.',
      palpationCue: 'Sit with the knee bent 90° so the tendons slacken; gently palpate just below the rear knee crease slightly inward against the upper shinbone.',
      referredPainDescription: 'Causes deep pain right in the back of the knee joint, noticeably aggravated when walking downhill, descending stairs, or fully straightening the knee.',
      symptoms: [
        'Deep back-of-knee pain when descending stairs or hills',
        'Blocked feeling when trying to fully lock the knee straight',
        'Pulling behind the knee after squatting or jogging',
      ],
      massageSteps: [
        'Sit on a chair with the knee bent loosely at 90° and foot flat.',
        'Use fingertips very gently just below the knee crease against the upper rear shinbone (never press hard into the center knee vessels!).',
        'Hold gentle, steady pressure on the tender band for 35 seconds.',
      ],
      stretch: {
        title: 'Gentle Back-of-Knee Lengthening',
        steps: [
          'Sit near the front edge of a chair and extend the affected leg forward with the heel resting on the floor.',
          'Gently draw your toes toward your shin and hinge your straight torso slightly forward.',
          'Hold the mild back-of-knee stretch for 40 seconds.',
        ],
        breathingTip: 'Never snap the knee backward — breathe calmly and lengthen softly.',
      },
    },
    trp_peroneus_longus: {
      muscleName: 'Fibularis (Peroneus) Longus',
      anatomyLocation: 'Outer lower-leg muscle running from just below the bony fibular head down to the outer ankle.',
      palpationCue: 'Palpate 2–3 finger-widths below the prominent outer knee bone (fibular head) along the outer lower-leg ridge.',
      referredPainDescription: 'Characteristically radiates around and behind the outer ankle bone and along the lateral edge of the foot — very common after prior ankle sprains.',
      symptoms: [
        'Pain behind and beneath the outer ankle bone',
        'Feeling of ankle instability or tendency to roll the ankle',
        'Outer lower-leg pulling when walking on uneven terrain',
      ],
      massageSteps: [
        'Sit with the outer lower leg resting on a massage ball or work directly with your knuckles.',
        'Roll slowly 4–8 cm below the outer knee bone (avoid pressing directly onto the bony fibular head/nerve).',
        'Hold the tenderest knot for 45 seconds while gently circling the foot.',
      ],
      stretch: {
        title: 'Outer Ankle & Peroneal Stretch',
        steps: [
          'Sit and rest the affected ankle across your opposite thigh.',
          'Use your hand to gently turn the sole of the foot inward/upward while drawing it slightly toward the shin.',
          'Hold the stretch along the outer lower leg for 40 seconds.',
        ],
        breathingTip: 'Exhale smoothly and never force the ankle abruptly.',
      },
    },
    trp_abductor_hallucis: {
      muscleName: 'Abductor Hallucis & Plantar Arch',
      anatomyLocation: 'Muscular cushion running along the inner arch of the foot from the inner heel bone to the big toe.',
      palpationCue: 'Sit with your foot resting on the opposite knee and press your thumb along the fleshy inner arch just in front of the heel bone.',
      referredPainDescription: 'Projects classic sharp heel pain along the inner heel rim and arch — hallmark myofascial pattern behind plantar fasciitis and heel-spur pain.',
      symptoms: [
        'Sharp heel pain during the first steps out of bed in the morning',
        'Burning or fatigued foot arch after prolonged standing',
        'Tenderness along the inner border of the heel',
      ],
      massageSteps: [
        'Seated or standing, place a small massage ball under the inner foot arch.',
        'Roll slowly from just ahead of the heel forward to the ball of the big toe.',
        'Hold steady, tolerable pressure for 50 seconds on the tenderest point ahead of the heel while spreading the toes.',
      ],
      stretch: {
        title: 'Plantar Arch & Big-Toe Stretch',
        steps: [
          'Sit with the affected foot resting across your opposite thigh.',
          'Grasp all toes — especially the big toe — and gently draw them back toward the shin.',
          'Hold the clear stretch across the entire sole for 40 seconds.',
        ],
        breathingTip: 'Exhale calmly while lightly stroking the taut arch with your free thumb.',
      },
    },
    trp_frontalis: {
      muscleName: 'Frontalis (Forehead Muscle)',
      anatomyLocation: 'Thin facial sheet across the forehead from above the eyebrows up to the anterior hairline.',
      palpationCue: 'Press flat fingertips two finger-widths above the center of the eyebrow to locate small, tender nodules against the frontal bone.',
      referredPainDescription: 'Produces localized pressing headache directly over the eyebrow and sweeping upward across the forehead.',
      symptoms: [
        'Pressing forehead headache above one or both eyes',
        'Heavy brow fatigue during screen work',
        'Tightness when squinting or frowning',
      ],
      massageSteps: [
        'Place two or three relaxed fingertips just above the eyebrow.',
        'Apply gentle, steady pressure against the forehead bone and hold tender spots for 30 seconds.',
        'Finish with slow upward strokes from the brow toward the hairline.',
      ],
      stretch: {
        title: 'Gentle Forehead & Brow Release',
        steps: [
          'Rub both palms warm and rest them flat across your forehead.',
          'Smooth the forehead skin gently upward and outward a few millimeters without pulling the eyes.',
          'Close your eyes, unclench your jaw, and relax for 30 seconds.',
        ],
        breathingTip: 'Let the eyebrows grow heavy and smooth with each slow exhale.',
      },
    },
    trp_digastricus: {
      muscleName: 'Digastric (Posterior Belly)',
      anatomyLocation: 'Runs through the upper lateral neck triangle directly beneath the angle of the jaw.',
      palpationCue: 'Place a single fingertip very gently in the soft hollow just behind and below the bony jaw angle in front of the SCM.',
      referredPainDescription: 'Classically refers pain into the upper SCM, behind the ear, into the side throat (lump sensation), and — from the anterior belly — into the lower front teeth.',
      symptoms: [
        'Aching right beneath the jaw angle when swallowing or yawning',
        'Tightness or lump sensation in the front throat without infection',
        'Referred ache into the lower incisors and beneath the chin',
      ],
      massageSteps: [
        'Keep your head level and let your teeth separate slightly.',
        'Use your index or middle fingertip with feather-light pressure just beneath the jaw angle (avoid any pulse or windpipe).',
        'Hold gentle pressure on tender fibers for 30 seconds while swallowing calmly.',
      ],
      stretch: {
        title: 'Gentle Submental & Anterior Neck Stretch',
        steps: [
          'Sit upright and place both hands lightly over the upper breastbone.',
          'Keep lips softly closed, lift the chin slightly, and rotate minimally to the opposite side.',
          'Hold the soft stretch beneath the chin and front neck for 30 seconds.',
        ],
        breathingTip: 'Breathe calmly through your nose without compressing the back of the neck.',
      },
    },
    trp_teres_major: {
      muscleName: 'Teres Major',
      anatomyLocation: 'Thick muscular cord along the posterior armpit fold between the lower outer scapula and humerus.',
      palpationCue: 'Lift your arm slightly and pinch the firm, round muscle belly along the back wall of the armpit just above the lower outer shoulder blade corner.',
      referredPainDescription: 'Projects sharp pain onto the back of the shoulder cap (posterior deltoid), over the long head of the triceps, and occasionally down the back forearm.',
      symptoms: [
        'Sharp rear-shoulder pain when reaching overhead or steering',
        'Pulling along the posterior armpit fold when putting on a jacket',
        'Restricted overhead reach and arm elevation',
      ],
      massageSteps: [
        'Lean slightly sideways against a wall with a massage ball positioned against the lower outer shoulder blade border.',
        'Rest the arm relaxed forward and slightly elevated to expose the posterior axillary fold.',
        'Hold steady, tolerable pressure on the tender knot for 45 seconds.',
      ],
      stretch: {
        title: 'Overhead Axillary-Fold Stretch',
        steps: [
          'Kneel in front of a bench or chair back and rest both elbows on the edge.',
          'Bring your palms together and gently lower your chest toward the floor.',
          'Hold the long stretch along the back of the armpit for 40 seconds.',
        ],
        breathingTip: 'Breathe deeply into the side ribs and let the shoulders soften downward on each exhale.',
      },
    },
    trp_brachialis: {
      muscleName: 'Brachialis',
      anatomyLocation: 'Deep elbow flexor beneath the biceps on the lower third of the front upper arm just above the elbow crease.',
      palpationCue: 'Bend your elbow comfortably to 90°, nudge the biceps belly slightly aside, and press directly onto the humerus just above the elbow crease.',
      referredPainDescription: 'Classic Travell & Simons pattern: primary pain is felt deep at the base of the thumb (CMC joint) along with aching in the front elbow crease.',
      symptoms: [
        'Deep resting ache at the base of the thumb without thumb injury',
        'Pulling in the front elbow crease when carrying heavy bags',
        'Tightness when fully straightening the elbow',
      ],
      massageSteps: [
        'Rest your forearm loosely across your thigh so the biceps stays soft.',
        'Use the opposite thumb two to three finger-widths above the elbow crease to slide under the outer edge of the biceps.',
        'Hold steady pressure against the upper arm bone for 45 seconds.',
      ],
      stretch: {
        title: 'Gentle Anterior Elbow Flexor Stretch',
        steps: [
          'Extend the affected arm downward and slightly back with the palm facing forward.',
          'Rest your fingertips lightly on a table edge or wall and lean slightly forward.',
          'Hold the soft stretch across the elbow crease for 35 seconds.',
        ],
        breathingTip: 'Avoid hyperextending the elbow; keep breathing smooth and steady.',
      },
    },
    trp_gracilis: {
      muscleName: 'Gracilis',
      anatomyLocation: 'Long, slender superficial muscle along the innermost edge of the thigh from the pubic bone to just below the inner knee.',
      palpationCue: 'Sit with the knee falling gently outward and palpate the exact midline of the inner thigh edge for a taut, burning tender band.',
      referredPainDescription: 'Causes a hallmark hot, burning, or stinging ache running along the entire inner thigh down to the inner knee.',
      symptoms: [
        'Burning ache along the inner thigh even at rest',
        'Tenderness just below the inner side of the knee joint',
        'Discomfort when pressing or crossing the knees together',
      ],
      massageSteps: [
        'Lie face down with the affected leg bent out to the side and rest the inner thigh on a soft foam roller.',
        'Slowly locate the tender mid-thigh band (or gently compress it between thumb and fingers while seated).',
        'Hold calmly for 45 seconds until the burning tightness eases.',
      ],
      stretch: {
        title: 'Straight-Leg Inner Thigh Stretch',
        steps: [
          'Stand in a wide straddle with both feet pointing straight ahead.',
          'Shift your weight slowly toward the opposite leg while keeping the affected knee straight.',
          'Hold the smooth stretch from groin to inner knee for 45 seconds.',
        ],
        breathingTip: 'Keep the pelvis level and breathe deeply without bouncing.',
      },
    },
    trp_semitendinosus: {
      muscleName: 'Semitendinosus & Semimembranosus',
      anatomyLocation: 'Inner hamstring group along the medial half of the back thigh from the sitting bone to the inner back of the knee.',
      palpationCue: 'Midway between the buttock crease and back of the knee, palpate the inner half of the posterior thigh for firm longitudinal cords.',
      referredPainDescription: 'Projects intense pain into the lower buttock crease (ischial tuberosity) and down the inner back thigh into the inner popliteal fossa and upper calf.',
      symptoms: [
        'Aching under the sitting bone on firm chairs',
        'Pulling behind the inner knee when walking or bending forward',
        'Restricted leg extension after prolonged sitting',
      ],
      massageSteps: [
        'Sit on a firm chair and place a massage ball under the inner half of the back thigh.',
        'Roll slowly between the sitting bone and just above the back of the knee.',
        'Pause 50 seconds on the tenderest spot while slowly extending and bending the knee 3–4 times.',
      ],
      stretch: {
        title: 'Medial Hamstring Stretch with Foot Turn-Out',
        steps: [
          'Place the heel of the affected leg on a low stool and turn the toes slightly outward.',
          'Hinge gently forward from the hips while keeping your spine long and straight.',
          'Hold the stretch along the inner back thigh for 45 seconds.',
        ],
        breathingTip: 'Relax the shoulders on each exhale and let the hip hinge deepen gently.',
      },
    },
    trp_tibialis_posterior: {
      muscleName: 'Tibialis Posterior',
      anatomyLocation: 'Deepest posterior lower-leg muscle lying directly behind the shinbone beneath the soleus.',
      palpationCue: 'Sit with the lower leg relaxed and palpate deeply from the inner-back mid-calf right behind the inner edge of the shinbone.',
      referredPainDescription: 'Key driver of deep Achilles tendon pain and widespread aching across the entire sole of the foot and heel, especially on uneven ground.',
      symptoms: [
        'Sharp Achilles tendon pain during push-off while walking or running',
        'Deep plantar foot and inner ankle aching after extended walking',
        'Arch fatigue during hikes or distance running',
      ],
      massageSteps: [
        'Seated, rest the affected ankle across the opposite knee so the calf stays completely relaxed.',
        'Use both thumbs or a small ball to sink slowly behind the inner shinbone border into the deep calf.',
        'Hold the tender deep band for 50 seconds while gently circling the foot.',
      ],
      stretch: {
        title: 'Deep Calf & Arch Stretch',
        steps: [
          'Stand in a split stance facing a wall with the back heel firmly grounded.',
          'Slightly bend the back knee and shift weight gently toward the outer foot edge without collapsing the arch.',
          'Hold the deep stretch behind the inner shin and Achilles for 45 seconds.',
        ],
        breathingTip: 'Exhale smoothly while keeping the back heel heavy on the floor.',
      },
    },
    trp_extensor_digitorum_longus: {
      muscleName: 'Extensor Digitorum Longus',
      anatomyLocation: 'Upper front-outer lower leg, directly lateral to the tibialis anterior below the fibular head.',
      palpationCue: 'While seated, actively lift your toes upward: three to four finger-widths below the outer knee bone (between tibia and fibula) the muscle belly firms up.',
      referredPainDescription: 'Sends characteristic pain across the top of the foot (dorsum) into the middle three toes (2nd–4th toes) and the front of the ankle.',
      symptoms: [
        'Pulling pain across the top of the foot and middle toes',
        'Front ankle tightness during push-off or climbing stairs',
        'Toe cramping or foot-catching when fatigued',
      ],
      massageSteps: [
        'Sit on a chair with the foot flat on the floor.',
        'Use your knuckles or a massage ball three finger-widths below the outer knee (just in front of the fibula) to locate the firm muscle strip.',
        'Hold steady pressure for 45 seconds while slowly lifting and relaxing the toes.',
      ],
      stretch: {
        title: 'Dorsal Foot & Toe Extensor Stretch',
        steps: [
          'Sit with the affected foot resting across your opposite thigh.',
          'Use your hand to gently curl all toes and the forefoot downward toward the sole.',
          'Hold the long stretch across the top of the foot and front shin for 40 seconds.',
        ],
        breathingTip: 'Exhale slowly and let the top of the foot soften completely.',
      },
    },
  },
};
