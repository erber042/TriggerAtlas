import type { AnatomyLocalePack } from './types';

export const ANATOMY_CS: AnatomyLocalePack = {
  regions: {
    schlaefe_kopfschmerz: {
      title: 'Spánky a boční hlava',
      medicalRegion: 'Spánková oblast (tenzní bolest hlavy)',
      summary:
        'Bolesti spánků a boční části hlavy velmi často vyzařují ze spoušťových bodů ve spánkovém svalu, horní šíji a žvýkacích svalech.',
      typicalCauses: [
        'Dlouhá práce u obrazovky s předsunutým držením hlavy',
        'Nevědomé zatínání čelistí ve stresu',
        'Chladný průvan na krk a horní část ramen',
      ],
    },
    kiefer_gesicht: {
      title: 'Čelist, tvář a obličej',
      medicalRegion: 'Žvýkací a čelistní oblast (TMK)',
      summary:
        'Bolest čelisti, skřípání zuby i nevysvětlitelné bolesti ucha nebo stoliček často pramení z přetížených spoušťových bodů v žvýkacím a spánkovém svalu.',
      typicalCauses: [
        'Noční skřípání zuby (bruxismus) nebo zatínání čelistí přes den',
        'Časté žvýkání žvýkaček nebo jednostranné žvýkání',
        'Přetížení krční páteře s předsunutou hlavou',
      ],
    },
    hinterkopf_schaedelbasis: {
      title: 'Týl a spodina lebeční',
      medicalRegion: 'Týlní a podtýlní oblast',
      summary:
        'Zkrácené hluboké podtýlní svaly u spodiny lebeční vyvolávají hlubokou bolest v týle, která se táhne přes hlavu až za oko.',
      typicalCauses: [
        'Mírné zaklánění hlavy při pohledu na příliš vysoko umístěný monitor',
        'Zaklánění hlavy při pohledu přes multifokální brýle',
        'Dlouhodobé soustředěné sezení u stolu',
      ],
    },
    nacken_hws: {
      title: 'Šíje a krční páteř',
      medicalRegion: 'Zadní a boční oblast krku',
      summary:
        'Napětí šíjových svalů často omezuje otáčení hlavy a vysílá bolestivé impulzy po straně krku až za ucho.',
      typicalCauses: [
        'Zvednutá, stažená ramena při práci u počítače',
        'Nošení těžkých tašek na jednom rameni',
        'Nevhodná poloha při spánku nebo výška polštáře',
      ],
    },
    schulter_vorn: {
      title: 'Přední rameno a paže',
      medicalRegion: 'Přední deltová oblast a ramenní kloub',
      summary:
        'Hluboká bolest na přední straně ramene velmi často vyzařuje ze zadních svalů lopatky (infraspinatus, supraspinatus, subscapularis) nebo z prsních svalů.',
      typicalCauses: [
        'Sporty nad hlavou nebo těžké tlakové cviky',
        'Kulatá ramena stočená dopředu',
        'Spánek na postiženém rameni a paži',
      ],
    },
    schulterblatt_ruecken: {
      title: 'Lopatka a horní záda',
      medicalRegion: 'Lopatková a mezilopatková oblast',
      summary:
        'Pálivá místa mezi lopatkami nebo přímo na lopatce patří k nejčastějším myofasciálním bolestem vůbec.',
      typicalCauses: [
        'Dlouhé sezení bez opory střední části zad',
        'Únava svalů udržujících vzpřímené držení horních zad',
        'Chronický stres s mělkým horním hrudním dýcháním',
      ],
    },
    brust_rippen: {
      title: 'Hrudník a přední podpaží',
      medicalRegion: 'Prsní a boční žeberní oblast',
      summary:
        'Zkrácené prsní a žeberní svaly táhnou ramena dopředu a často vyvolávají tah v přední podpažní řase nebo na bočních žebrech.',
      typicalCauses: [
        'Shrbené držení těla nad notebookem nebo za volantem',
        'Intenzivní trénink hrudníku bez vyvážení zadní strany',
        'Dlouhodobá manuální práce s rukama před tělem',
      ],
    },
    ellenbogen_unterarm: {
      title: 'Loket a předloktí',
      medicalRegion: 'Loketní oblast a předloktí (epikondylopatie)',
      summary:
        'Klasický „tenisový loket“ nebo „myší ruka“ jen vzácně vychází z kosti — většinou jej spouští body v natahovačích, supinátoru a ohýbačích předloktí.',
      typicalCauses: [
        'Nepřetržitá práce s počítačovou myší a klávesnicí',
        'Opakované otáčení předloktí, úchop a zvedání',
        'Raketové sporty, lezení nebo práce s nářadím',
      ],
    },
    handgelenk_hand: {
      title: 'Zápěstí, palec a ruka',
      medicalRegion: 'Zápěstní a dlaňová/hřbetní oblast ruky',
      summary:
        'Bolest v zápěstí nebo u kořene palce má často původ výše ve svalových uzlech na předloktí nebo přímo v meziprstní řase palce.',
      typicalCauses: [
        'Zalomenné zápěstí při dlouhém psaní na klávesnici',
        'Opakované ovládání telefonu palcem',
        'Jemná manuální práce a dlouhodobý špetkový úchop',
      ],
    },
    lendenwirbel_kreuz: {
      title: 'Bedra a spodní záda',
      medicalRegion: 'Bederní oblast (lumbalgie)',
      summary:
        'Bolesti beder obvykle vznikají souhrou hlubokých uzlů v čtyřhranném svalu bederním, vzpřimovačích páteře, hýždích a zkrácených flexorech kyčlí.',
      typicalCauses: [
        'Hodiny sezení se zkrácenými flexory kyčlí',
        'Zvedání břemen s kulatými bedry',
        'Jednostranné stání nebo nošení zátěže',
      ],
    },
    bauch_leiste: {
      title: 'Břicho a třísla',
      medicalRegion: 'Břišní a tříselná oblast',
      summary:
        'Hluboký tah v břiše nebo tříslech úzce souvisí se spoušťovými body v bedrokyčlostehenním svalu (iliopsoas), břišních svalech a horních adduktorech.',
      typicalCauses: [
        'Zkrácené flexory kyčlí z dlouhého sezení',
        'Intenzivní běh, kopy nebo náročný trénink středu těla',
        'Přetížení při rotačních pohybech nebo sedech-lezích',
      ],
    },
    gesaess_ischias: {
      title: 'Hýždě a oblast ischiasu',
      medicalRegion: 'Hýžďová oblast (pseudoischias)',
      summary:
        'Stažený hruškovitý sval (piriformis) nebo malý sval hýžďový může dráždit okolní struktury a napodobovat bolest sedacího nervu vystřelující do nohy.',
      typicalCauses: [
        'Sezení s nohou přes nohu nebo s peněženkou v zadní kapse',
        'Dlouhé hodiny řízení auta',
        'Běh po tvrdém povrchu bez regenerace kyčlí',
      ],
    },
    huefte_itband: {
      title: 'Vnější kyčel a IT-band',
      medicalRegion: 'Trochanterická oblast a iliotibiální trakt',
      summary:
        'Citlivost vnější kyčle při ležení na boku nebo tah podél vnějšího stehna typicky pochází z malého svalu hýžďového, TFL a zevní hlavy kvadricepsu.',
      typicalCauses: [
        'Rychlé navýšení objemu běhu nebo turistiky',
        'Dlouhé sezení při oslabených abduktorech kyčle',
        'Spánek na boku na tvrdé matraci',
      ],
    },
    oberschenkel_vorn: {
      title: 'Přední stehno',
      medicalRegion: 'Přední stehenní oblast',
      summary:
        'Spoušťové body ve čtyřhlavém svalu stehenním a adduktorech překvapivě často promítají bolest přímo do přední části nebo okrajů čéšky.',
      typicalCauses: [
        'Běh z kopce nebo velký objem dřepů',
        'Jízda na kole s příliš nízko nastaveným sedlem',
        'Dlouhé klečení nebo hluboký dřep',
      ],
    },
    oberschenkel_hinten: {
      title: 'Zadní stehno (hamstringy)',
      medicalRegion: 'Zadní stehenní oblast',
      summary:
        'Přetížené svaly zadního stehna vyvolávají bolest u sedacího hrbolu a hluboko v podkolenní jamce.',
      typicalCauses: [
        'Tlak hrany židle na zadní stehno při dlouhém sezení',
        'Sprint bez dostatečného rozcvičení',
        'Omezená pohyblivost kyčlí a zkrácení zadního řetězce',
      ],
    },
    knie_schienbein: {
      title: 'Přední holeň',
      medicalRegion: 'Přední oblast bérce',
      summary:
        'Bolest přední holeně a tah podél holenní kosti klasicky pocházejí z přetížených zdvihačů chodidla a prstů podél vnější hrany holeně.',
      typicalCauses: [
        'Běh po asfaltu v tvrdé nebo sešlapané obuvi',
        'Dlouhé stání nebo prudký sestup z kopce',
        'Rychlé navýšení objemu tréninku s přetížením svalů holeně',
      ],
    },
    wade_achillessehne: {
      title: 'Lýtko, Achillova šlacha a pata',
      medicalRegion: 'Lýtková a patní oblast',
      summary:
        'Hluboké spoušťové body v dvojhlavém, šikmém a zadním holenním svalu patří mezi hlavní myofasciální příčiny bolestí Achillovy šlachy a paty.',
      typicalCauses: [
        'Běh nebo skoky bez následné regenerace lýtek',
        'Časté nošení obuvi se zvýšeným podpatkem',
        'Dlouhé stání na tvrdé podlaze',
      ],
    },
    knoechel_fusssohle: {
      title: 'Vnější kotník, pata a chodidlo',
      medicalRegion: 'Zevní kotníková a plantární oblast',
      summary:
        'Bolest kolem vnějšího kotníku, ranní bolest paty i únava klenby se výrazně zmírní uvolněním peroneus longus, hlubokých svalů lýtka a svalů plosky nohy.',
      typicalCauses: [
        'Dřívější podvrtnutí kotníku',
        'Stání nebo chůze v pevné a úzké obuvi',
        'Nárazový běh po tvrdém povrchu',
      ],
    },
    stirn_vorderkopf: {
      title: 'Čelo, obočí a temeno',
      medicalRegion: 'Čelní a temenní oblast',
      summary:
        'Tlakové bolesti čela, oblasti nad obočím a temene hlavy klasicky vyzařují ze spoušťových bodů v čelním svalu, zdvihači hlavy (SCM) a podtýlních svalech.',
      typicalCauses: [
        'Dlouhé soustředěné sledování obrazovky nebo telefonu',
        'Napětí šíje a podtýlních svalů z předsunutého držení hlavy',
        'Nevědomé mračení ve stresu nebo při ostrém světle',
      ],
    },
    hals_vorn_seite: {
      title: 'Přední a boční krk',
      medicalRegion: 'Přední a boční oblast krku',
      summary:
        'Napětí nebo pocit knedlíku na přední a boční straně krku podle Travella a Simonse často pochází ze zdvihače hlavy, kloněných svalů a dvojbříškového svalu.',
      typicalCauses: [
        'Mělké stresové hrudní dýchání přetěžující pomocné dýchací svaly',
        'Dlouhé čtení nebo práce se skloněnou hlavou',
        'Zatínání čelistí a stažené svaly dna ústního',
      ],
    },
    schulter_hinten_oberarm: {
      title: 'Zadní rameno a zadní paže',
      medicalRegion: 'Zadní deltová a pažní oblast',
      summary:
        'Píchavé nebo hluboké tahavé bolesti zadní strany ramene a zadní paže často vznikají v zadním deltovém svalu, oblých svalech a tricepsu.',
      typicalCauses: [
        'Házecí, tahové a sporty nad hlavou s vysokou zátěží',
        'Dlouhodobě předpažené ruce za volantem nebo u stolu',
        'Silové tlaky a tahy bez kompenzačního protažení',
      ],
    },
    mittlerer_ruecken_bws: {
      title: 'Střední záda a hrudní páteř',
      medicalRegion: 'Hrudní a podlopatková oblast (ThP)',
      summary:
        'Hluboká tupá bolest uprostřed zad a nad spodními zadními žebry často vyzařuje ze zadního dolního pilovitého svalu, dolního trapézu a vzpřimovačů páteře.',
      typicalCauses: [
        'Dlouhé sezení v kulatém shrbeném držení zad',
        'Jednostranné rotace a zvedání břemen',
        'Omezená pohyblivost hrudního koše a mělké dýchání',
      ],
    },
    oberschenkel_innen: {
      title: 'Vnitřní stehno (adduktory)',
      medicalRegion: 'Vnitřní stehenní oblast',
      summary:
        'Tahavé nebo pálivé potíže na vnitřní straně stehna směrem k tříslům a vnitřnímu koleni nejčastěji pocházejí ze skupiny adduktorů a štíhlého svalu (gracilis).',
      typicalCauses: [
        'Rychlé změny směru při sportu (fotbal, tenis, běh)',
        'Dlouhé sezení s pevně semknutými nebo překříženými koleny',
        'Přetížení kyčle při únavě hýžďových stabilizátorů',
      ],
    },
    knie_vorn: {
      title: 'Přední koleno a čéška',
      medicalRegion: 'Přední kolenní a patelární oblast',
      summary:
        'Bolest přímo kolem čéšky nebo na vnitřní straně kolene podle Travella a Simonse velmi často vyzařuje ze spoušťových bodů ve čtyřhlavém svalu stehenním a adduktorech.',
      typicalCauses: [
        'Chůze do schodů, sestup z kopce nebo hluboké dřepy se zátěží',
        'Dlouhé sezení s výrazně pokrčenými koleny',
        'Běh nebo cyklistika s vysokým tahem přes čéšku',
      ],
    },
    kniekehle_hinten: {
      title: 'Podkolenní jamka a zadní koleno',
      medicalRegion: 'Zadní kolenní oblast (fossa poplitea)',
      summary:
        'Hluboká bolest v podkolenní jamce při propnutí, sestupu ze schodů nebo chůzi z kopce obvykle souvisí se zákolenním svalem, vnitřními hamstringy a horním lýtkem.',
      typicalCauses: [
        'Běh z kopce a častá chůze dolů ze schodů',
        'Zkrácené hamstringy a lýtka z dlouhého sezení',
        'Dlouhé dřepění nebo náhlý rotační pohyb v koleni',
      ],
    },
    fussruecken_zehen: {
      title: 'Nárt a prsty nohy',
      medicalRegion: 'Hřbetní oblast nohy a prstů',
      summary:
        'Bolest na nártu, vpředu u kotníku nebo ve středních prstech často nevzniká v samotném chodidle, ale vyzařuje ze spoušťových bodů na přední straně bérce.',
      typicalCauses: [
        'Dlouhé řízení auta nebo časté zvedání špičky při běhu',
        'Těsně utažená nebo příliš tuhá obuv',
        'Únava zdvihačů chodidla po chůzi do kopce nebo běhu',
      ],
    },
  },
  points: {
    trp_trapezius_upper: {
      muscleName: 'Horní trapézový sval',
      anatomyLocation: 'Podél horní hrany ramene uprostřed mezi kořenem krku a špičkou ramene.',
      palpationCue: 'Protilehlou rukou uchopte volný horní svalový hřeben nad ramenem mezi palec a ukazováček jako ucho tašky.',
      referredPainDescription: 'Klasicky vyzařuje po straně krku až za ucho, do spánku a nad obočí.',
      symptoms: [
        'Tenzní bolest hlavy ve spánku',
        'Tahavá bolest šíje při otáčení hlavy',
        'Zvednutá, napjatá ramena',
      ],
      massageSteps: [
        'Nechte rameno na ošetřované straně zcela volně klesnout.',
        'Uchopte horní svalový hřeben mezi palec a ukazováček (klešťový úchop).',
        'Vyhledejte pevný, citlivý uzlík (často vyzařuje do spánku).',
        'Držte rovnoměrný, snesitelný tlak 45 sekund nebo provádějte pomalé 1 cm tahy.',
      ],
      stretch: {
        title: 'Boční protažení šíje',
        steps: [
          'Sedněte si vzpřímeně a zaklesněte ruku ošetřované strany pod sedák židle, aby rameno zůstalo dole.',
          'Jemně uklánějte hlavu na opačnou stranu, dokud neucítíte zřetelný tah.',
          'Volnou ruku můžete lehce položit na spánek — pouze vlastní vahou, nikdy netahejte silou.',
        ],
        breathingTip: 'S každým pomalým výdechem nechte rameno klesnout o kousek níž.',
      },
    },
    trp_scm: {
      muscleName: 'Zdvihač hlavy (Sternocleidomastoideus)',
      anatomyLocation: 'Šikmý pruhový sval po straně krku od místa za uchem dolů k hrudní kosti.',
      palpationCue: 'Otočte hlavu mírně na opačnou stranu, aby vystoupil silný šikmý pruh; jemně jej promněte mezi palcem a prsty bez tlaku do krku.',
      referredPainDescription: 'Vyzařuje bolest nad čelo, kolem oka, hluboko do ucha a může vyvolávat závratě nebo tlak připomínající dutiny.',
      symptoms: [
        'Bolest čela a tlak za okem',
        'Nevysvětlitelná bolest ucha nebo lehké motání hlavy',
        'Citlivost přední boční strany krku při otáčení',
      ],
      massageSteps: [
        'Mírně nakloňte hlavu k ošetřované straně, aby se sval uvolnil.',
        'Uchopte jemně pouze povrchové bříško svalu mezi palec a ukazováček (nikdy netlačte hluboko do krční tepny).',
        'Podržte lehký tlak 35 sekund na 2–3 citlivých místech shora dolů.',
      ],
      stretch: {
        title: 'Jemné protažení předo-boční strany krku',
        steps: [
          'Položte jednu ruku zlehka na klíční kost pro zafixování spodního úponu.',
          'Mírně zakloňte hlavu a otočte bradu vzhůru směrem k opačné straně.',
          'Vydržte v jemném tahu na přední boční straně krku 35 sekund.',
        ],
        breathingTip: 'Nechte čelist uvolněnou a dýchejte pomalu do spodních žeber.',
      },
    },
    trp_temporalis: {
      muscleName: 'Spánkový sval',
      anatomyLocation: 'Vějířovitý žvýkací sval rozprostřený po straně lebky nad uchem a mírně před ním.',
      palpationCue: 'Položte bříška prstů nad ucho a zlehka stiskněte zuby — pod prsty okamžitě ucítíte napnutí svalu.',
      referredPainDescription: 'Vyzařuje pulzující bolest přes spánek, nad obočí a přímo do horních zubů.',
      symptoms: [
        'Pulzující bolest hlavy ve spáncích',
        'Citlivost nebo bolest horních zubů',
        'Napětí kolem spánků po stresovém dni',
      ],
      massageSteps: [
        'Mírně pootevřete ústa, aby se čelist uvolnila.',
        'Bříšky ukazováčku a prostředníčku jemně kroužte nad uchem a před ním.',
        'Na citlivých místech držte lehký, klidný tlak 35 sekund.',
      ],
      stretch: {
        title: 'Uvolněné otevírání čelisti',
        steps: [
          'Opřete špičku jazyka lehce o horní patro za předními zuby.',
          'Pomalu a pohodlně otevírejte ústa, zatímco jazyk zůstává na patře.',
          'Vydržte v jemném protažení 30 sekund bez násilného rozevírání čelisti.',
        ],
        breathingTip: 'Pomalu vydechujte ústy a vědomě uvolňujte spánky.',
      },
    },
    trp_levator_scapulae: {
      muscleName: 'Zdvihač lopatky',
      anatomyLocation: 'Táhne se od horních krčních obratlů dolů k hornímu vnitřnímu rohu lopatky.',
      palpationCue: 'Sledujte vnitřní hranu lopatky vzhůru až k jejímu hornímu kostěnému rohu — citlivý pruh leží těsně nad ním.',
      referredPainDescription: 'Vyvolává ostrou bolest „ztuhlého krku“ v úhlu šíje, která silně omezuje otočení hlavy přes rameno.',
      symptoms: [
        'Klasický „ztuhlý krk“ při pohledu do strany',
        'Hluboký uzel u horního vnitřního rohu lopatky',
        'Bolestivost po nošení batohu nebo tašky přes rameno',
      ],
      massageSteps: [
        'Přitiskněte masážní míček mezi horní vnitřní roh lopatky a zeď.',
        'Mírně zasuňte bradu a opřete se, dokud neucítíte zřetelnou, úlevnou citlivost.',
        'Vydržte v klidu 50 sekund a pomalu zhluboka dýchejte.',
      ],
      stretch: {
        title: 'Protažení šíje pohledem do podpaží',
        steps: [
          'Sedněte si vzpřímeně a rukou postižené strany se přidržte hrany židle.',
          'Otočte hlavu o 45° na opačnou stranu a podívejte se dolů směrem k opačnému podpaží.',
          'Volnou rukou zlehka veďte zátylek dolů po dobu 40 sekund.',
        ],
        breathingTip: 'Držte přidržené rameno nízko při každém výdechu.',
      },
    },
    trp_splenius_capitis: {
      muscleName: 'Řemenový sval hlavy',
      anatomyLocation: 'Hluboký zadní krční sval probíhající šikmo ze spodní krční páteře vzhůru za ucho.',
      palpationCue: 'Nahmatejte jamku dva prsty vedle horní páteře těsně pod kostěným okrajem lebky.',
      referredPainDescription: 'Vyzařuje ostrou, přesně ohraničenou bolest přímo na temeno hlavy a za oko.',
      symptoms: [
        'Bolest soustředěná přímo na vrcholu temene hlavy',
        'Hluboká ztuhlost horní zadní části krku',
        'Únava očí a rozostření po dlouhém čtení',
      ],
      massageSteps: [
        'Opřete hlavu o polštář nebo opěrku hlavy.',
        'Zatlačte bříšky dvou prstů jemně do hluboké krční jamky pod lebečním okrajem.',
        'Držte klidný střední tlak 40 sekund a provádějte drobné 3mm přikývnutí.',
      ],
      stretch: {
        title: 'Šikmý předklon hlavy',
        steps: [
          'Sedněte si rovně a plynule skloňte bradu směrem k hrudníku.',
          'Otočte hlavu mírně (asi o 20°) od napjaté strany.',
          'Vydržte v hlubokém tahu zadní šíje 35 sekund.',
        ],
        breathingTip: 'S každým výdechem uvolněte jazyk i ramena.',
      },
    },
    trp_infraspinatus: {
      muscleName: 'Podhřebenový sval',
      anatomyLocation: 'Pokrývá širokou zadní plochu lopatky pod jejím hřebenem.',
      palpationCue: 'Nahmatejte plochou zadní stranu lopatky těsně pod jejím vodorovným kostěným hřebenem — citlivá místa často vystřelují přímo do přední části ramene.',
      referredPainDescription: 'Klasický skrytý viník bolesti předního ramene: vysílá hlubokou bolest skrz kloub dopředu do ramene a po vnější straně paže.',
      symptoms: [
        'Hluboká bolest na přední straně ramene při uzlu na zadní lopatce',
        'Bolest při sahání za záda nebo zapínání bezpečnostního pásu',
        'Obtížný spánek na postiženém rameni',
      ],
      massageSteps: [
        'Umístěte masážní míček přímo na střed lopatky proti zdi.',
        'Volně překřižte postiženou paži před hrudníkem, aby se sval odkryl.',
        'Pomalu kroužte, dokud se neobjeví vyzařování do předního ramene; vydržte 50 sekund.',
      ],
      stretch: {
        title: 'Protažení zadního ramene přes hrudník',
        steps: [
          'Přeneste postiženou paži vodorovně přes hrudník ve výšce ramene.',
          'Protilehlým předloktím ji nad loktem jemně přitáhněte blíže k tělu.',
          'Držte lopatku dole a vydržte 40 sekund.',
        ],
        breathingTip: 'Plynule vydechujte a nezvedejte rameno k uchu.',
      },
    },
    trp_rhomboideus: {
      muscleName: 'Velký rombický sval',
      anatomyLocation: 'Leží mezi hrudní páteří a vnitřním okrajem lopatky.',
      palpationCue: 'Vyhledejte napjatý pruh těsně podél vnitřního okraje lopatky uprostřed horních zad.',
      referredPainDescription: 'Vyvolává ostrou, pálivou povrchovou bolest podél vnitřní hrany lopatky a mezi lopatkami.',
      symptoms: [
        'Pálivá bolest mezi lopatkami v klidu',
        'Křupání nebo přeskakování při kroužení rameny',
        'Únava horních zad při práci u stolu',
      ],
      massageSteps: [
        'Umístěte masážní míček mezi páteř a vnitřní okraj lopatky u zdi (nikdy přímo na páteř).',
        'Obejměte protilehlé rameno, aby se lopatky od sebe oddálily.',
        'Pomalu rolujte nahoru a dolů a na nejcitlivějším uzlu vydržte 50 sekund.',
      ],
      stretch: {
        title: 'Rozevření lopatek v objetí',
        steps: [
          'Propleťte prsty před hrudníkem a otočte dlaně dopředu.',
          'Tlačte ruce od sebe a zároveň jemně vyhrbte horní záda.',
          'Lehce skloňte bradu a držte široké protažení horních zad 40 sekund.',
        ],
        breathingTip: 'Dýchejte zhluboka přímo do prostoru mezi lopatkami.',
      },
    },
    trp_deltoid_anterior: {
      muscleName: 'Přední deltový sval',
      anatomyLocation: 'Přední zaoblená část ramene sestupující od vnější klíční kosti na paži.',
      palpationCue: 'Mírně předpažte a nahmatejte přední oblouk ramene těsně vně od přední podpažní řasy.',
      referredPainDescription: 'Promítá lokální bolest přímo do přední a horní zevní části ramene a paže.',
      symptoms: [
        'Bolest předního ramene při předpažování',
        'Citlivost při klicích nebo tlacích na lavičce',
        'Ohraničená bolestivost na přední straně ramene',
      ],
      massageSteps: [
        'Nechte postiženou paži volně podél těla nebo opřenou o polštář.',
        'Zatlačte palcem nebo masážním míčkem jemně do přední horní části ramene.',
        'Držte rovnoměrný střední tlak 45 sekund a pomalu sjíždějte dolů.',
      ],
      stretch: {
        title: 'Otevření ramen sepnutím rukou za zády',
        steps: [
          'Postavte se vzpřímeně a sepněte ruce za bedry (nebo uchopte ručník).',
          'Stáhněte ramena dozadu a jemně zvedněte ruce mírně od boků.',
          'Vydržte v protažení předních ramen 35 sekund bez prohýbání v bedrech.',
        ],
        breathingTip: 'Nadechujte se do šířky klíčních kostí a s výdechem uvolněte žebra.',
      },
    },
    trp_pectoralis_major: {
      muscleName: 'Velký prsní sval',
      anatomyLocation: 'Široký sval hrudníku rozprostírající se od hrudní kosti a klíční kosti až na pažní kost.',
      palpationCue: 'Prohmatejte oblast dva prsty pod klíční kostí a masitou přední podpažní řasu mezi palcem a prsty.',
      referredPainDescription: 'Vyzařuje bolest přes přední hrudník, přední rameno a po vnitřní straně paže až do prsteníčku a malíčku.',
      symptoms: [
        'Těsnost na hrudníku a dopředu stočená ramena',
        'Bolest podél přední ramenní řasy',
        'Tah na vnitřní straně paže při dlouhém sezení u počítače',
      ],
      massageSteps: [
        'Přiložte masážní míček pod klíční kost u zdi či zárubně nebo uchopte přední podpažní řasu prsty.',
        'Postupujte pomalu od středu hrudníku ven směrem k rameni.',
        'Podržte citlivá místa 45 sekund, zatímco rameno uvolníte dozadu.',
      ],
      stretch: {
        title: 'Protažení hrudníku v zárubni dveří',
        steps: [
          'Opřete předloktí svisle o zárubeň dveří ve výšce ramene.',
          'Vykročte jemně vpřed stejnostrannou nohou, dokud neucítíte široký tah přes hrudník.',
          'Vydržte plynule 40 sekund bez násilného přetlačování ramenního kloubu.',
        ],
        breathingTip: 'Dýchejte pomalu a zeširoka do horní části hrudníku.',
      },
    },
    trp_pectoralis_minor: {
      muscleName: 'Malý prsní sval',
      anatomyLocation: 'Hluboký trojúhelníkový prsní sval pod velkým prsním svalem mezi 3.–5. žebrem a hákovitým výběžkem lopatky.',
      palpationCue: 'Najděte malý kostěný hrbolek těsně pod vnější třetinou klíční kosti a zatlačte jemně dovnitř a mírně dolů pod vnější okraj hrudníku.',
      referredPainDescription: 'Vyzařuje hlubokou bolest předního ramene a může utlačovat nervy a cévy pod sebou, což vyvolává mravenčení do paže a prstů.',
      symptoms: [
        'Hluboká bolest v přední části ramene',
        'Mravenčení nebo necitlivost ruky při zvednutí paže',
        'Trvale dopředu nakloněná lopatka',
      ],
      massageSteps: [
        'Položte paži uvolněně na stůl nebo polštář, aby vnější hrudník změkl.',
        'Použijte masážní míček u zárubně nebo jemná bříška prstů těsně pod zevní klíční kostí.',
        'Držte klidný, jemný až střední tlak 45 sekund (při ostrém mravenčení ihned povolte).',
      ],
      stretch: {
        title: 'Vysoké protažení hrudníku v zárubni',
        steps: [
          'Opřete předloktí o zárubeň mírně nad výškou ramene (cca 120°).',
          'Nakloňte se plynule vpřed, dokud neucítíte hluboký tah pod vnější klíční kostí.',
          'Vydržte 40 sekund s hlavou v neutrální poloze.',
        ],
        breathingTip: 'Zhluboka vydechněte a nechte lopatku sklouznout dolů po zádech.',
      },
    },
    trp_extensor_carpi: {
      muscleName: 'Dlouhý zevní natahovač zápěstí',
      anatomyLocation: 'Horní zevní hrana předloktí těsně pod zevní loketní rýhou.',
      palpationCue: 'Mírně zvedněte hřbet ruky nahoru — 2–3 prsty pod vnějším loktem okamžitě vystoupí pevný svalový hřeben.',
      referredPainDescription: 'Hlavní spouštěč bolesti zevního lokte („tenisový loket“) vystřelující přímo do hřbetu zápěstí a ruky.',
      symptoms: [
        'Ostrá bolest na vnější straně lokte při úchopu nebo nalévání',
        'Bolest přes hřbet zápěstí po práci na počítači',
        'Oslabená síla stisku',
      ],
      massageSteps: [
        'Položte předloktí dlaní dolů na stůl nebo na stehno.',
        'Zatlačte opačným palcem nebo klouby prstů pevně do citlivého svalového bříška pod vnějším loktem.',
        'Vydržte 45 sekund nebo provádějte pomalé tahy směrem k lokti s uvolněným zápěstím.',
      ],
      stretch: {
        title: 'Protažení natahovačů předloktí',
        steps: [
          'Natáhněte paži rovně před sebe dlaní dolů.',
          'Druhou rukou jemně ohněte zápěstí směrem dolů, dokud neucítíte tah na horní straně předloktí.',
          'Vydržte plynule 35 sekund.',
        ],
        breathingTip: 'Nechte rameno uvolněné a nezamykejte loket křečovitě.',
      },
    },
    trp_brachioradialis: {
      muscleName: 'Sval vřetenní',
      anatomyLocation: 'Silný sval na palcové straně tvořící vnější obrys horního předloktí přes loketní ohbí.',
      palpationCue: 'Nasměrujte palec vzhůru jako kladivo a lehce zvedněte předloktí — silný svalový hřeben na vnějším lokti hned vystoupí.',
      referredPainDescription: 'Vyzařuje bolest přímo do zevního lokte a po palcové straně předloktí až do řasy mezi palcem a ukazováčkem.',
      symptoms: [
        'Bolest zevního lokte a palcové strany zápěstí',
        'Citlivost po nošení tašek nebo práci s nářadím',
        'Únava vnějšího předloktí při psaní',
      ],
      massageSteps: [
        'Opřete paži s palcem směřujícím vzhůru.',
        'Uchopte silný vnější svalový hřeben těsně pod loketní rýhou mezi palec a prsty.',
        'Držte citlivá místa 45 sekund a přitom jemně ohýbejte a natahujte zápěstí.',
      ],
      stretch: {
        title: 'Protažení předloktí ve vnitřní rotaci',
        steps: [
          'Natáhněte paži vpřed a otočte předloktí dovnitř tak, aby palec směřoval dolů.',
          'Volnou rukou jemně ohněte zápěstí a prsty směrem k tělu.',
          'Držte tah po zevní straně předloktí 35 sekund.',
        ],
        breathingTip: 'Klidně vydechujte a držte šíji uvolněnou.',
      },
    },
    trp_flexor_carpi: {
      muscleName: 'Zevní ohýbač zápěstí',
      anatomyLocation: 'Vnitřní dlaňová strana horního předloktí těsně pod vnitřním loktem.',
      palpationCue: 'Otočte dlaň vzhůru a prohmatejte místo tři prsty pod vnitřní loketní rýhou lehce směrem k palci.',
      referredPainDescription: 'Promítá soustředěnou bolest přesně do rýhy na dlaňové straně zápěstí.',
      symptoms: [
        'Bolest na dlaňové straně zápěstí při ohýbání nebo opírání',
        'Napětí vnitřního lokte (obraz „golfového lokte“)',
        'Ztuhlost po držení rakety, řídítek nebo činek',
      ],
      massageSteps: [
        'Položte předloktí dlaní vzhůru na polštář nebo stůl.',
        'Zatlačte opačným palcem do horní třetiny vnitřního předloktí.',
        'Držte rovnoměrný tlak 40 sekund a nechte prsty přirozeně povolené.',
      ],
      stretch: {
        title: 'Protažení ohýbačů předloktí',
        steps: [
          'Natáhněte paži vpřed dlaní ven a prsty směrem dolů.',
          'Druhou rukou jemně přitáhněte prsty zpět k sobě.',
          'Vydržte v tahu po vnitřní straně předloktí 35 sekund.',
        ],
        breathingTip: 'Dýchejte rovnoměrně a držte rameno nízko.',
      },
    },
    trp_quadratus_lumborum: {
      muscleName: 'Čtyřhranný sval bederní',
      anatomyLocation: 'Hluboký boční bederní sval spojující 12. žebro a horní okraj pánevní kosti.',
      palpationCue: 'Najděte měkkou prohlubeň v pase mezi posledním žebrem a horním okrajem kyčelní kosti mírně vzadu vedle páteře.',
      referredPainDescription: 'Klasický zdroj hluboké bodavé bolesti beder vyzařující do SI skloubení, vnější kyčle (velký trochanter) a spodní hýždě.',
      symptoms: [
        'Ostrá bolest zad při otáčení v posteli nebo vstávání',
        'Bolest zhoršující se při kašli, kýchnutí nebo dlouhém stání',
        'Hluboká bolest vyzařující do boku kyčle a hýždě',
      ],
      massageSteps: [
        'Postavte se šikmo zády ke zdi a vložte masážní míček do měkkého prostoru v boku mezi posledním žebrem a pánví (mimo páteř a žebra).',
        'Mírně pokrčte kolena pro plynulou regulaci tlaku.',
        'Vydržte na nejcitlivějším hlubokém bodě 55 sekund za pomalého výdechu.',
      ],
      stretch: {
        title: 'Úklon trupu ve stoje',
        steps: [
          'Postavte se vzpřímeně a zvedněte paži napjaté strany nad hlavu.',
          'Pomalu uklánějte trup na opačnou stranu a bok jemně vysuňte ven.',
          'Držte otevřené protažení boku 40 sekund.',
        ],
        breathingTip: 'Dýchejte zhluboka do protahovaného boku, aby hluboká vlákna povolila.',
      },
    },
    trp_erector_spinae: {
      muscleName: 'Bederní vzpřimovač páteře',
      anatomyLocation: 'Silné svislé svalové sloupce probíhající souběžně po obou stranách bederní páteře.',
      palpationCue: 'Nahmatejte pevné provazcovité svalové pruhy dva prsty vlevo a vpravo od dolních trnových výběžků páteře.',
      referredPainDescription: 'Vytváří široký tupý pás bolesti beder sestupující dolů do hýždí a horní křížové kosti.',
      symptoms: [
        'Ztuhlá, unavená bedra po dlouhém sezení nebo stání',
        'Tupý bolestivý pás napříč spodní částí zad',
        'Obtížný ranní předklon',
      ],
      massageSteps: [
        'Umístěte dvojmíček (arašíd) vodorovně pod bedra tak, aby páteř bezpečně spočívala ve středové drážce.',
        'Opřete se lehce o zeď nebo si lehněte na podložku s pokrčenými koleny.',
        'Pomalu rolujte podél bederních svalů a na tuhých uzlech zastavte na 50 sekund.',
      ],
      stretch: {
        title: 'Pozice dítěte pro uvolnění beder',
        steps: [
          'Klekněte si na podložku, sedněte si hýžděmi na paty a předkloňte trup dopředu.',
          'Natáhněte paže pohodlně vpřed a opřete čelo o podložku.',
          'Vydržte v jemné dekompresi beder 45 sekund.',
        ],
        breathingTip: 'Posílejte každý nádech doširoka do spodní části zad.',
      },
    },
    trp_iliopsoas: {
      muscleName: 'Bedrokyčlostehenní sval (flexor kyčle)',
      anatomyLocation: 'Hluboký flexor kyčle táhnoucí se od bederní páteře skrz pánev na vnitřní horní část stehna.',
      palpationCue: 'Lehněte si na záda s pokrčenými koleny; zanořte jemně bříška prstů v polovině mezi pupkem a předním kyčelním trnem lehce šikmo dovnitř k páteři.',
      referredPainDescription: 'Jedinečný svislý pás bolesti podél bederní páteře doprovázený tahem v předním třísle a horním stehně.',
      symptoms: [
        'Svislá bolest beder zhoršující se při vzpřímeném stání',
        'Potíže se zcela narovnat po delším sezení',
        'Hluboká ztuhlost v přední kyčli nebo třísle',
      ],
      massageSteps: [
        'Lehněte si na záda s oběma koleny pokrčenými, aby břišní stěna zůstala zcela měkká.',
        'Položte plochá bříška prstů do poloviny mezi pupek a přední kyčelní kost; s výdechem se pomalu zanořte (při silném pulzu přestaňte).',
        'Držte jemný, klidný tlak 40 sekund se zcela uvolněným břichem.',
      ],
      stretch: {
        title: 'Protažení flexoru kyčle v polokleku',
        steps: [
          'Klekněte si na jedno koleno (na měkkou podložku) a druhou nohu opřete chodidlem vpředu.',
          'Jemně podsaďte pánev (lehce zatněte zadní hýždi) a posuňte boky mírně vpřed.',
          'Držte otevření přední kyčle 45 sekund bez prohýbání beder.',
        ],
        breathingTip: 'Plynule vydechujte a udržujte jemně zapojenou hýždi.',
      },
    },
    trp_rectus_abdominis: {
      muscleName: 'Přímý sval břišní',
      anatomyLocation: 'Svislý přední břišní sval jdoucí od dolní hrudní kosti a žeber ke stydké kosti.',
      palpationCue: 'S pokrčenými koleny jemně prohmatejte vnější okraje břišní stěny v okolí pupku a těsně nad stydkou kostí.',
      referredPainDescription: 'Může vyzařovat vodorovnou bolest skrz tělo do středních nebo dolních zad i tah v podbřišku a tříslech.',
      symptoms: [
        'Vodorovná bolest zad přes pas nebo střední záda',
        'Napětí v podbřišku po náročném cvičení břicha',
        'Nepříjemný tah při plném narovnání trupu',
      ],
      massageSteps: [
        'Lehněte si na záda s pokrčenými koleny, aby břicho zůstalo měkké.',
        'Plochými bříšky prstů jemně vyhledejte citlivá místa těsně vedle střední linie břicha.',
        'Držte jemný, klidný tlak 40 sekund a dýchejte volně do břicha.',
      ],
      stretch: {
        title: 'Jemné protažení břicha v pozici sfingy',
        steps: [
          'Lehněte si na břicho a lehce se opřete o předloktí s lokty pod rameny.',
          'Jemně zvedněte hrudník, zatímco pánev zůstává uvolněná na podložce.',
          'Držte mírné protažení břišní stěny 35 sekund.',
        ],
        breathingTip: 'Dýchejte pomalu dolů do podbřišku.',
      },
    },
    trp_piriformis: {
      muscleName: 'Hruškovitý sval',
      anatomyLocation: 'Hluboký rotační sval táhnoucí se od křížové kosti napříč hlubokou hýždí k vnějšímu kyčelnímu hrbolu.',
      palpationCue: 'Najděte střed spojnice mezi křížovou kostí a výraznou vnější kyčelní kostí (velký trochanter) — zatlačte hluboko přímo doprostřed hýždě.',
      referredPainDescription: 'Vysílá hlubokou bolest skrz hýždi, SI skloubení a po zadní straně stehna — klasický piriformis syndrom / pseudoischias.',
      symptoms: [
        'Hluboká bolest hýždě zhoršující se při sezení na tvrdém nebo řízení',
        'Vystřelující bolest po zadní straně stehna',
        'Bolest při křížení nohou nebo zevní rotaci kyčle',
      ],
      massageSteps: [
        'Sedněte si na pevný masážní míček umístěný pod střed postižené hýždě a opřete ruce za sebou.',
        'Přeložte kotník postižené nohy přes opačné koleno, aby se hluboký sval odkryl.',
        'Pomalu najděte nejcitlivější bod a držte rovnoměrný tlak 60 sekund.',
      ],
      stretch: {
        title: 'Protažení piriformisu vleže (číslo 4)',
        steps: [
          'Lehněte si na záda s pokrčenými koleny a položte postižený kotník přes opačné koleno.',
          'Provlékněte ruce za zadní stranu spodního stehna a jemně jej přitáhněte k hrudníku.',
          'Nechte křížovou kost těžce na podložce a vydržte 45 sekund.',
        ],
        breathingTip: 'S každým pomalým výdechem uvolněte hlubokou hýždi.',
      },
    },
    trp_gluteus_medius: {
      muscleName: 'Střední sval hýžďový',
      anatomyLocation: 'Horní vnější část hýždě přímo pod obloukem hřebene pánevní kosti.',
      palpationCue: 'Sledujte horní kostěný okraj pánve na zadoboku kyčle a zatlačte dva prsty přímo pod něj.',
      referredPainDescription: 'Významný skrytý zdroj „houseru“ — promítá široký pás bolesti přes dolní záda, křížovou kost a horní hýždi.',
      symptoms: [
        'Bolest přes dolní záda přesně v linii opasku',
        'Nepříjemný tah při stání na jedné noze nebo chůzi do kopce',
        'Citlivost při ležení na postiženém boku',
      ],
      massageSteps: [
        'Postavte se šikmo ke zdi s masážním míčkem těsně pod horním okrajem pánve.',
        'Rolujte pomalu podél oblouku pánve od křížové kosti k vnější kyčli.',
        'Zastavte na 55 sekund na nejcitlivějším uzlu a zhluboka vydechujte.',
      ],
      stretch: {
        title: 'Rotační protažení hýždě vsedě',
        steps: [
          'Sedněte si na podložku s jednou nohou nataženou a překřižte postižené chodidlo přes opačné stehno.',
          'Obejměte zvednuté koleno a jemně jej přitáhněte k opačnému rameni s rovnými zády.',
          'Držte protažení horní vnější hýždě 45 sekund.',
        ],
        breathingTip: 'S nádechem se vytáhněte z páteře a s výdechem jemně prohlubte tah.',
      },
    },
    trp_rectus_femoris: {
      muscleName: 'Přímý sval stehenní',
      anatomyLocation: 'Středový povrchový sval předního stehna jdoucí od přední pánve až k čéšce.',
      palpationCue: 'Najděte horní třetinu předního stehna asi na šířku dlaně pod předním kyčelním trnem a zatlačte přímo do pevného svalu.',
      referredPainDescription: 'Promítá překvapivě ostrou bolest přímo do přední čéšky a hluboko do kolenního kloubu, zejména v noci nebo při chůzi ze schodů.',
      symptoms: [
        'Bolest předního kolene při sestupu ze schodů',
        'Hluboká bolest kolem čéšky po sezení nebo jízdě na kole',
        'Napětí v přední kyčli při chůzi',
      ],
      massageSteps: [
        'Lehněte si na břicho s masážním válcem pod horní až střední částí předního stehna.',
        'Opřete se o předloktí a pomalu rolujte od místa pod kyčelní kostí směrem ke středu stehna.',
        'Zastavte na 50 sekund na citlivých bodech a dvakrát pomalu pokrčte a natáhněte koleno.',
      ],
      stretch: {
        title: 'Protažení předního stehna ve stoje',
        steps: [
          'Postavte se rovně s oporou o zeď nebo židli a uchopte kotník za zády.',
          'Přitáhněte patu jemně k hýždi a držte obě kolena blízko u sebe.',
          'Mírně podsaďte pánev a vydržte 40 sekund.',
        ],
        breathingTip: 'Neprohýbejte se v bedrech — dýchejte klidně do žeber.',
      },
    },
    trp_biceps_femoris: {
      muscleName: 'Dvojhlavý sval stehenní (hamstring)',
      anatomyLocation: 'Zevní sval zadního stehna probíhající od sedacího hrbolu k zevní zadní straně kolene.',
      palpationCue: 'Vsedě zatlačte prsty vzhůru do vnější poloviny zadního stehna uprostřed mezi sedacím hrbolem a podkolenní jamkou.',
      referredPainDescription: 'Vyzařuje ostrou bolest přímo do zevní zadní strany kolene, nahoru po zadním stehně až do podhýžďové rýhy.',
      symptoms: [
        'Bolest zadního stehna po sezení na tvrdých židlích',
        'Tah za vnějším kolenem při natahování nohy',
        'Ztuhlost při běhu nebo předklonu',
      ],
      massageSteps: [
        'Sedněte si na pevnou židli nebo lavičku s masážním míčkem pod středem zevního zadního stehna.',
        'Rolujte pomalu vpřed a vzad, dokud nenajdete pevný citlivý pruh.',
        'Držte rovnoměrný tlak 50 sekund a přitom pomalu natahujte a krčte koleno.',
      ],
      stretch: {
        title: 'Protažení zadního stehna se zvýšenou patou',
        steps: [
          'Položte patu na nízkou stoličku nebo schod s kolenem lehce odemčeným.',
          'Předkloňte se z kyčlí s rovnými zády, dokud neucítíte jasný tah.',
          'Vydržte pohodlně 45 sekund.',
        ],
        breathingTip: 'S každým nádechem prodlužte páteř a s výdechem uvolněte stehno.',
      },
    },
    trp_tibialis_anterior: {
      muscleName: 'Přední sval holenní',
      anatomyLocation: 'Probíhá těsně podél vnější hrany holenní kosti od oblasti pod vnějším kolenem k přednímu kotníku.',
      palpationCue: 'Přitáhněte špičku nohy vzhůru — pevný svalový hřeben těsně vně od ostré holenní kosti okamžitě vystoupí.',
      referredPainDescription: 'Vysílá bolest přímo dolů po přední holeni do přední strany kotníku až na hřbet palce nohy.',
      symptoms: [
        'Bolest přední holeně („holeně běžců“) při chůzi nebo běhu',
        'Bolest v přední rýze kotníku a u palce nohy',
        'Únava předního bérce při dlouhé chůzi do kopce',
      ],
      massageSteps: [
        'Sedněte si pohodlně a přeložte kotník přes opačné stehno, nebo klekněte zlehka na masážní válec mírně pootočený ven.',
        'Zatlačte palcem nebo míčkem těsně vně od holenní kosti (nikdy přímo na kost).',
        'Podržte citlivé body v horní třetině 45 sekund a přitom pomalu ohýbejte a natahujte chodidlo.',
      ],
      stretch: {
        title: 'Protažení přední holeně a nártu',
        steps: [
          'Sedněte si na židli a opřete horní stranu prstů nohy jemně o podlahu za patou.',
          'Zatlačte přední stranu kotníku jemně vpřed, dokud se nerozlije příjemný tah po holeni.',
          'Vydržte 35 sekund.',
        ],
        breathingTip: 'Držte kotník v ose a klidně dýchejte, aby prsty nechytaly křeč.',
      },
    },
    trp_gastrocnemius: {
      muscleName: 'Dvojhlavý sval lýtkový (horní lýtko)',
      anatomyLocation: 'Výrazný dvouhlavý povrchový sval tvořící tvar zadní části horního lýtka.',
      palpationCue: 'Prohmatejte vnitřní i vnější masité bříško horního lýtka na šířku dlaně pod podkolenní rýhou.',
      referredPainDescription: 'Vyvolává noční křeče v lýtku a vyzařuje hlubokou bolest po zadní straně lýtka až do klenby chodidla.',
      symptoms: [
        'Noční křeče nebo náhlé stažení v lýtku',
        'Bolest v lýtku a pod klenbou chodidla při chůzi',
        'Citlivost za kolenem při chůzi do schodů',
      ],
      massageSteps: [
        'Sedněte si na zem a položte horní lýtko na masážní válec nebo míček.',
        'Pro větší tlak můžete položit druhou nohu navrch a nohou jemně otáčet dovnitř a ven.',
        'Na citlivých uzlech zastavte na 55 sekund a pomalu kružte kotníkem.',
      ],
      stretch: {
        title: 'Protažení lýtka u zdi s nataženým kolenem',
        steps: [
          'Postavte se čelem ke zdi v nákroku, zadní noha je zcela natažená a pata pevně na zemi.',
          'Přeneste boky jemně ke zdi, dokud neucítíte výrazný tah v horním lýtku.',
          'Vydržte 45 sekund.',
        ],
        breathingTip: 'Špička zadní nohy míří rovně dopředu; vydechujte plynule.',
      },
    },
    trp_soleus: {
      muscleName: 'Šikmý sval lýtkový (hluboké lýtko)',
      anatomyLocation: 'Hluboký široký lýtkový sval pod dvojhlavým svalem lýtkovým sestupující podél Achillovy šlachy.',
      palpationCue: 'Uchopte nebo zatlačte hluboko do spodní třetiny lýtka těsně nad Achillovou šlachou a po jejích stranách.',
      referredPainDescription: 'Hlavní myofasciální příčina bolestí paty a Achillovy šlachy — napodobuje plantární fasciitidu nebo zánět Achillovky i bez zánětu.',
      symptoms: [
        'Bolest Achillovy šlachy bez známek zánětu',
        'Bolest paty při stání nebo běhu',
        'Pocit ztuhlých kotníků při dřepech',
      ],
      massageSteps: [
        'Položte spodní třetinu lýtka na masážní míček.',
        'Mírně se posuňte dovnitř i ven, abyste ošetřili obě strany podél Achillovy šlachy.',
        'Vydržte 50 sekund a přitom pomalu přitahujte a propínejte špičku.',
      ],
      stretch: {
        title: 'Protažení hlubokého lýtka s pokrčeným kolenem',
        steps: [
          'Postavte se blízko ke zdi v kratším nákroku.',
          'Jemně pokrčte obě kolena, zatímco zadní pata zůstává pevně přitisknutá k zemi.',
          'Držte hluboký tah těsně nad Achillovou šlachou 45 sekund.',
        ],
        breathingTip: 'Veďte koleno klidně přes střed chodidla.',
      },
    },
    trp_masseter: {
      muscleName: 'Žvýkací sval (Masseter)',
      anatomyLocation: 'Silný sval zavírající čelist mezi lícní kostí a zevním úhlem dolní čelisti.',
      palpationCue: 'Na vteřinu lehce stiskněte zuby: silné svalové bříško okamžitě vystoupí těsně před ušním lalůčkem pod lícní kostí.',
      referredPainDescription: 'Vyzařuje intenzivní bolest do horních a dolních stoliček, čelistního kloubu (TMK), hluboko do ucha (pocit zalehnutí či šelestu) a nad obočí.',
      symptoms: [
        'Bolest čelisti a lupání při žvýkání (TMK)',
        'Ranní ztuhlost obličeje ze skřípání zuby',
        'Tupá bolest ucha nebo stoliček bez zubní příčiny',
      ],
      massageSteps: [
        'Nechte ústa mírně pootevřená (asi na šířku prstu), aby se zuby nedotýkaly.',
        'Položte bříška ukazováčku a prostředníčku naplocho na sval pod lícní kostí.',
        'Pomalu sjíždějte k úhlu čelisti a na citlivých uzlech držte jemný tlak 40 sekund.',
        'Během výdrže pomalu posouvejte dolní čelist 2–3 mm vlevo a vpravo k uvolnění napětí.',
      ],
      stretch: {
        title: 'Jemné kontrolované otevírání čelisti',
        steps: [
          'Opřete špičku jazyka jemně o horní patro za předními zuby.',
          'Pomalu otevírejte ústa tak široce, jak je příjemné, zatímco jazyk zůstává na patře.',
          'Vydržte bez bolesti 30 sekund s uvolněnými obličejovými svaly.',
        ],
        breathingTip: 'Jemně se nadechujte nosem a s každým výdechem povolujte čelist.',
      },
    },
    trp_suboccipitales: {
      muscleName: 'Podtýlní svaly',
      anatomyLocation: 'Skupina drobných hlubokých svalů přímo pod dolním okrajem lebky mezi týlem a horními krčními obratli.',
      palpationCue: 'Sjeďte bříšky prstů po zadní straně hlavy dolů, dokud nezapadnou do měkké jamky přímo pod kostěným okrajem lebky.',
      referredPainDescription: 'Vytváří klasickou bolest hlavy ve tvaru „beraního rohu“, která se táhne ze spodiny lebky po straně hlavy hluboko za oko a do čela.',
      symptoms: [
        'Hluboká bolest hlavy od spodiny lebky až za oči',
        'Motání hlavy a únava zraku při práci u obrazovky',
        'Ztuhlost při jemném přikyvování nebo otáčení hlavy',
      ],
      massageSteps: [
        'Lehněte si na záda a podložte kostěnou spodinu lebky dvojmíčkem (arašídem).',
        'Nechte hlavu volně spočinout vlastní vahou bez silného tlačení dolů.',
        'Provádějte drobné, pomalé mikropohyby ano/ne (5 mm) a na citlivých místech vydržte 50 sekund.',
      ],
      stretch: {
        title: 'Zasunutí brady a protažení týlu',
        steps: [
          'Sedněte si vzpřímeně a dívejte se rovně před sebe.',
          'Zasuňte bradu vodorovně dozadu (jemná dvojitá brada) a zároveň vytáhněte týl vzhůru.',
          'Držte jemné protažení těsně pod okrajem lebky 35 sekund.',
        ],
        breathingTip: 'S každým výdechem spouštějte ramena dolů a udržujte krk dlouhý.',
      },
    },
    trp_scaleni: {
      muscleName: 'Kloněné svaly (Scaleni)',
      anatomyLocation: 'Boční krční svaly za zdvihačem hlavy vedoucí z krční páteře dolů na 1. a 2. žebro.',
      palpationCue: 'Položte prsty jemně za zdvihač hlavy těsně nad klíční kost a krátce ostře se nadechněte — šikmé pruhy se zřetelně napnou.',
      referredPainDescription: 'Vyzařuje bolest přes horní hrudník, podél vnitřní hrany lopatky a po celé paži až do palce a ukazováčku.',
      symptoms: [
        'Bolest nebo mravenčení po paži až do palce a ukazováčku',
        'Bolest podél vnitřního okraje lopatky a horního hrudníku',
        'Zhoršení při mělkém stresovém dýchání',
      ],
      massageSteps: [
        'Nakloňte hlavu mírně k ošetřované straně, aby se zdvihač hlavy uvolnil.',
        'Jemně prohmatejte dvěma prsty prostor za tímto svalem směrem ke klíční kosti (nikdy netlačte na pulz).',
        'Držte napjaté pruhy velmi lehkým, klidným tlakem 35 sekund.',
      ],
      stretch: {
        title: 'Jemné protažení kloněných svalů',
        steps: [
          'Položte protilehlou ruku naplocho těsně pod klíční kost a jemně stáhněte kůži dolů.',
          'Ukloňte hlavu na opačnou stranu a mírně otočte bradu vzhůru.',
          'Držte jemný tah na předoboční straně krku 35 sekund.',
        ],
        breathingTip: 'Dýchejte pomalu do břicha, aby horní žebra zůstala uvolněná.',
      },
    },
    trp_supraspinatus: {
      muscleName: 'Nadhřebenový sval',
      anatomyLocation: 'Leží v kostěné jamce nad hřebenem lopatky pod horním trapézovým svalem.',
      palpationCue: 'Nahmatejte vodorovný kostěný hřeben v horní části lopatky a zatlačte do hluboké svalové jamky přímo nad ním.',
      referredPainDescription: 'Vysílá hlubokou tupou bolest do středního deltového svalu (zevní rameno) a po vnější straně paže k lokti.',
      symptoms: [
        'Bolestivý oblouk při upažování do strany',
        'Hluboká bolest ramene při ležení na postiženém boku',
        'Lupání nebo slabost při sahání nad hlavu',
      ],
      massageSteps: [
        'Přitiskněte masážní míček nad hřeben lopatky u zdi nebo zárubně.',
        'Mírně předkloňte trup, aby tlak směřoval dolů do svalové jamky.',
        'Rolujte pomalu od vnitřní hrany lopatky k rameni a vydržte 45 sekund.',
      ],
      stretch: {
        title: 'Addukce ramene za zády',
        steps: [
          'Zaveďte postiženou paži jemně za bedra.',
          'Druhou rukou uchopte zápěstí a lehce jej přetáhněte na opačnou stranu, rameno držte dole.',
          'Mírně ukloňte hlavu pryč pro prohloubení tahu na 40 sekund.',
        ],
        breathingTip: 'Plynule vydechujte a vědomě stahujte rameno od ucha.',
      },
    },
    trp_subscapularis: {
      muscleName: 'Podlopatkový sval',
      anatomyLocation: 'Pokrývá hlubokou přední plochu lopatky mezi lopatkou a hrudním košem; přístupný přes zadní podpaží.',
      palpationCue: 'Opřete paži vpředu, zasuňte prsty protilehlé ruky do podpaží a zatlačte dozadu proti přední ploše lopatky.',
      referredPainDescription: 'Klíčový spouštěč „zmrzlého ramene“: vytváří hluboký pás bolesti přes zadní rameno, po paži a jako náramek kolem zápěstí.',
      symptoms: [
        'Výrazně omezená zevní rotace a zvednutí paže („zmrzlé rameno“)',
        'Hluboká bolest zadního ramene i v klidu',
        'Pásovitá bolest obepínající zápěstí',
      ],
      massageSteps: [
        'Lehněte si na záda nebo opřete postiženou paži pohodlně o polštář.',
        'Zasuňte protilehlý palec jemně pod vnější okraj lopatky uvnitř podpaží.',
        'Jakmile najdete hluboký citlivý pruh, držte jemný, klidný tlak 45 sekund — nikdy netlačte prudce.',
      ],
      stretch: {
        title: 'Protažení zevní rotace v zárubni',
        steps: [
          'Ohněte loket do 90° a opřete předloktí o zárubeň ve výšce ramene.',
          'Pomalu pootočte trup vpřed a mírně od opřené paže.',
          'Držte jemné hluboké otevření předního ramene 40 sekund.',
        ],
        breathingTip: 'S každým pomalým výdechem uvolněte přední část ramene.',
      },
    },
    trp_teres_minor: {
      muscleName: 'Malý oblý sval',
      anatomyLocation: 'Štíhlý sval rotátorové manžety na zevním okraji lopatky těsně pod podhřebenovým svalem.',
      palpationCue: 'Prohmatejte dva prsty pod zadní podpažní rýhou podél zevní kostěné hrany lopatky, kde ucítíte pevný uzlík velikosti hrášku.',
      referredPainDescription: 'Vyvolává ostrou, silně lokalizovanou bolest přímo v zadní části ramenního kloubu, občas s mravenčením v prsteníčku a malíčku.',
      symptoms: [
        'Bodová ostrá bolest v zadní části ramenního kloubu',
        'Nepříjemný tah při sahání do zadní kapsy',
        'Zbytková bolest zadního ramene po uvolnění infraspinatu',
      ],
      massageSteps: [
        'Postavte se šikmo ke zdi a umístěte masážní míček přímo na zevní okraj lopatky.',
        'Volně překřižte paži přes hrudník pro odkrytí hrany lopatky.',
        'Rolujte pomalu v krátkých tazích a na nejcitlivějším uzlu vydržte 45 sekund.',
      ],
      stretch: {
        title: 'Jemné protažení „Sleeper Stretch“',
        steps: [
          'Lehněte si na postižený bok, nadloktí v 90° vpřed a loket ohnutý v 90°.',
          'Druhou rukou jemně stlačujte předloktí směrem k podlaze.',
          'Zastavte při mírném tahu v zadním rameni a vydržte 40 sekund.',
        ],
        breathingTip: 'Držte lopatku lehce staženou dolů a dýchejte klidně.',
      },
    },
    trp_trapezius_lower: {
      muscleName: 'Dolní trapézový sval',
      anatomyLocation: 'Spodní trojúhelníková část trapézu od dolní lopatky ke střední hrudní páteři.',
      palpationCue: 'Prohmatejte šikmo dolů od spodního vnitřního rohu lopatky směrem ke střední páteři a vyhledejte hluboký pálivý bod.',
      referredPainDescription: 'Vyzařuje překvapivě vysoko do horní šíje, spodiny lebky, na vrchol ramene a pálivě mezi lopatky.',
      symptoms: [
        'Pálivá bolest horní šíje přetrvávající i po místní masáži krku',
        'Hluboký citlivý uzel vedle střední hrudní páteře',
        'Únava středu zad při dlouhém vzpřímeném sezení',
      ],
      massageSteps: [
        'Umístěte masážní míček vedle střední hrudní páteře u zdi (mimo trnové výběžky).',
        'Obejměte obě ramena, aby se lopatky od sebe oddálily.',
        'Držte rovnoměrný střední tlak 50 sekund za pomalého hlubokého dýchání.',
      ],
      stretch: {
        title: 'Rozevření lopatek v horních zádech',
        steps: [
          'Sepněte ruce před hrudníkem a natáhněte paže rovně vpřed.',
          'Jemně vyhrbte horní záda a lehce přitáhněte bradu k hrudníku.',
          'Držte široké protažení středu zad 40 sekund.',
        ],
        breathingTip: 'Zhluboka se nadechujte do zadní části hrudního koše.',
      },
    },
    trp_latissimus_dorsi: {
      muscleName: 'Široký sval zádový',
      anatomyLocation: 'Rozsáhlý zádový sval po boční zadní straně trupu od zadní podpažní řasy dolů k pánvi.',
      palpationCue: 'Mírně zvedněte paži a uchopte silný svalový pruh tvořící zadní stěnu podpaží podél vnějších žeber.',
      referredPainDescription: 'Způsobuje úpornou bolest přímo u dolního úhlu lopatky, často vyzařující po zadní straně paže do prsteníčku a malíčku.',
      symptoms: [
        'Trvalá tupá bolest těsně pod špičkou lopatky',
        'Tah při vzpažení obou paží nad hlavu',
        'Bolest vyzařující po vnitřní/zadní straně paže k malíčku',
      ],
      massageSteps: [
        'Lehněte si na bok s masážním válcem těsně pod podpažím pod zevní částí zad.',
        'Natáhněte spodní paži nad hlavu a lehce se pootočte dozadu na široké bříško svalu.',
        'Pomalu rolujte vedle lopatky a na citlivých místech vydržte 50 sekund.',
      ],
      stretch: {
        title: 'Boční protažení širokého svalu v zárubni',
        steps: [
          'Uchopte zárubeň dveří postiženou rukou ve výšce hlavy.',
          'Vysuňte boky do strany od zárubně a trup mírně předkloňte.',
          'Vydržte v dlouhém tahu od podpaží k pasu 40 sekund.',
        ],
        breathingTip: 'Dýchejte do protahovaného boku a s každým výdechem více povolte.',
      },
    },
    trp_serratus_anterior: {
      muscleName: 'Přední pilovitý sval',
      anatomyLocation: 'Vějířovitý sval obepínající boční hrudní koš přes 5.–7. žebro přímo pod podpažím.',
      palpationCue: 'Položte dlaň na boční žebra na šířku dlaně pod podpažím a jemně prohmatejte prostor mezi žebry.',
      referredPainDescription: 'Vyvolává klasickou bolest v boku („píchání v boku“), bolest u dolního okraje lopatky a tah při hlubokém nádechu.',
      symptoms: [
        'Ostré píchání v boku při běhu nebo hlubokém nádechu',
        'Citlivost bočních žeber při ležení na boku',
        'Tahavá bolest u dolního úhlu lopatky',
      ],
      massageSteps: [
        'Opřete postiženou paži pohodlně nad hlavu, aby se boční žebra otevřela.',
        'Plochými bříšky prstů protilehlé ruky jemně prohmatejte 5.–7. žebro.',
        'Jemně přejíždějte po směru žeber a citlivá místa podržte 40 sekund.',
      ],
      stretch: {
        title: 'Otevřené protažení bočních žeber',
        steps: [
          'Postavte se vzpřímeně, vzpažte postiženou paži nad hlavu a jemně se ukloňte na druhou stranu.',
          'Lehce pootočte hrudník vzhůru ke stropu.',
          'Držte otevřené protažení hrudního koše 35 sekund.',
        ],
        breathingTip: 'Dýchejte pomalu do bočních žeber pro uvolnění mezižeberního napětí.',
      },
    },
    trp_serratus_post_inf: {
      muscleName: 'Dolní zadní pilovitý sval',
      anatomyLocation: 'Plochý hluboký sval na hrudně-bederním přechodu přímo přes poslední čtyři žebra.',
      palpationCue: 'Prohmatejte oblast těsně pod dolní lopatkou vedle páteře přímo nad hmatnými dolními zadními žebry.',
      referredPainDescription: 'Způsobuje hlubokou, úpornou bolest na přechodu středních a dolních zad nad dolními žebry, která se běžným protažením těžko uvolňuje.',
      symptoms: [
        'Hluboká, úporná bolest na přechodu hrudní a bederní páteře',
        'Nepříjemný tah při otáčení trupu nebo hlubokém nádechu',
        'Zbytková bolest zad po ošetření bederních svalů',
      ],
      massageSteps: [
        'Umístěte masážní míček vedle dolní hrudní páteře přes spodní žebra u zdi.',
        'Použijte kontrolovaný střední tlak v drobných kruzích (nikdy netlačte prudce na žebra).',
        'Na nejostřejším citlivém bodě vydržte 45 sekund a dýchejte do dolních zad.',
      ],
      stretch: {
        title: 'Rotace hrudní páteře vsedě',
        steps: [
          'Sedněte si vzpřímeně na židli s chodidly pevně na zemi.',
          'Pomalu otočte horní část trupu na opačnou stranu a opřete ruku o opěradlo.',
          'Vydržte v plynulé rotaci 40 sekund a vystřídejte strany.',
        ],
        breathingTip: 'S nádechem se vytáhněte vzhůru a s výdechem otočte o pár milimetrů dál.',
      },
    },
    trp_deltoid_posterior: {
      muscleName: 'Zadní deltový sval',
      anatomyLocation: 'Zadní část ramenního oblouku od hřebene lopatky k zevní straně paže.',
      palpationCue: 'Sáhněte opačnou rukou přes rameno a nahmatejte masitý zadní oblouk ramene těsně nad zadní podpažní řasou.',
      referredPainDescription: 'Promítá lokální bolest přímo do zadní a vnější části ramene až do poloviny paže.',
      symptoms: [
        'Bolest zadního ramene při veslování nebo přítazích',
        'Citlivost při opírání se dozadu nebo ležení na rameni',
        'Ztuhlost při připažení přes hrudník',
      ],
      massageSteps: [
        'Postavte se šikmo zadní stranou ramene ke zdi s masážním míčkem na zadním deltovém svalu.',
        'Nechte paži zcela uvolněnou podél těla.',
        'Jemně rolujte a citlivé uzly podržte středním tlakem 45 sekund.',
      ],
      stretch: {
        title: 'Vodorovné protažení ramene přes hrudník',
        steps: [
          'Přeneste postiženou paži rovně přes hrudník ve výšce ramene.',
          'Opačným předloktím nad loktem ji jemně přitáhněte blíže k tělu.',
          'Držte rameno nízko a vydržte 35 sekund.',
        ],
        breathingTip: 'Plynule vydechujte se zcela uvolněným krkem.',
      },
    },
    trp_biceps_brachii: {
      muscleName: 'Dvojhlavý sval pažní (Biceps)',
      anatomyLocation: 'Přední strana paže od ramenního kloubu dolů k přední loketní rýze.',
      palpationCue: 'Lehce pokrčte loket a jemně uchopte bříško svalu na přední straně paže mezi palec a prsty.',
      referredPainDescription: 'Vysílá ostrou bolest vzhůru do předního ramenního žlábku (šlacha bicepsu) a dolů do přední loketní jamky.',
      symptoms: [
        'Bolest předního ramene při zvedání nebo nošení tašek',
        'Tah v přední loketní jamce při natahování paže',
        'Rychlá únava při tažných a zvedacích pohybech',
      ],
      massageSteps: [
        'Opřete předloktí uvolněně na stehno nebo opěrku křesla.',
        'Uchopte střední až dolní část svalu mezi palec a prsty.',
        'Podržte citlivé uzly 40 sekund nebo pomalu přejíždějte vzhůru k rameni.',
      ],
      stretch: {
        title: 'Protažení bicepsu u zdi',
        steps: [
          'Postavte se bokem ke zdi a opřete dlaň za sebou ve výšce ramene (palec směřuje nahoru).',
          'Držte paži nataženou a pomalu otáčejte hrudník od zdi.',
          'Vydržte v protažení přední strany paže 35 sekund.',
        ],
        breathingTip: 'Klidně dýchejte a držte lopatku staženou dolů.',
      },
    },
    trp_triceps_brachii: {
      muscleName: 'Trojhlavý sval pažní (Triceps)',
      anatomyLocation: 'Celá zadní strana paže od ramene a pažní kosti až na špičku lokte.',
      palpationCue: 'Nechte paži mírně pokrčenou a prohmatejte zadní stranu paže uprostřed i těsně nad špičkou lokte.',
      referredPainDescription: 'Vyzařuje bolest do zadního ramene, přímo na špičku lokte (olekranon) a po hřbetní straně předloktí do prsteníčku a malíčku.',
      symptoms: [
        'Citlivost přímo na špičce lokte při opírání',
        'Bolest zadní strany paže při klicích nebo tlacích',
        'Bolest vyzařující do malíkové hrany ruky a malíčku',
      ],
      massageSteps: [
        'Opřete zadní stranu paže o masážní míček na desce stolu nebo proti zdi.',
        'Pomalu rolujte od místa těsně nad loktem až do poloviny paže.',
        'Na citlivých místech vydržte 45 sekund a 2–3× pomalu pokrčte a natáhněte loket.',
      ],
      stretch: {
        title: 'Protažení tricepsu nad hlavou',
        steps: [
          'Zvedněte postiženou paži nad hlavu a ohněte loket tak, aby dlaň směřovala mezi lopatky.',
          'Druhou rukou na lokti jej jemně veďte dozadu a mírně dovnitř.',
          'Držte trup vzpřímený a vydržte 40 sekund.',
        ],
        breathingTip: 'Neprohýbejte bedra — lehce zpevněte střed těla a plynule vydechujte.',
      },
    },
    trp_supinator: {
      muscleName: 'Supinátor předloktí',
      anatomyLocation: 'Hluboký sval obepínající horní část vřetenní kosti přímo pod vnějším loktem.',
      palpationCue: 'Zatlačte tři prsty pod zevní kost lokte hluboko skrz povrchové natahovače směrem k vřetenní kosti.',
      referredPainDescription: 'Nejčastější hluboký zdroj úporného tenisového lokte; ostře vystřeluje na vnější loket a do hřbetní řasy palce.',
      symptoms: [
        'Ostrá bolest vnějšího lokte při zvedání hrnku nebo konvice',
        'Bolest při otáčení kliky nebo otevírání sklenic',
        'Tupá bolest v řase mezi palcem a ukazováčkem',
      ],
      massageSteps: [
        'Položte předloktí dlaní dolů na stůl.',
        'Zatlačte opačným palcem hluboko těsně pod vnějším loktem směrem k vřetenní kosti.',
        'Držte 45 sekund a přitom 3–4× pomalu otáčejte předloktím dlaní nahoru a dolů.',
      ],
      stretch: {
        title: 'Protažení předloktí v pronaci',
        steps: [
          'Natáhněte paži vpřed a otočte předloktí dovnitř, co je příjemné (dlaň ven/dolů).',
          'Volnou rukou za zápěstí jemně podpořte vnitřní rotaci.',
          'Vydržte v tahu pod vnějším loktem 35 sekund.',
        ],
        breathingTip: 'Držte rameno dole a dýchejte klidně.',
      },
    },
    trp_pronator_teres: {
      muscleName: 'Oblý pronátor',
      anatomyLocation: 'Šikmý sval na přední vnitřní straně předloktí přímo pod loketní rýhou.',
      palpationCue: 'Otočte dlaň vzhůru a prohmatejte místo dva prsty pod vnitřní loketní rýhou šikmo ke středu předloktí.',
      referredPainDescription: 'Vyzařuje hlubokou bolest po vnitřním předloktí až do palcové strany dlaňové rýhy zápěstí — často zaměňováno za syndrom karpálního tunelu.',
      symptoms: [
        'Bolest vnitřního předloktí a dlaňové strany zápěstí',
        'Potíže po dlouhém psaní s rukama vytočenýma dovnitř',
        'Občasné mravenčení směrem k palci a ukazováčku',
      ],
      massageSteps: [
        'Opřete předloktí dlaní vzhůru na polštář nebo stůl.',
        'Opačným palcem najděte citlivý šikmý pruh těsně pod vnitřní loketní rýhou.',
        'Držte rovnoměrný střední tlak 40 sekund s uvolněným zápěstím a prsty.',
      ],
      stretch: {
        title: 'Protažení předloktí v supinaci',
        steps: [
          'Natáhněte paži vpřed a otočte dlaň maximálně vzhůru a ven.',
          'Druhou rukou jemně stáhněte prsty dozadu a dolů.',
          'Vydržte v tahu po vnitřním předloktí a lokti 35 sekund.',
        ],
        breathingTip: 'Klidně vydechujte a nepropínejte loket do hyperextenze.',
      },
    },
    trp_adductor_pollicis: {
      muscleName: 'Přitahovač palce (palcová řasa)',
      anatomyLocation: 'Hluboký sval v masité řase mezi palcem a ukazováčkem na dlaňové straně.',
      palpationCue: 'Palcem a ukazováčkem druhé ruky uchopte silnou svalovou řasu mezi palcem a ukazováčkem.',
      referredPainDescription: 'Vyvolává úpornou bolest přímo v kořenovém kloubu palce, přes bříško palce a podél jeho vnitřní strany.',
      symptoms: [
        'Bolest kořene palce z používání mobilu nebo psaní',
        'Oslabený špetkový úchop při otevírání víček',
        'Citlivý, napjatý sval mezi palcem a ukazováčkem',
      ],
      massageSteps: [
        'Položte ruku uvolněně na stehno.',
        'Uchopte svalovou řasu mezi palcem a ukazováčkem pomocí opačného palce a ukazováčku.',
        'Citlivé uzly jemně podržte 35 sekund a pomalu promněte drobnými kroužky.',
      ],
      stretch: {
        title: 'Jemné otevření palcové řasy',
        steps: [
          'Rozevřete dlaň doširoka a oddalte palec od ostatních prstů.',
          'Opačnou rukou u kořene palce jej jemně odtáhněte ven a dozadu.',
          'Držte široké otevření dlaně 30 sekund.',
        ],
        breathingTip: 'Zápěstí i předloktí nechte během protažení zcela uvolněné.',
      },
    },
    trp_obliquus_externus: {
      muscleName: 'Zevní šikmý sval břišní',
      anatomyLocation: 'Boční břišní stěna mezi spodními žebry a předním hřebenem pánevní kosti.',
      palpationCue: 'Prohmatejte jemně plochými prsty boční břicho pod dolním žeberním obloukem směrem k přední kyčelní kosti.',
      referredPainDescription: 'Vyzařuje šikmo do třísel, podbřišku, podél dolního okraje žeber a občas i do beder.',
      symptoms: [
        'Tahavá bolest boku nebo třísla při vstávání či otáčení',
        'Citlivost těsně pod bočním žeberním obloukem',
        'Napětí v podbřišku po náročném cvičení středu těla',
      ],
      massageSteps: [
        'Lehněte si na záda s pokrčenými koleny, aby břišní stěna zůstala měkká.',
        'Jemně prohmatejte plochými bříšky prstů okraj spodních žeber a boční břicho.',
        'Napjatá místa podržte jemným, klidným tlakem 40 sekund při výdechu do břicha.',
      ],
      stretch: {
        title: 'Rotační protažení boku vleže',
        steps: [
          'Lehněte si na záda s pokrčenými koleny a obě kolena pomalu položte na opačnou stranu.',
          'Paži protahované strany natáhněte šikmo nad hlavu po podlaze.',
          'Držte jemný rotační tah boku 40 sekund.',
        ],
        breathingTip: 'Nadechujte se do otevřeného boku a s každým výdechem povolte napětí.',
      },
    },
    trp_gluteus_maximus: {
      muscleName: 'Velký sval hýžďový',
      anatomyLocation: 'Velký povrchový sval hýždě rozprostírající se od křížové kosti po spodní hýžďovou rýhu.',
      palpationCue: 'Zatlačte hluboko podél vnějšího okraje křížové kosti a těsně nad sedacím hrbolem do silného svalu.',
      referredPainDescription: 'Vyvolává hlubokou tupou bolest přes hýždi, kostrč, spodní hýžďovou rýhu a při chůzi do kopce nebo vstávání z nízkých židlí.',
      symptoms: [
        'Bolest hýždě a sedacího hrbolu při dlouhém sezení',
        'Ztuhlé, bolestivé první kroky po vstání z nízkého sedu',
        'Tah ve spodní hýžďové rýze při chůzi do schodů',
      ],
      massageSteps: [
        'Sedněte si na podlahu s pevným masážním míčkem pod hýždí a opřete se o ruce.',
        'Volně pokrčte postiženou nohu a rolujte pomalu podél křížové kosti a středu hýždě.',
        'Vydržte 60 sekund na nejcitlivějším bodě a nechte hýždi povolit.',
      ],
      stretch: {
        title: 'Přitažení kolene k opačnému rameni',
        steps: [
          'Lehněte si na záda s jednou nohou nataženou na podlaze.',
          'Uchopte opačné koleno oběma rukama a jemně jej přitáhněte šikmo k opačnému rameni.',
          'Pánev zůstává na podložce; vydržte 45 sekund.',
        ],
        breathingTip: 'S každým pomalým výdechem přitáhněte koleno o 1–2 cm blíže.',
      },
    },
    trp_gluteus_minimus: {
      muscleName: 'Malý sval hýžďový',
      anatomyLocation: 'Hluboký boční sval kyčle na straně pánve pod středním hýžďovým svalem, těsně nad vnější kyčelní kostí.',
      palpationCue: 'Nahmatejte výrazný vnější kyčelní hrbol (velký trochanter) a zatlačte hluboko 2–3 prsty šikmo vzhůru a mírně dozadu.',
      referredPainDescription: 'Klasický obraz „pseudoischiasu“ podle Travella a Simonsové: vyzařuje hluboko přes hýždi a po celé vnější či zadní straně nohy až ke kotníku.',
      symptoms: [
        'Bolest podobná ischiasu vyzařující do stehna, lýtka nebo vnějšího kotníku',
        'Noční bolest při ležení na postiženém boku',
        'Kulhání nebo ostrá rozběhová bolest po vstání ze židle',
      ],
      massageSteps: [
        'Postavte se bokem ke zdi (nebo lehněte na bok) s masážním míčkem nad vnější kyčelní kostí.',
        'Jemně pootáčejte pánví vpřed a vzad, dokud neobjevíte hluboký bod vyzařující do nohy.',
        'Držte klidný, rovnoměrný tlak 60 sekund, dokud vyzařování nezeslábne.',
      ],
      stretch: {
        title: 'Boční protažení kyčle ve stoje',
        steps: [
          'Postavte se bokem ke zdi a překřižte nohu blíže ke zdi za stojnou nohu.',
          'Plynule vysuňte boky směrem ke zdi a trup lehce ukloňte na opačnou stranu.',
          'Držte hluboké protažení vnější kyčle 45 sekund.',
        ],
        breathingTip: 'Klidně vydechujte a držte váhu rovnoměrně na obou chodidlech.',
      },
    },
    trp_tfl: {
      muscleName: 'Napínač povázky stehenní (TFL / IT-band)',
      anatomyLocation: 'Krátký silný sval na předoboční kyčli (oblast přední kapsy kalhot), který napíná iliotibiální trakt.',
      palpationCue: 'Prohmatejte oblast na šířku dlaně pod předním horním trnem pánve v místě kapsy — vnitřní rotací nohy sval zřetelně vystoupí.',
      referredPainDescription: 'Vysílá bolest přímo do vnějšího kyčelního kloubu (trochanteru) a po celém vnějším stehně až k zevnímu kolenu.',
      symptoms: [
        'Bolest vnější kyčle při svižné chůzi nebo běhu',
        'Tah podél IT-bandu až k vnějšímu kolenu',
        'Nepříjemný tlak při spánku na boku',
      ],
      massageSteps: [
        'Lehněte si šikmo na bok s oporou o předloktí a vložte masážní míček do oblasti přední kapsy.',
        'Pomalu rolujte mezi přední pánevní kostí a vnějším kyčelním hrbolem (mimo kosti).',
        'Vydržte v klidu na nejcitlivějším uzlu 50 sekund.',
      ],
      stretch: {
        title: 'Výpad v kleku s úklonem',
        steps: [
          'Zaujměte poloklek (postižená noha vzadu, koleno na měkké podložce).',
          'Posuňte pánev mírně vpřed, zvedněte stejnostrannou paži nad hlavu a jemně se ukloňte na opačnou stranu.',
          'Vydržte v protažení předoboční kyčle 40 sekund.',
        ],
        breathingTip: 'S každým výdechem nechte kyčel jemně povolit dopředu.',
      },
    },
    trp_adductor_magnus: {
      muscleName: 'Přitahovače stehna (Adductor longus & magnus)',
      anatomyLocation: 'Skupina svalů vnitřního stehna od stydké kosti dolů podél vnitřní strany stehenní kosti.',
      palpationCue: 'Vsedě nechte koleno volně klesnout ven a prohmatejte vnitřní horní až střední část stehna mezi palcem a prsty.',
      referredPainDescription: 'Vyvolává hlubokou bolest třísel, tah po vnitřním stehně a vyzařování až k vnitřnímu okraji čéšky.',
      symptoms: [
        'Hluboká bolest třísla při změnách směru nebo dlouhých krocích',
        'Bolest po vnitřním stehně až do vnitřního kolene',
        'Ztuhlost při roznožení kolen',
      ],
      massageSteps: [
        'Lehněte si na břicho s postiženou nohou pokrčenou do strany v 90° přes masážní válec pod vnitřním stehnem.',
        'Rolujte pomalu od oblasti nad vnitřním kolenem směrem k hornímu vnitřnímu stehnu.',
        'Na napjatých pruzích zastavte na 45 sekund (nikdy silně netlačte přímo do měkké tříselné rýhy).',
      ],
      stretch: {
        title: 'Motýlek — protažení vnitřních stehen',
        steps: [
          'Sedněte si vzpřímeně, spojte chodidla k sobě a přitáhněte paty pohodlně k pánvi.',
          'Nechte kolena vlastní vahou jemně klesat k podlaze.',
          'Držte rovná záda a vydržte 45 sekund.',
        ],
        breathingTip: 'Pomalu vydechujte a s každým dechem nechte vnitřní stehna změknout.',
      },
    },
    trp_vastus_medialis: {
      muscleName: 'Vnitřní hlava čtyřhlavého svalu stehenního',
      anatomyLocation: 'Sval tvaru kapky na vnitřní přední straně stehna přímo nad vnitřním kolenem.',
      palpationCue: 'Napněte natažené stehno: výrazné kapkovité bříško svalu vystoupí šikmo dovnitř těsně nad čéškou.',
      referredPainDescription: 'Promítá ostrou bolest hluboko do vnitřního a předního kolene a může vyvolávat náhlé nebolestivé „podlomení“ kolene při chůzi.',
      symptoms: [
        'Bolest vnitřního kolene na schodech nebo při vstávání ze židle',
        'Pocit nestability nebo náhlého podlomení kolene',
        'Tupá večerní bolest kolem čéšky',
      ],
      massageSteps: [
        'Sedněte si s nohou uvolněnou a lehce pokrčenou.',
        'Oběma palci nebo masážním míčkem vyhledejte citlivé uzly 3–5 cm šikmo nad vnitřní čéškou.',
        'Držte rovnoměrný střední tlak 45 sekund a jemně přejíždějte vzhůru ke kyčli.',
      ],
      stretch: {
        title: 'Jemné protažení kvadricepsu přitažením paty',
        steps: [
          'Postavte se vzpřímeně s oporou a uchopte kotník za zády.',
          'Přitáhněte patu jemně k hýždi a držte obě kolena v jedné linii.',
          'Lehce podsaďte pánev a vydržte 40 sekund.',
        ],
        breathingTip: 'Plynule vydechujte a nechte přední stehno povolit.',
      },
    },
    trp_vastus_lateralis: {
      muscleName: 'Zevní hlava čtyřhlavého svalu stehenního',
      anatomyLocation: 'Rozsáhlé vnější bříško kvadricepsu pokrývající celé vnější stehno přímo pod IT-bandem.',
      palpationCue: 'Prohmatejte vnější stehno od poloviny až na šířku dlaně nad vnějším kolenem a vyhledejte hutné citlivé pruhy.',
      referredPainDescription: 'Vyzařuje bolest podél vnějšího stehna do zevního okraje čéšky a zvyšuje tah na vnější koleno („běžecké koleno“).',
      symptoms: [
        'Bolest vnějšího kolene při běhu nebo cyklistice (běžecké koleno)',
        'Citlivé, ztuhlé vnější stehno při ležení na boku',
        'Tah podél vnější čéšky při dřepech',
      ],
      massageSteps: [
        'Lehněte si na bok s masážním válcem pod středem vnějšího stehna a regulujte váhu předloktím a horní nohou.',
        'Rolujte velmi pomalu dolů až na šířku dlaně nad vnější koleno (nikdy přímo přes kolenní kloub).',
        'Zastavte na 55 sekund na nejcitlivějším uzlu a 2–3× pomalu pokrčte a natáhněte koleno.',
      ],
      stretch: {
        title: 'Protažení předního a vnějšího stehna vleže na boku',
        steps: [
          'Lehněte si na nepostižený bok se spodní nohou lehce pokrčenou.',
          'Uchopte horní kotník, přitáhněte patu k hýždi a koleno jemně snižte dolů.',
          'Držte protažení předobočního stehna 45 sekund.',
        ],
        breathingTip: 'Držte pánev v neutrální poloze bez prohýbání v bedrech.',
      },
    },
    trp_popliteus: {
      muscleName: 'Zákolenní sval',
      anatomyLocation: 'Malý hluboký sval křižující šikmo zadní stranu kolenního kloubu mezi zevní stehenní a horní holenní kostí.',
      palpationCue: 'Sedněte si s kolenem pokrčeným do 90°, aby povolily šlachy; jemně prohmatejte místo těsně pod zadní kolenní rýhou mírně dovnitř u horní holenní kosti.',
      referredPainDescription: 'Vyvolává hlubokou bolest přímo v zadní části kolenního kloubu, výrazně se zhoršující při chůzi z kopce, ze schodů nebo při plném propnutí kolene.',
      symptoms: [
        'Hluboká bolest za kolenem při sestupu ze schodů nebo z kopce',
        'Pocit blokády při snaze plně propnout koleno',
        'Tah za kolenem po dřepech nebo běhu',
      ],
      massageSteps: [
        'Sedněte si na židli s kolenem volně pokrčeným v 90° a chodidlem na zemi.',
        'Velmi jemně zatlačte prsty těsně pod kolenní rýhou proti zadní horní holenní kosti (nikdy netlačte silně na středové cévy v podkolení!).',
        'Držte jemný, klidný tlak na citlivém pruhu 35 sekund.',
      ],
      stretch: {
        title: 'Jemné protažení zadní strany kolene',
        steps: [
          'Sedněte si na přední okraj židle a natáhněte postiženou nohu vpřed s patou opřenou o podlahu.',
          'Jemně přitáhněte špičku k holeni a předkloňte rovný trup mírně vpřed.',
          'Vydržte v mírném tahu za kolenem 40 sekund.',
        ],
        breathingTip: 'Nikdy nepropínejte koleno švihem — dýchejte klidně a prodlužujte jemně.',
      },
    },
    trp_peroneus_longus: {
      muscleName: 'Dlouhý lýtkový sval (Peroneus longus)',
      anatomyLocation: 'Vnější sval bérce vedoucí od místa těsně pod kostěnou hlavičkou lýtkové kosti až k zevnímu kotníku.',
      palpationCue: 'Prohmatejte 2–3 prsty pod výraznou vnější kostí pod kolenem (hlavička fibuly) podél vnější hrany bérce.',
      referredPainDescription: 'Charakteristicky vyzařuje kolem vnějšího kotníku, za něj a podél vnější hrany chodidla — velmi časté po dřívějších výronech kotníku.',
      symptoms: [
        'Bolest za vnějším kotníkem a pod ním',
        'Pocit nestability kotníku nebo sklon k podvrtnutí',
        'Tah vnějšího bérce při chůzi po nerovném terénu',
      ],
      massageSteps: [
        'Sedněte si s vnější stranou bérce opřenou o masážní míček nebo pracujte přímo klouby prstů.',
        'Pomalu rolujte 4–8 cm pod zevní kostí pod kolenem (netlačte přímo na hlavičku kosti a nerv).',
        'Na nejcitlivějším uzlu vydržte 45 sekund a jemně kružte chodidlem.',
      ],
      stretch: {
        title: 'Protažení vnějšího kotníku a peroneů',
        steps: [
          'Sedněte si a položte postižený kotník přes opačné stehno.',
          'Rukou jemně stočte plosku chodidla dovnitř a vzhůru a mírně ji přitáhněte k holeni.',
          'Držte tah po vnější straně bérce 40 sekund.',
        ],
        breathingTip: 'Plynule vydechujte a nikdy kotník nelámejte silou.',
      },
    },
    trp_abductor_hallucis: {
      muscleName: 'Odtahovač palce a klenba chodidla',
      anatomyLocation: 'Svalový polštář běžící podél vnitřní klenby nohy od vnitřní patní kosti až k palci.',
      palpationCue: 'Sedněte si s chodidlem opřeným přes opačné koleno a zatlačte palcem podél masité vnitřní klenby těsně před patní kostí.',
      referredPainDescription: 'Promítá klasickou ostrou bolest paty podél vnitřního okraje paty a klenby — typický myofasciální vzorec při plantární fasciitidě a patní ostruze.',
      symptoms: [
        'Ostrá bolest paty při prvních ranních krocích z postele',
        'Pálení nebo únava nožní klenby po dlouhém stání',
        'Citlivost podél vnitřního okraje paty',
      ],
      massageSteps: [
        'Vsedě nebo vestoje umístěte malý masážní míček pod vnitřní klenbu chodidla.',
        'Pomalu rolujte od místa těsně před patou dopředu k bříšku palce.',
        'Držte rovnoměrný, snesitelný tlak 50 sekund na nejcitlivějším bodě před patou a přitom roztahujte prsty.',
      ],
      stretch: {
        title: 'Protažení klenby chodidla a palce',
        steps: [
          'Sedněte si s postiženým chodidlem položeným přes opačné stehno.',
          'Uchopte všechny prsty — zejména palec — a jemně je přitáhněte zpět k holeni.',
          'Držte zřetelné protažení přes celou plosku 40 sekund.',
        ],
        breathingTip: 'Klidně vydechujte a volným palcem lehce pohlaďte napjatou klenbu.',
      },
    },
    trp_frontalis: {
      muscleName: 'Čelní sval',
      anatomyLocation: 'Plochý mimický sval na čele nad obočím až k přední vlasové linii.',
      palpationCue: 'Přiložte bříška prstů dva prsty nad střed obočí a vyhmatávejte drobné citlivé uzlíky proti čelní kosti.',
      referredPainDescription: 'Vyvolává lokálně vyzařující tlakovou bolest hlavy přímo nad obočím a směrem vzhůru přes celé čelo.',
      symptoms: [
        'Tlaková bolest čela nad jedním nebo oběma očima',
        'Pocit tíhy nad obočím při práci u obrazovky',
        'Napětí při mhouření očí nebo mračení',
      ],
      massageSteps: [
        'Položte dva až tři uvolněné konečky prstů těsně nad obočí.',
        'Vyvíjejte jemný, klidný tlak proti čelní kosti a citlivé body držte 30 sekund.',
        'Nakonec pomalu vyhlaďte čelo tahy od obočí vzhůru k vlasové linii.',
      ],
      stretch: {
        title: 'Jemné uvolnění čela a obočí',
        steps: [
          'Třením zahřejte obě dlaně a zlehka je naplocho položte na čelo.',
          'Jemně vyhlaďte kůži čela o několik milimetrů vzhůru a do stran, aniž byste tahali oči.',
          'Zavřete oči, uvolněte čelist a 30 sekund odpočívejte.',
        ],
        breathingTip: 'S každým výdechem nechte obočí vědomě ztěžknout a vyhladit se.',
      },
    },
    trp_digastricus: {
      muscleName: 'Dvojbříškový sval (zadní bříško)',
      anatomyLocation: 'Probíhá v horním bočním krčním trojúhelníku bezprostředně pod úhlem dolní čelisti.',
      palpationCue: 'Těsně za a mírně pod kostěným úhlem dolní čelisti velmi opatrně vhmátněte jedním prstem do měkké jamky před zdvihačem hlavy.',
      referredPainDescription: 'Charakteristicky vyzařuje do horního úponu zdvihače hlavy, za ucho, do bočního krku (pocit knedlíku) a u předního bříška do dolních řezáků.',
      symptoms: [
        'Tah přímo pod úhlem čelisti při polykání nebo zívání',
        'Pocit knedlíku nebo sevření v předním krku bez zánětu',
        'Vyzařování do dolních předních zubů a pod bradu',
      ],
      massageSteps: [
        'Držte hlavu rovně a nechte zuby volně oddálené.',
        'Bříškem ukazováčku nebo prostředníčku velmi jemně pohmatejte oblast pod úhlem čelisti (netlačte na tepnu ani hrtan!).',
        'Na citlivých vláknech držte 30 sekund lehoučký tlak a klidně polkněte.',
      ],
      stretch: {
        title: 'Jemné protažení dna ústního a předního krku',
        steps: [
          'Sedněte si vzpřímeně a lehce položte obě ruce na horní část hrudní kosti.',
          'Zavřete volně rty, pomalu mírně zvedněte bradu a otočte hlavu jen lehce na opačnou stranu.',
          'Držte jemný tah pod bradou a na předním krku 30 sekund.',
        ],
        breathingTip: 'Klidně dýchejte nosem a nezaklánějte prudce zadní stranu šíje.',
      },
    },
    trp_teres_major: {
      muscleName: 'Velký oblý sval',
      anatomyLocation: 'Silný svalový val zadní podpažní řasy mezi dolním zevním okrajem lopatky a pažní kostí.',
      palpationCue: 'Mírně upažte ruku a uchopte pevný kulatý svalový pruh na zadní stěně podpaží těsně nad dolním vnějším úhlem lopatky.',
      referredPainDescription: 'Promítá ostrou bolest na zadní stranu ramene (zadní deltový sval), přes dlouhou hlavu tricepsu a občas až do zadního předloktí.',
      symptoms: [
        'Píchavá bolest zadního ramene při zvedání paže nebo řízení auta',
        'Tah v zadní podpažní řase při oblékání bundy',
        'Omezený rozsah při vzpažení nad hlavu',
      ],
      massageSteps: [
        'Opřete se šikmo o zeď a umístěte masážní míček pod dolní zevní okraj lopatky.',
        'Paži nechte uvolněně vpředu a mírně výše, aby se zadní podpaží otevřelo.',
        'Citlivý uzlík držte s dobře snesitelným tlakem 45 sekund.',
      ],
      stretch: {
        title: 'Protažení zadní podpažní řasy nad hlavou',
        steps: [
          'Klekněte si před lavičku nebo opěradlo židle a opřete oba lokty o hranu.',
          'Spojte dlaně a pomalu nechte hrudní kost klesat směrem k zemi.',
          'Držte dlouhé protažení zadního podpaží 40 sekund.',
        ],
        breathingTip: 'Zhluboka dýchejte do bočních žeber a s výdechem uvolňujte ramena dolů.',
      },
    },
    trp_brachialis: {
      muscleName: 'Hluboký pažní sval',
      anatomyLocation: 'Hluboký ohýbač lokte pod bicepsem v dolní třetině přední strany paže těsně nad loketní jamkou.',
      palpationCue: 'Pokrčte loket volně do 90°, lehce odsuňte bříško bicepsu stranou a těsně nad loketní jamkou zatlačte přímo proti pažní kosti.',
      referredPainDescription: 'Klasický vzorec dle Travella a Simonse: hlavní bolest se neobjevuje na paži, ale hluboko v kořenovém kloubu palce a v přední loketní jamce.',
      symptoms: [
        'Tupá klidová bolest u kořene palce bez poranění palce',
        'Tah v loketní jamce při nošení těžkých tašek',
        'Pocit napětí při úplném natažení lokte',
      ],
      massageSteps: [
        'Položte předloktí uvolněně na stehno, aby biceps zůstal měkký.',
        'Palcem druhé ruky dva až tři prsty nad loketní jamkou zajeďte z boku pod okraj bicepsu.',
        'Držte rovnoměrný tlak proti pažní kosti 45 sekund.',
      ],
      stretch: {
        title: 'Jemné protažení ohýbačů lokte',
        steps: [
          'Natáhněte postiženou paži dolů a lehce dozadu dlaní vpřed.',
          'Lehce opřete konečky prstů o hranu stolu nebo zeď a mírně přeneste trup dopředu.',
          'Držte jemné protažení přes loketní jamku 35 sekund.',
        ],
        breathingTip: 'Loket násilně nepropínejte do hyperextenze, dýchejte klidně.',
      },
    },
    trp_gracilis: {
      muscleName: 'Štíhlý sval stehenní',
      anatomyLocation: 'Dlouhý úzký povrchový sval po nejvnitřnější hraně stehna od stydké kosti až pod vnitřní stranu kolene.',
      palpationCue: 'Vsedě nechte koleno volně klesnout do strany a uprostřed nejvnitřnější hrany stehna vyhmatávejte napjatý, pálivě citlivý pruh.',
      referredPainDescription: 'Způsobuje typickou horkou, pálivou nebo bodavou bolest po celé vnitřní straně stehna až k vnitřnímu koleni.',
      symptoms: [
        'Pálivý tah na vnitřní straně stehna i v klidu',
        'Citlivost těsně pod vnitřní stranou kolenního kloubu',
        'Nepříjemný pocit při přitisknutí nebo překřížení kolen',
      ],
      massageSteps: [
        'Vleže na břiše pokrčte postiženou nohu do strany a položte vnitřní stehno na měkký masážní válec.',
        'Pomalu najděte citlivý pruh uprostřed vnitřního stehna (nebo jej jemně uchopte prsty vsedě).',
        'Bod držte 45 sekund, dokud pálivé napětí nepoleví.',
      ],
      stretch: {
        title: 'Protažení vnitřního stehna s propnutou nohou',
        steps: [
          'Postavte se do širokého stoje rozkročného, obě špičky směřují rovně vpřed.',
          'Pomalu přeneste váhu na zdravou nohu, zatímco postižená noha zůstává propnutá.',
          'Držte tah od třísla až k vnitřnímu koleni 45 sekund.',
        ],
        breathingTip: 'Držte pánev rovně a dýchejte zhluboka bez kmitání.',
      },
    },
    trp_semitendinosus: {
      muscleName: 'Pološlašitý a poloblanitý sval',
      anatomyLocation: 'Vnitřní skupina zadní strany stehna mezi sedacím hrbolem a vnitřní podkolenní jamkou.',
      palpationCue: 'V polovině vzdálenosti mezi hýžďovou rýhou a podkolenní jamkou prohmatejte vnitřní polovinu zadního stehna pro pevné podélné pruhy.',
      referredPainDescription: 'Promítá intenzivní bolest přímo do dolní hýžďové rýhy (sedací kost) a dolů po vnitřní straně zadního stehna do vnitřní podkolenní jamky a horního lýtka.',
      symptoms: [
        'Bolest v dolní hýžďové rýze při sezení na tvrdých židlích',
        'Tah ve vnitřní podkolenní jamce při chůzi nebo předklonu',
        'Omezené propnutí nohy po dlouhém sezení',
      ],
      massageSteps: [
        'Sedněte si na pevnou židli a umístěte masážní míček pod vnitřní polovinu zadního stehna.',
        'Pomalu rolujte mezi sedacím hrbolem a oblastí nad podkolenní jamkou.',
        'Na nejcitlivějším bodě zastavte na 50 sekund a přitom koleno pomalu 3–4krát natáhněte a pokrčte.',
      ],
      stretch: {
        title: 'Protažení vnitřních hamstringů s vytočením špičky',
        steps: [
          'Opřete patu postižené nohy o nízkou stoličku a špičku vytočte lehce ven.',
          'S dlouhými rovnými zády se z kyčlí jemně předkloňte.',
          'Držte tah na vnitřní straně zadního stehna 45 sekund.',
        ],
        breathingTip: 'S výdechem uvolněte ramena a předklon z kyčlí nepatrně prohlubte.',
      },
    },
    trp_tibialis_posterior: {
      muscleName: 'Zadní sval holenní',
      anatomyLocation: 'Nejhlubší sval zadní strany bérce uložený přímo za holenní kostí pod šikmým svalem lýtkovým.',
      palpationCue: 'Vsedě uvolněte lýtko a uprostřed bérce zezadu zevnitř zasuňte palce těsně za vnitřní hranu holenní kosti hluboko ke středu lýtka.',
      referredPainDescription: 'Hlavní spouštěč hluboké bolesti Achillovy šlachy a plošné bolesti pod celým chodidlem a patou při chůzi po nerovném terénu.',
      symptoms: [
        'Bodavá bolest Achillovy šlachy při odrazu chodidla',
        'Hluboká bolest plosky a vnitřního kotníku po delší chůzi',
        'Únava nožní klenby při běhu nebo turistice',
      ],
      massageSteps: [
        'Vsedě položte postižený kotník přes opačné koleno, aby lýtkové svaly zůstaly zcela měkké.',
        'Oběma palci nebo malým míčkem opatrně zajeďte za vnitřní hranu holenní kosti hluboko do lýtka.',
        'Citlivý hluboký pruh držte 50 sekund a jemně přitom kružte chodidlem.',
      ],
      stretch: {
        title: 'Hluboké protažení lýtka a klenby',
        steps: [
          'Postavte se do výpadu čelem ke zdi, zadní pata zůstává pevně na zemi.',
          'Zadní koleno lehce pokrčte a váhu nepatrně naveďte k vnější hraně chodidla bez propadnutí klenby.',
          'Držte hluboký tah za vnitřní holení a Achillovou šlachou 45 sekund.',
        ],
        breathingTip: 'Klidně vydechujte a držte patu těžce opřenou o podložku.',
      },
    },
    trp_extensor_digitorum_longus: {
      muscleName: 'Dlouhý natahovač prstů nohy',
      anatomyLocation: 'Horní předo-vnější část bérce přímo vedle předního svalu holenního pod hlavičkou lýtkové kosti.',
      palpationCue: 'Vsedě aktivně zvedněte prsty nohy vzhůru: tři až čtyři prsty pod vnějším kolenem (mezi holenní a lýtkovou kostí) bříško svalu zřetelně vystoupí.',
      referredPainDescription: 'Vysílá charakteristickou bolest přes celý nárt do tří prostředních prstů (2. až 4. prst) a na přední stranu kotníku.',
      symptoms: [
        'Tahavá bolest na nártu a ve středních prstech nohy',
        'Tlak vpředu u kotníku při odrazu nebo chůzi do schodů',
        'Sklon ke křečím prstů nebo zakopávání při únavě chodidel',
      ],
      massageSteps: [
        'Sedněte si na židli a položte chodidlo celou plochou na zem.',
        'Klouby prstů nebo masážním míčkem vyhledejte pevný svalový pruh tři prsty pod vnějším kolenem (před lýtkovou kostí).',
        'Citlivý bod stlačujte 45 sekund a pomalu přitom zvedejte a uvolňujte prsty nohy.',
      ],
      stretch: {
        title: 'Protažení nártu a natahovačů prstů',
        steps: [
          'Vsedě položte postižené chodidlo přes opačné stehno.',
          'Rukou jemně srolujte všechny prsty a přednoží směrem k plosce nohy.',
          'Držte dlouhé protažení přes nárt a přední holeň 40 sekund.',
        ],
        breathingTip: 'Pomalu vydechujte a nechte nárt zcela uvolnit.',
      },
    },
  },
};
