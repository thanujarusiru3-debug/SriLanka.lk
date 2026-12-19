import { Province } from '../types/srilanka';

/**
 * All 9 Provinces and all 25 Districts of Sri Lanka.
 * Coordinates inside viewBox "0 0 420 620" form a contiguous teardrop island
 * silhouette with adjacent province borders interlocking cleanly.
 */
export const PROVINCES: Province[] = [
  {
    id: 'northern',
    name: { si: 'උතුරු පළාත', en: 'Northern Province' },
    capital: { si: 'යාපනය', en: 'Jaffna' },
    areaKm2: 8884,
    population: '1,158,000',
    climate: {
      si: 'උෂ්ණ වියළි කලාපය — වාර්ෂික ඊසානදිග මෝසම',
      en: 'Tropical dry zone with Northeast Monsoon rains',
    },
    summary: {
      si: 'ශ්‍රී ලංකාවේ උතුරු කෙළවරේ පිහිටි පළාත වන අතර යාපනය අර්ධද්වීපය, පුරාණ කෝවිල්, දූපත් සමූහය සහ පොහොසත් ද්‍රවිඩ සංස්කෘතික උරුමයෙන් සමන්විතය.',
      en: 'Located at the island’s northern tip, famed for the Jaffna Peninsula, historic Hindu kovils, coastal islands, and enduring Tamil cultural heritage.',
    },
    geography: {
      si: 'පැතලි හුණුගල් භූමි ප්‍රදේශ, කලපු, තල් වනාන්තර සහ ක්ෂුද්‍ර දූපත් 16කට අධික සංඛ්‍යාවකින් යුත් මනරම් වෙරළ තීරය.',
      en: 'Flat limestone plains, expansive lagoons, palmyrah groves, and over a dozen small islands connected by causeways and ferries.',
    },
    culture: {
      si: 'නල්ලූර් කන්දසාමි කෝවිල, සාම්ප්‍රදායික භරත නාට්‍යම්, කර්ණාටක සංගීතය, තල් නිෂ්පාදන සහ විශිෂ්ට යාපනය කුළුබඩු ආහාර රටාව.',
      en: 'Home to Nallur Kandaswamy Kovil, Bharatanatyam, Carnatic music, palmyrah crafts, and distinctive spicy northern cuisine.',
    },
    highlights: {
      si: ['නල්ලූර් කන්දසාමි කෝවිල', 'යාපනය කොටුව', 'නාගදීප විහාරය', 'කැස්බැවුන් බිජුලන වෙරළ', 'ඩෙල්ෆ්ට් දූපත'],
      en: ['Nallur Kandaswamy Kovil', 'Jaffna Fort', 'Nagadeepa Viharaya', 'Casuarina Beach', 'Delft Island'],
    },
    svgPath:
      'M138,24 L168,18 L194,28 L206,46 L190,62 L212,78 L234,114 L250,152 L214,166 L176,172 L134,174 L106,158 L98,136 L112,118 L138,94 L126,74 L118,52 Z',
    labelX: 168,
    labelY: 112,
    tintHex: '#BAE6FD',
    districts: [
      {
        id: 'jaffna',
        provinceId: 'northern',
        name: { si: 'යාපනය දිස්ත්‍රික්කය', en: 'Jaffna District' },
        capital: { si: 'යාපනය', en: 'Jaffna' },
        areaKm2: 1025,
        population: '625,000',
        mainCities: {
          si: ['යාපනය', 'චාවකච්චේරි', 'පේදුරුතුඩුව', 'වැල්වෙට්ටිතුරෙයි'],
          en: ['Jaffna', 'Chavakachcheri', 'Point Pedro', 'Valvettithurai'],
        },
        attractions: {
          si: ['යාපනය මහජන පුස්තකාලය', 'කැසුඅරිනා වෙරළ', 'ඩෙල්ෆ්ට් දූපත', 'කීරිමලේ පොකුණ'],
          en: ['Jaffna Public Library', 'Casuarina Beach', 'Delft Island', 'Keerimalai Springs'],
        },
        historicalSites: {
          si: ['යාපනය ඕලන්ද කොටුව', 'නල්ලූර් කෝවිල', 'නාගදීප පුරාණ විහාරය', 'කන්දරොදෙයි පුරාවිද්‍යා බිම'],
          en: ['Jaffna Dutch Fort', 'Nallur Kovil', 'Nagadeepa Purana Viharaya', 'Kandarodai Archaeological Site'],
        },
        culture: {
          si: 'ද්‍රවිඩ සාහිත්‍යය, නල්ලූර් උත්සවය, තෛපොංගල් සහ යාපනයේ ආගන්තුක සත්කාරය.',
          en: 'Rich Tamil literary history, annual Nallur festival, Thai Pongal, and distinct culinary traditions.',
        },
        geography: {
          si: 'යාපනය කලපුව සහ පෝක් සමුද්‍ර සන්ධියෙන් වටවූ සමතලා අර්ධද්වීපය.',
          en: 'Flat limestone peninsula surrounded by the Jaffna Lagoon and the Palk Strait.',
        },
        coordinates: '9.6615° N, 80.0255° E',
      },
      {
        id: 'kilinochchi',
        provinceId: 'northern',
        name: { si: 'කිලිනොච්චි දිස්ත්‍රික්කය', en: 'Kilinochchi District' },
        capital: { si: 'කිලිනොච්චිය', en: 'Kilinochchi' },
        areaKm2: 1279,
        population: '132,000',
        mainCities: {
          si: ['කිලිනොච්චිය', 'පරන්තන්', 'පූනකරි', 'අලිමංකඩ'],
          en: ['Kilinochchi', 'Paranthan', 'Pooneryn', 'Elephant Pass'],
        },
        attractions: {
          si: ['ඉරණමඩු ජලාශය', 'පූනකරි කොටුව', 'අලිමංකඩ කලපුව'],
          en: ['Iranamadu Tank', 'Pooneryn Fort', 'Elephant Pass Causeway'],
        },
        historicalSites: {
          si: ['පූනකරි ඕලන්ද බලකොටුව', 'කන්කසන්තුරේ පුරාණ මාර්ග සම්බන්ධතා'],
          en: ['Pooneryn Dutch Fort', 'Historic Elephant Pass Gateway'],
        },
        culture: {
          si: 'ගොවිතැන් හා ධීවර ජීවන රටාව මත ගොඩනැගුණු සාම්ප්‍රදායික ගැමි සංස්කෘතිය.',
          en: 'Agrarian and coastal fishing traditions centered around cooperative farming communities.',
        },
        geography: {
          si: 'පුළුල් වී වගා බිම්, වැව් සහ ලුණු කලපු සහිත වියළි සමතලා ප්‍රදේශය.',
          en: 'Dry lowland plains supporting paddy fields, large irrigation tanks, and salt flats.',
        },
        coordinates: '9.3803° N, 80.3770° E',
      },
      {
        id: 'mannar',
        provinceId: 'northern',
        name: { si: 'මන්නාරම දිස්ත්‍රික්කය', en: 'Mannar District' },
        capital: { si: 'මන්නාරම', en: 'Mannar' },
        areaKm2: 1996,
        population: '115,000',
        mainCities: {
          si: ['මන්නාරම', 'තලෙයිමන්නාරම', 'මඩු', 'මුරුන්කන්'],
          en: ['Mannar', 'Talaimannar', 'Madhu', 'Murunkan'],
        },
        attractions: {
          si: ['ආදම්ගේ පාලම (රාම සේතු)', 'බයෝබැබ් ගස', 'වන්කාලේ කුරුලු අභයභූමිය'],
          en: ['Adam’s Bridge', 'Ancient Baobab Tree', 'Vankalai Bird Sanctuary'],
        },
        historicalSites: {
          si: ['මන්නාරම කොටුව', 'මඩු දේවස්ථානය', 'තිරුකේතීශ්වරම් කෝවිල', 'දෝරියන් ගෙය'],
          en: ['Mannar Fort', 'Our Lady of Madhu Shrine', 'Thiruketheeswaram Kovil', 'Doric House'],
        },
        culture: {
          si: 'බෞද්ධ, හින්දු, කතෝලික සහ මුස්ලිම් ප්‍රජාවන්ගේ සාමකාමී සහජීවනය.',
          en: 'Centuries-old maritime heritage uniting Catholic, Hindu, Muslim, and Buddhist traditions.',
        },
        geography: {
          si: 'මන්නාරම දූපත, මන්නාරම් බොක්ක සහ සංක්‍රමණික පක්ෂීන්ගේ තෙත්බිම්.',
          en: 'Coastal island gateway linked to the mainland along the Gulf of Mannar migratory bird route.',
        },
        coordinates: '8.9810° N, 79.9044° E',
      },
      {
        id: 'mullaitivu',
        provinceId: 'northern',
        name: { si: 'මුලතිව් දිස්ත්‍රික්කය', en: 'Mullaitivu District' },
        capital: { si: 'මුලතිව්', en: 'Mullaitivu' },
        areaKm2: 2617,
        population: '101,000',
        mainCities: {
          si: ['මුලතිව්', 'පුදුකුඩුඉරිප්පු', 'ඔඩ්ඩුසුඩාන්', 'මාන්කුලම්'],
          en: ['Mullaitivu', 'Puthukkudiyiruppu', 'Oddusuddan', 'Mankulam'],
        },
        attractions: {
          si: ['නන්දිකඩාල් කලපුව', 'නයාරු කලපුව', 'කෝකිලායි පක්ෂි අභයභූමිය'],
          en: ['Nanthikadal Lagoon', 'Nayaru Lagoon', 'Kokkilai Bird Sanctuary'],
        },
        historicalSites: {
          si: ['මුලතිව් වෙරළ කොටුවේ නටබුන්', 'කුරුන්දි විහාරය'],
          en: ['Ruins of Mullaitivu Fort', 'Kurundi Ancient Monastery'],
        },
        culture: {
          si: 'මුහුදු ධීවර කර්මාන්තය හා වනාන්තර ආශ්‍රිත ගැමි ජීවිතය.',
          en: 'Coastal fishing heritage blended with inland paddy and forest village life.',
        },
        geography: {
          si: 'ඊසානදිග වෙරළ තීරය, සුන්දර කලපු සහ වනගත අභ්‍යන්තර බිම්.',
          en: 'Northeast coastline marked by sweeping lagoons and dense lowland dry-zone forests.',
        },
        coordinates: '9.2671° N, 80.8142° E',
      },
      {
        id: 'vavuniya',
        provinceId: 'northern',
        name: { si: 'වවුනියාව දිස්ත්‍රික්කය', en: 'Vavuniya District' },
        capital: { si: 'වවුනියාව', en: 'Vavuniya' },
        areaKm2: 1967,
        population: '185,000',
        mainCities: {
          si: ['වවුනියාව', 'නෙඩුන්කේනි', 'ඕමන්තේ', 'චෙට්ටිකුලම්'],
          en: ['Vavuniya', 'Nedunkeni', 'Omanthai', 'Cheddikulam'],
        },
        attractions: {
          si: ['වවුනියාව වැව', 'පම්පයිමඩු උද්‍යානය', 'වවුනියාව පුරාවිද්‍යා කෞතුකාගාරය'],
          en: ['Vavuniya Tank', 'Pampaimadu Park', 'Vavuniya Archaeological Museum'],
        },
        historicalSites: {
          si: ['මඩුකන්ද ශ්‍රී දළදා විහාරය', 'කන්දසාමි කෝවිල', 'පැරණි ගල් ලෙන් විහාර'],
          en: ['Madukanda Sri Dalada Viharaya', 'Kandaswamy Kovil', 'Ancient Drip-Ledge Caves'],
        },
        culture: {
          si: 'උතුරත් දකුණත් යා කරන බහු-වාර්ගික වෙළඳ හා සංස්කෘතික මධ්‍යස්ථානය.',
          en: 'Gateway between northern and southern Sri Lanka, home to multilingual farming and trade communities.',
        },
        geography: {
          si: 'වියළි කලාපීය වැව් පද්ධති සහ තැනිතලා බිම්.',
          en: 'Inland dry-zone plain dotted with ancient village tanks and teak groves.',
        },
        coordinates: '8.7542° N, 80.4982° E',
      },
    ],
  },
  {
    id: 'north-central',
    name: { si: 'උතුරු මැද පළාත', en: 'North Central Province' },
    capital: { si: 'අනුරාධපුරය', en: 'Anuradhapura' },
    areaKm2: 10472,
    population: '1,402,000',
    climate: {
      si: 'වියළි කලාපය — වසරේ වැඩි කාලයක් හිරු එළිය පවතී',
      en: 'Dry tropical climate ideal for ancient reservoir irrigation',
    },
    summary: {
      si: 'ශ්‍රී ලංකාවේ විශාලතම පළාත වන උතුරු මැද පළාත රජරට ශිෂ්ටාචාරයේ හදවතයි. අනුරාධපුරය හා පොළොන්නරුව යුනෙස්කෝ ලෝක උරුම නගර ද්විත්වය මෙහි පිහිටා ඇත.',
      en: 'Sri Lanka’s largest province and the heartland of the Rajarata civilization, uniting the twin UNESCO World Heritage capitals of Anuradhapura and Polonnaruwa.',
    },
    geography: {
      si: 'මහා වාරි ජලාශ, රක්ෂිත වනෝද්‍යාන (විල්පත්තු, මින්නේරිය, කවුඩුල්ල) සහ ඓතිහාසික ගල් පර්වත.',
      en: 'Vast undulating plains anchored by monumental ancient tanks and wildlife parks including Minneriya, Kaudulla, and Wilpattu.',
    },
    culture: {
      si: 'පොසොන් උත්සවය, ශ්‍රී මහා බෝධි වන්දනාව, පැරණි වැව් ආශ්‍රිත ගොවි සංස්කෘතිය සහ මූර්ති කලාව.',
      en: 'Centered on Poson pilgrims, sacred Bodhi veneration, classical Sinhala sculpture, and ancient hydraulic farming culture.',
    },
    highlights: {
      si: ['ශ්‍රී මහා බෝධිය', 'රුවන්වැලි මහා සෑය', 'පොළොන්නරුව ගල් විහාරය', 'මිහින්තලය', 'මින්නේරිය අලි රැස්වීම'],
      en: ['Jaya Sri Maha Bodhi', 'Ruwanwelisaya Stupa', 'Gal Vihara', 'Mihintale', 'Minneriya Elephant Gathering'],
    },
    svgPath:
      'M134,174 L176,172 L214,166 L250,152 L274,202 L262,256 L224,274 L176,268 L138,246 L118,214 Z',
    labelX: 196,
    labelY: 222,
    tintHex: '#7DD3FC',
    districts: [
      {
        id: 'anuradhapura',
        provinceId: 'north-central',
        name: { si: 'අනුරාධපුර දිස්ත්‍රික්කය', en: 'Anuradhapura District' },
        capital: { si: 'අනුරාධපුරය', en: 'Anuradhapura' },
        areaKm2: 7179,
        population: '954,000',
        mainCities: {
          si: ['අනුරාධපුරය', 'මිහින්තලය', 'කැකිරාව', 'මැදවච්චිය', 'තඹුත්තේගම'],
          en: ['Anuradhapura', 'Mihintale', 'Kekirawa', 'Medawachchiya', 'Thambuttegama'],
        },
        attractions: {
          si: ['ශ්‍රී මහා බෝධිය', 'ජේතවනාරාමය', 'අභයගිරිය', 'විල්පත්තු ජාතික උද්‍යානය', 'කලා වැව'],
          en: ['Jaya Sri Maha Bodhi', 'Jetavanaramaya', 'Abhayagiri', 'Wilpattu National Park', 'Kala Wewa'],
        },
        historicalSites: {
          si: ['රුවන්වැලිසෑය', 'ථූපාරාමය', 'ඉසුරුමුණිය', 'මිහින්තලේ පූජා භූමිය', 'අවුකන බුදු පිළිමය'],
          en: ['Ruwanwelisaya', 'Thuparamaya', 'Isurumuniya', 'Mihintale Sacred Peak', 'Avukana Buddha Statue'],
        },
        culture: {
          si: 'වසර දෙදහසකට අධික බෞද්ධ වන්දනා උරුමය සහ අටමස්ථාන පුදපූජා.',
          en: 'Over two millennia of unbroken Buddhist pilgrimage centered on the sacred Atamasthana sites.',
        },
        geography: {
          si: 'මල්වතු ඔය ද්‍රෝණිය, පුරාණ මහා වැව් සමූහය සහ දිවයිනේ විශාලතම දිස්ත්‍රික් භූමිය.',
          en: 'Sri Lanka’s largest district by area, nourished by the Malvathu Oya basin and monumental ancient reservoirs.',
        },
        coordinates: '8.3114° N, 80.4037° E',
      },
      {
        id: 'polonnaruwa',
        provinceId: 'north-central',
        name: { si: 'පොළොන්නරුව දිස්ත්‍රික්කය', en: 'Polonnaruwa District' },
        capital: { si: 'පොළොන්නරුව', en: 'Polonnaruwa' },
        areaKm2: 3293,
        population: '448,000',
        mainCities: {
          si: ['පොළොන්නරුව', 'කදුරුවෙල', 'හිඟුරක්ගොඩ', 'මැදිරිගිරිය'],
          en: ['Polonnaruwa', 'Kaduruwela', 'Hingurakgoda', 'Medirigiriya'],
        },
        attractions: {
          si: ['පරාක්‍රම සමුද්‍රය', 'මින්නේරිය ජාතික උද්‍යානය', 'කවුඩුල්ල ජාතික උද්‍යානය'],
          en: ['Parakrama Samudra', 'Minneriya National Park', 'Kaudulla National Park'],
        },
        historicalSites: {
          si: ['ගල් විහාරය', 'වටදාගෙය', 'පරාක්‍රමබාහු රජ මාලිගය', 'මැදිරිගිරිය වටදාගෙය', 'ලංකාතිලක විහාරය'],
          en: ['Gal Vihara', 'Polonnaruwa Vatadage', 'Royal Palace', 'Medirigiriya Vatadage', 'Lankatilaka Temple'],
        },
        culture: {
          si: 'මධ්‍යකාලීන ශ්‍රී ලංකාවේ අසමසම වාරි ඉංජිනේරු විද්‍යාව සහ ශිලා මූර්ති කලාව.',
          en: 'Peak medieval Sinhala hydraulic engineering, bronze casting, and serene granite Buddha sculptures.',
        },
        geography: {
          si: 'මහවැලි ගඟ ආශ්‍රිත සශ්‍රීක වී වගා බිම් සහ වනාන්තර කලාප.',
          en: 'Fertile rice-growing plains watered by the Mahaweli River and flanked by wildlife reserves.',
        },
        coordinates: '7.9403° N, 81.0188° E',
      },
    ],
  },
  {
    id: 'north-western',
    name: { si: 'වයඹ පළාත', en: 'North Western Province' },
    capital: { si: 'කුරුණෑගල', en: 'Kurunegala' },
    areaKm2: 7888,
    population: '2,580,000',
    climate: {
      si: 'අතරමැදි සහ වියළි දේශගුණික කලාපය',
      en: 'Transitional intermediate and coastal dry-zone climate',
    },
    summary: {
      si: 'පොල් ත්‍රිකෝණයේ ප්‍රධාන කොටසක් වන වයඹ පළාත, පැරණි රාජධානි (යාපහුව, පඬුවස්නුවර, දඹදෙණිය) සහ කල්පිටිය වෙරළ තීරය සඳහා ප්‍රසිද්ධය.',
      en: 'Heart of Sri Lanka’s Coconut Triangle, linking medieval rock kingdoms like Yapahuwa and Dambadeniya with the marine wonders of Kalpitiya.',
    },
    geography: {
      si: 'කල්පිටිය කලපුව, හුදෙකලා කළුගල් පර්වත සහ පුළුල් පොල් වගා බිම්.',
      en: 'Coastal lagoons and coral reefs at Kalpitiya rising inland toward monolithic granite outcrops and coconut estates.',
    },
    culture: {
      si: 'මුතු වෙරළ සංස්කෘතිය, පැරණි ගල් ලෙන් විහාර සහ ශ්‍රී ලංකාවේ ඓතිහාසික රජවරුන්ගේ උරුමය.',
      en: 'Maritime communities, salt production, medieval royal chronicles, and traditional drum and dance guilds.',
    },
    highlights: {
      si: ['යාපහුව බලකොටුව', 'කල්පිටිය ඩොල්ෆින් නැරඹීම', 'ඇතුගල', 'දඹදෙණිය', 'පඬුවස්නුවර'],
      en: ['Yapahuwa Citadel', 'Kalpitiya Dolphin Watching', 'Ethugala Rock', 'Dambadeniya', 'Panduwasnuwara'],
    },
    svgPath:
      'M106,158 L134,174 L118,214 L138,246 L176,268 L172,318 L136,344 L96,338 L88,284 L92,216 Z',
    labelX: 126,
    labelY: 274,
    tintHex: '#E0F2FE',
    districts: [
      {
        id: 'kurunegala',
        provinceId: 'north-western',
        name: { si: 'කුරුණෑගල දිස්ත්‍රික්කය', en: 'Kurunegala District' },
        capital: { si: 'කුරුණෑගල', en: 'Kurunegala' },
        areaKm2: 4816,
        population: '1,735,000',
        mainCities: {
          si: ['කුරුණෑගල', 'කුලියාපිටිය', 'නාරම්මල', 'වාරියපොල', 'නිකවැරටිය'],
          en: ['Kurunegala', 'Kuliyapitiya', 'Narammala', 'Wariyapola', 'Nikaweratiya'],
        },
        attractions: {
          si: ['ඇතුගල (ඇත් රාජ පර්වතය)', 'යාපහුව ගල් පර්වතය', 'රම්බඩගල්ල බුදු පිළිමය'],
          en: ['Ethugala Elephant Rock', 'Yapahuwa Rock Fortress', 'Rambadagalla Monolithic Buddha'],
        },
        historicalSites: {
          si: ['යාපහුව රාජධානිය', 'දඹදෙණිය රාජධානිය', 'පඬුවස්නුවර', 'රිදී විහාරය'],
          en: ['Yapahuwa Kingdom', 'Dambadeniya Kingdom', 'Panduwasnuwara', 'Ridi Viharaya'],
        },
        culture: {
          si: 'සත්කෝරළයේ පෞරාණික චාරිත්‍ර, වන්නම් සහ හස්ත කර්මාන්ත.',
          en: 'Heritage of the historic Seven Korales, famed for Sinhala literary works and village artisans.',
        },
        geography: {
          si: 'සත්ව හැඩයන් ගත් කළුගල් පර්වත සමූහය සහ සශ්‍රීක පොල් වගාවන්.',
          en: 'Dramatic animal-shaped rock outcrops set amidst expansive coconut and paddy landscapes.',
        },
        coordinates: '7.4863° N, 80.3623° E',
      },
      {
        id: 'puttalam',
        provinceId: 'north-western',
        name: { si: 'පුත්තලම දිස්ත්‍රික්කය', en: 'Puttalam District' },
        capital: { si: 'පුත්තලම', en: 'Puttalam' },
        areaKm2: 3072,
        population: '845,000',
        mainCities: {
          si: ['පුත්තලම', 'හලාවත', 'වෙන්නප්පුව', 'කල්පිටිය', 'මාදම්පේ'],
          en: ['Puttalam', 'Chilaw', 'Wennappuwa', 'Kalpitiya', 'Madampe'],
        },
        attractions: {
          si: ['කල්පිටිය කලපුව', 'පරෙවි දූපත හා බාර් රීෆ්', 'ආනවිලුන්දාව තෙත්බිම'],
          en: ['Kalpitiya Lagoon', 'Bar Reef Marine Sanctuary', 'Anawilundawa Wetland'],
        },
        historicalSites: {
          si: ['මුන්නේශ්වරම් කෝවිල', 'තලවිල ශාන්ත ආනා දේවස්ථානය', 'කල්පිටිය ඕලන්ද කොටුව'],
          en: ['Munneswaram Kovil', 'St. Anne’s Shrine Thalawila', 'Kalpitiya Dutch Fort'],
        },
        culture: {
          si: 'ලුණු ලේවායන්, කරවල කර්මාන්තය, කයිට් සර්ෆින් සහ බහු ආගමික සංස්කෘතිය.',
          en: 'Vibrant coastal fishing, salt harvesting, kitesurfing, and multi-faith shrines along the west coast.',
        },
        geography: {
          si: 'බටහිර වෙරළ තීරය, වැලි කඳු, ලුණු ලේවායන් සහ කඩොලාන පරිසරය.',
          en: 'Sandy peninsulas, mangroves, barrier reefs, and Sri Lanka’s largest salt-producing lagoons.',
        },
        coordinates: '8.0362° N, 79.8283° E',
      },
    ],
  },
  {
    id: 'eastern',
    name: { si: 'නැගෙනහිර පළාත', en: 'Eastern Province' },
    capital: { si: 'ත්‍රිකුණාමලය', en: 'Trincomalee' },
    areaKm2: 9996,
    population: '1,772,000',
    climate: {
      si: 'වියළි වෙරළබඩ දේශගුණය — අප්‍රේල් සිට සැප්තැම්බර් දක්වා සංචාරයට හිතකරය',
      en: 'Sunny dry coastal climate peaking from April to September',
    },
    summary: {
      si: 'ලෝකයේ සුන්දරම ස්වභාවික වරායන්ගෙන් එකක් වන ත්‍රිකුණාමලය, අරුගම් බේ සර්ෆින් වෙරළ සහ සර්වආගමික සහජීවනයෙන් යුත් පළාතකි.',
      en: 'Stretching along golden sun-drenched beaches from Trincomalee’s deep natural harbor to the world-famous surf breaks of Arugam Bay.',
    },
    geography: {
      si: 'නීලවර්ණ වෙරළ තීරයන්, පුළුල් කලපු, ගල් ඔය ජලාශය සහ සශ්‍රීක වී ගොවිබිම්.',
      en: 'Long crescent beaches, serene lagoons, fertile rice basins, and the tranquil waters of the Gal Oya sanctuary.',
    },
    culture: {
      si: 'සිංහල, ද්‍රවිඩ සහ මුස්ලිම් ප්‍රජාවන්ගේ උත්සව, සාම්ප්‍රදායික කෝලම් සහ වෙරළබඩ කලා ශිල්ප.',
      en: 'A vibrant tri-ethnic tapestry of Sinhala, Tamil, and Muslim heritage, music, and coastal culinary traditions.',
    },
    highlights: {
      si: ['කෝනේශ්වරම් කෝවිල', 'නිලාවේලි වෙරළ', 'පරෙවි දූපත', 'පාසිකුඩා', 'අරුගම් බේ'],
      en: ['Koneswaram Temple', 'Nilaveli Beach', 'Pigeon Island', 'Pasikudah Bay', 'Arugam Bay'],
    },
    svgPath:
      'M250,152 L286,204 L322,268 L346,338 L352,402 L322,428 L294,404 L286,356 L262,310 L262,256 L274,202 Z',
    labelX: 306,
    labelY: 298,
    tintHex: '#93C5FD',
    districts: [
      {
        id: 'trincomalee',
        provinceId: 'eastern',
        name: { si: 'ත්‍රිකුණාමලය දිස්ත්‍රික්කය', en: 'Trincomalee District' },
        capital: { si: 'ත්‍රිකුණාමලය', en: 'Trincomalee' },
        areaKm2: 2727,
        population: '438,000',
        mainCities: {
          si: ['ත්‍රිකුණාමලය', 'කින්නියා', 'කන්තලේ', 'මුතූර්'],
          en: ['Trincomalee', 'Kinniya', 'Kantale', 'Muttur'],
        },
        attractions: {
          si: ['නිලාවේලි වෙරළ', 'පරෙවි දූපත ජාතික උද්‍යානය', 'කින්නියා උණුදිය ළිං', 'මාර්බල් වෙරළ'],
          en: ['Nilaveli Beach', 'Pigeon Island Marine Park', 'Kanniya Hot Springs', 'Marble Beach'],
        },
        historicalSites: {
          si: ['තිරුකෝනේශ්වරම් කෝවිල', 'ෆෙඩ්රික් බලකොටුව', 'වෙල්ගම් වෙහෙර', 'සේරුවාවිල රජමහා විහාරය'],
          en: ['Koneswaram Kovil', 'Fort Frederick', 'Velgam Vehera', 'Seruwila Mangala Raja Maha Viharaya'],
        },
        culture: {
          si: 'සියවස් ගණනාවක් පැරණි වරාය වෙළඳ ඉතිහාසය සහ නාවික සංස්කෘතිය.',
          en: 'Ancient maritime crossroads revered by Hindu, Buddhist, Muslim, and Christian pilgrims alike.',
        },
        geography: {
          si: 'ගැඹුරු ස්වභාවික වරාය, කොරල්පර සහ සන්සුන් ඊසානදිග වෙරළ.',
          en: 'One of the world’s finest natural deep-water harbors framed by reefs and sandy bays.',
        },
        coordinates: '8.5874° N, 81.2152° E',
      },
      {
        id: 'batticaloa',
        provinceId: 'eastern',
        name: { si: 'මඩකලපුව දිස්ත්‍රික්කය', en: 'Batticaloa District' },
        capital: { si: 'මඩකලපුව', en: 'Batticaloa' },
        areaKm2: 2854,
        population: '582,000',
        mainCities: {
          si: ['මඩකලපුව', 'කාත්තන්කුඩි', 'එරාවූර්', 'වාලච්චේන'],
          en: ['Batticaloa', 'Kattankudy', 'Eravur', 'Valachchenai'],
        },
        attractions: {
          si: ['පාසිකුඩා සහ කල්කුඩා වෙරළ', 'මඩකලපුව කලපුව', 'කල්ලඩි පාලම'],
          en: ['Pasikudah & Kalkudah Bays', 'Batticaloa Lagoon', 'Kallady Bridge'],
        },
        historicalSites: {
          si: ['මඩකලපුව ඕලන්ද කොටුව', 'මඩකලපුව ප්‍රදීපාගාරය', 'මන්මුනේ කෝවිල'],
          en: ['Batticaloa Dutch Fort', 'Batticaloa Lighthouse', 'Historic Lagoon Shrines'],
        },
        culture: {
          si: '“ගී ගයන මාළුවන්ගේ දේශය” ලෙස හැඳින්වෙන අතර හස්ත සළුපිළි හා නර්තන කලාවෙන් පොහොසත්ය.',
          en: 'Famed as the “Land of the Singing Fish”, noted for handloom textiles, lagoons, and poetry.',
        },
        geography: {
          si: 'දිගු වෙරළබඩ කලපු තුනකින් සහ නොගැඹුරු පාසිකුඩා මුහුදු තීරයෙන් සමන්විතය.',
          en: 'Characterized by three interconnected coastal lagoons and shallow, calm reef-protected bays.',
        },
        coordinates: '7.7310° N, 81.6747° E',
      },
      {
        id: 'ampara',
        provinceId: 'eastern',
        name: { si: 'අම්පාර දිස්ත්‍රික්කය', en: 'Ampara District' },
        capital: { si: 'අම්පාර', en: 'Ampara' },
        areaKm2: 4415,
        population: '752,000',
        mainCities: {
          si: ['අම්පාර', 'කල්මුනේ', 'අක්කරෙයිපත්තුව', 'පොතුවිල්', 'සම්මන්තුරේ'],
          en: ['Ampara', 'Kalmunai', 'Akkaraipattu', 'Pottuvil', 'Sammanthurai'],
        },
        attractions: {
          si: ['අරුගම් බේ', 'කුමන ජාතික උද්‍යානය', 'ගල් ඔය ජාතික උද්‍යානය', 'පොතුවිල් කලපුව'],
          en: ['Arugam Bay', 'Kumana National Park', 'Gal Oya National Park', 'Pottuvil Lagoon'],
        },
        historicalSites: {
          si: ['දීඝවාපි රජමහා විහාරය', 'මුහුදු මහා විහාරය', 'මඟුල් මහා විහාරය', 'බුද්ධංගල'],
          en: ['Deegawapi Stupa', 'Muhudu Maha Viharaya', 'Magul Maha Viharaya', 'Buddhangala'],
        },
        culture: {
          si: 'දිවයිනේ ප්‍රධාන වී නිෂ්පාදන කලාපයක් වන අතර බහු සංස්කෘතික ජන ජීවිතයකින් යුක්තය.',
          en: 'One of Sri Lanka’s primary rice bowls, uniting diverse coastal and farming traditions.',
        },
        geography: {
          si: 'වෙරළබඩ සර්ෆින් බොක්කවල්, විශාල ජලාශ (සේනානායක සමුද්‍රය) සහ වනජීවී උද්‍යාන.',
          en: 'Sweeping southeastern surf bays backed by Senanayake Samudraya and elephant-rich wetlands.',
        },
        coordinates: '7.2912° N, 81.6724° E',
      },
    ],
  },
  {
    id: 'central',
    name: { si: 'මධ්‍යම පළාත', en: 'Central Province' },
    capital: { si: 'මහනුවර', en: 'Kandy' },
    areaKm2: 5674,
    population: '2,812,000',
    climate: {
      si: 'සිසිල් කඳුකර දේශගුණය (12°C – 26°C)',
      en: 'Cool misty highland climate (12°C – 26°C)',
    },
    summary: {
      si: 'ශ්‍රී දළදා මාලිගාව, නකල්ස් කඳු වැටිය, ලෝක ප්‍රසිද්ධ සිලෝන් තේ වතු සහ පිදුරුතලාගල කන්ද පිහිටි සුන්දර කඳුකර පළාතයි.',
      en: 'The emerald heart of Sri Lanka, encompassing the sacred city of Kandy, mist-veiled tea estates, Horton Plains, and the towering Knuckles Range.',
    },
    geography: {
      si: 'ශ්‍රී ලංකාවේ උසම කඳු, දිය ඇලි සහ මහවැලි ඇතුළු ප්‍රධාන ගංගා ආරම්භ වන කඳුකරය.',
      en: 'Island’s highest mountain peaks, lush cloud forests, cascading waterfalls, and headwaters of major rivers.',
    },
    culture: {
      si: 'මහනුවර ඇසළ පෙරහැර, උඩරට නර්තනය, සාම්ප්‍රදායික පිත්තල, ලාක්ෂා හා දුම්බර පැදුරු කර්මාන්ත.',
      en: 'Custodian of the Esala Perahera, classical Kandyan dance, temple painting, brassware, and Dumbara weaving.',
    },
    highlights: {
      si: ['ශ්‍රී දළදා මාලිගාව', 'සීගිරිය', 'දඹුල්ල රජමහා විහාරය', 'හෝර්ටන් තැන්න', 'නුවරඑළිය'],
      en: ['Temple of the Tooth', 'Sigiriya Rock Fortress', 'Dambulla Cave Temple', 'Horton Plains', 'Nuwara Eliya'],
    },
    svgPath:
      'M176,268 L224,274 L262,256 L262,310 L236,356 L196,386 L172,364 L172,318 Z',
    labelX: 214,
    labelY: 326,
    tintHex: '#38BDF8',
    districts: [
      {
        id: 'kandy',
        provinceId: 'central',
        name: { si: 'මහනුවර දිස්ත්‍රික්කය', en: 'Kandy District' },
        capital: { si: 'මහනුවර', en: 'Kandy' },
        areaKm2: 1940,
        population: '1,495,000',
        mainCities: {
          si: ['මහනුවර', 'පේරාදෙණිය', 'ගම්පොළ', 'කටුගස්තොට', 'නාවලපිටිය'],
          en: ['Kandy', 'Peradeniya', 'Gampola', 'Katugastota', 'Nawalapitiya'],
        },
        attractions: {
          si: ['මහනුවර වැව', 'පේරාදෙණිය උද්භිද උද්‍යානය', 'උඩවත්තකැලේ', 'හන්තාන කඳු වැටිය'],
          en: ['Kandy Lake', 'Peradeniya Botanical Gardens', 'Udawattakele Sanctuary', 'Hanthana Range'],
        },
        historicalSites: {
          si: ['ශ්‍රී දළදා මාලිගාව', 'ලංකාතිලක විහාරය', 'ගඩලාදෙණිය', 'ඇම්බැක්කේ දේවාලය'],
          en: ['Sri Dalada Maligawa', 'Lankatilaka Viharaya', 'Gadaladeniya', 'Embekka Devalaya'],
        },
        culture: {
          si: 'අවසන් සිංහල රාජධානියේ උරුමය, ඇසළ පෙරහැර සහ උඩරට කලා ශිල්ප.',
          en: 'Seat of the last Kandyan Kingdom, celebrating the Esala Perahera and classical Sinhala arts.',
        },
        geography: {
          si: 'මහවැලි ගඟෙන් වටවූ සශ්‍රීක කඳුකර නිම්න සහ නකල්ස් රක්ෂිතය.',
          en: 'Picturesque mountain basin ringed by the Mahaweli River and the Knuckles Mountain Range.',
        },
        coordinates: '7.2906° N, 80.6337° E',
      },
      {
        id: 'matale',
        provinceId: 'central',
        name: { si: 'මාතලේ දිස්ත්‍රික්කය', en: 'Matale District' },
        capital: { si: 'මාතලේ', en: 'Matale' },
        areaKm2: 1993,
        population: '532,000',
        mainCities: {
          si: ['මාතලේ', 'දඹුල්ල', 'සීගිරිය', 'උකුවෙල', 'ගලේවෙල'],
          en: ['Matale', 'Dambulla', 'Sigiriya', 'Ukuwela', 'Galewela'],
        },
        attractions: {
          si: ['රිවර්ස්ටන්', 'සෙම්බුවත්ත වැව', 'කුළුබඩු උද්‍යාන', 'නකල්ස් කඳු'],
          en: ['Riverston Peak', 'Sembuwatta Lake', 'Matale Spice Gardens', 'Knuckles Peaks'],
        },
        historicalSites: {
          si: ['සීගිරිය සිංහගිරිය', 'දඹුල්ල රන්ගිරි ලෙන් විහාරය', 'අලුවිහාරය'],
          en: ['Sigiriya Lion Rock', 'Dambulla Cave Temple', 'Aluvihara Rock Temple'],
        },
        culture: {
          si: 'ත්‍රිපිටකය ග්‍රන්ථාරූඪ කළ පුදබිම, කුළුබඩු වගාව සහ ඓතිහාසික බිතුසිතුවම්.',
          en: 'Historic gateway to the Cultural Triangle, renowned for spice cultivation and Buddhist scripture heritage.',
        },
        geography: {
          si: 'තෙත් කඳුකරයේ සිට උතුරු වියළි තැනිතලා දක්වා විහිදෙන විවිධත්වයෙන් යුත් භූමිය.',
          en: 'Dramatic elevation shift from misty spice hills to the dry plains of Sigiriya and Dambulla.',
        },
        coordinates: '7.4675° N, 80.6234° E',
      },
      {
        id: 'nuwara-eliya',
        provinceId: 'central',
        name: { si: 'නුවරඑළිය දිස්ත්‍රික්කය', en: 'Nuwara Eliya District' },
        capital: { si: 'නුවරඑළිය', en: 'Nuwara Eliya' },
        areaKm2: 1741,
        population: '785,000',
        mainCities: {
          si: ['නුවරඑළිය', 'හැටන්', 'තලවාකැලේ', 'වලපනේ', 'නානුඔය'],
          en: ['Nuwara Eliya', 'Hatton', 'Talawakelle', 'Walapane', 'Nanu Oya'],
        },
        attractions: {
          si: ['හෝර්ටන් තැන්න', 'ග්‍රෙගරි වැව', 'ඩෙවෝන් සහ ශාන්ත ක්ලෙයාර් ඇලි', 'හග්ගල උද්‍යානය'],
          en: ['Horton Plains', 'Gregory Lake', 'Devon & St. Clair Falls', 'Hakgala Botanical Garden'],
        },
        historicalSites: {
          si: ['සීතා අම්මන් කෝවිල', 'පැරණි තේ කර්මාන්තශාලා', 'බ්‍රිතාන්‍ය යුගයේ ගොඩනැගිලි'],
          en: ['Seetha Amman Temple', 'Heritage Tea Factories', 'Hill-Station Colonial Landmarks'],
        },
        culture: {
          si: 'මලයගම් ද්‍රවිඩ තේ වතු ප්‍රජාවේ පොහොසත් සංස්කෘතිය සහ ලෝක ප්‍රකට උඩරට තේ උරුමය.',
          en: 'Ceylon tea craftsmanship and the rich heritage of the highland plantation communities.',
        },
        geography: {
          si: 'පිදුරුතලාගල (මීටර් 2,524), කඳුකර තණබිම් සහ සිසිල් මීදුමෙන් වැසුණු නිම්න.',
          en: 'Home to Pidurutalagala (2,524 m), Sri Lanka’s highest peak, rolling tea hills, and cloud plains.',
        },
        coordinates: '6.9497° N, 80.7891° E',
      },
    ],
  },
  {
    id: 'western',
    name: { si: 'බස්නාහිර පළාත', en: 'Western Province' },
    capital: { si: 'කොළඹ', en: 'Colombo' },
    areaKm2: 3684,
    population: '6,219,000',
    climate: {
      si: 'තෙත් නිවර්තන දේශගුණය — නිරිතදිග මෝසම',
      en: 'Warm humid tropical climate along the Indian Ocean',
    },
    summary: {
      si: 'ශ්‍රී ලංකාවේ ආර්ථික, පරිපාලන සහ වාණිජ කේන්ද්‍රස්ථානයයි. වාණිජ අගනුවර වන කොළඹ සහ නීතිමය අගනුවර වන ශ්‍රී ජයවර්ධනපුර කෝට්ටේ මෙහි පිහිටා ඇත.',
      en: 'The nation’s commercial, legislative, and cosmopolitan hub, housing both Colombo and the official capital, Sri Jayawardenepura Kotte.',
    },
    geography: {
      si: 'බටහිර වෙරළ තීරය, කැලණි හා කළු ගංගා, මීගමුව කලපුව සහ මුතුරාජවෙල තෙත්බිම.',
      en: 'Coastal plains intersected by the Kelani and Kalu rivers, Negombo Lagoon, and urban wetland sanctuaries.',
    },
    culture: {
      si: 'බහු-සංස්කෘතික නාගරික ජීවිතය, නවම් පෙරහැර, කැලණිය පුදබිම සහ නූතන කලා ක්ෂේත්‍රය.',
      en: 'Cosmopolitan blend of modern architecture, galleries, Kelaniya’s sacred traditions, and colonial heritage.',
    },
    highlights: {
      si: ['ගාලු මුවදොර', 'ගංගාරාමය', 'කැලණිය රජමහා විහාරය', 'ශ්‍රී ජයවර්ධනපුර පාර්ලිමේන්තුව', 'මීගමුව'],
      en: ['Galle Face Green', 'Gangaramaya Temple', 'Kelaniya Raja Maha Viharaya', 'Parliament Complex', 'Negombo Lagoon'],
    },
    svgPath:
      'M96,338 L136,344 L144,386 L154,432 L132,462 L106,442 L94,394 Z',
    labelX: 118,
    labelY: 398,
    tintHex: '#0EA5E9',
    districts: [
      {
        id: 'colombo',
        provinceId: 'western',
        name: { si: 'කොළඹ දිස්ත්‍රික්කය', en: 'Colombo District' },
        capital: { si: 'කොළඹ', en: 'Colombo' },
        areaKm2: 699,
        population: '2,475,000',
        mainCities: {
          si: ['කොළඹ', 'ශ්‍රී ජයවර්ධනපුර කෝට්ටේ', 'දෙහිවල', 'මොරටුව', 'මහරගම'],
          en: ['Colombo', 'Sri Jayawardenepura Kotte', 'Dehiwala', 'Moratuwa', 'Maharagama'],
        },
        attractions: {
          si: ['ගාලු මුවදොර', 'නෙළුම් කුළුණ', 'ජාතික කෞතුකාගාරය', 'විහාරමහාදේවි උද්‍යානය'],
          en: ['Galle Face Green', 'Lotus Tower', 'National Museum', 'Viharamahadevi Park'],
        },
        historicalSites: {
          si: ['කොටුව පැරණි ගොඩනැගිලි', 'ගංගාරාමය', 'නිදහස් චතුරස්‍රය', 'කෝට්ටේ රාජධානි නටබුන්'],
          en: ['Colombo Fort Heritage', 'Gangaramaya Temple', 'Independence Square', 'Kotte Ruins'],
        },
        culture: {
          si: 'දිවයිනේ සෑම ජන කොටසක්ම නියෝජනය වන විචිත්‍රවත් කලා, කෑමබීම සහ වෙළඳ සංස්කෘතිය.',
          en: 'A lively cosmopolitan capital mixing fine dining, theater, maritime history, and multi-faith festivals.',
        },
        geography: {
          si: 'බටහිර ඉන්දියන් සාගර වෙරළ, බේරේ වැව සහ කැලණි ගංගා මුවදොර.',
          en: 'Oceanfront metropolis laced with Beira Lake, historic canals, and urban bird sanctuaries.',
        },
        coordinates: '6.9271° N, 79.8612° E',
      },
      {
        id: 'gampaha',
        provinceId: 'western',
        name: { si: 'ගම්පහ දිස්ත්‍රික්කය', en: 'Gampaha District' },
        capital: { si: 'ගම්පහ', en: 'Gampaha' },
        areaKm2: 1387,
        population: '2,438,000',
        mainCities: {
          si: ['ගම්පහ', 'මීගමුව', 'කැලණිය', 'වත්තල', 'ජා-ඇළ'],
          en: ['Gampaha', 'Negombo', 'Kelaniya', 'Wattala', 'Ja-Ela'],
        },
        attractions: {
          si: ['මීගමුව වෙරළ හා කලපුව', 'හෙනරත්ගොඩ උද්භිද උද්‍යානය', 'මුතුරාජවෙල'],
          en: ['Negombo Beach & Lagoon', 'Henarathgoda Botanical Garden', 'Muthurajawela Marsh'],
        },
        historicalSites: {
          si: ['කැලණිය රජමහා විහාරය', 'ශාන්ත මරියා දේවස්ථානය', 'වාරණ ගල් ලෙන් විහාරය'],
          en: ['Kelaniya Raja Maha Viharaya', 'St. Mary’s Church', 'Warana Cave Temple'],
        },
        culture: {
          si: 'දුරුතු පෙරහැර, ධීවර කර්මාන්තය සහ ශ්‍රී ලංකාවේ ජාත්‍යන්තර ගුවන් තොටුපළ කේන්ද්‍රය.',
          en: 'Famed for the Duruthu Perahera, Negombo’s fishing fleets, and Bandaranayake International Airport.',
        },
        geography: {
          si: 'මුහුදුබඩ තැනිතලා, කලපු සහ ඵලදායි තෙත් කලාපීය උද්‍යාන.',
          en: 'Coastal lowlands stretching from Negombo Lagoon inland to lush rubber and spice gardens.',
        },
        coordinates: '7.0840° N, 80.0098° E',
      },
      {
        id: 'kalutara',
        provinceId: 'western',
        name: { si: 'කළුතර දිස්ත්‍රික්කය', en: 'Kalutara District' },
        capital: { si: 'කළුතර', en: 'Kalutara' },
        areaKm2: 1598,
        population: '1,306,000',
        mainCities: {
          si: ['කළුතර', 'පානදුර', 'බේරුවල', 'බෙන්තොට ආසන්න අලුත්ගම', 'හොරණ'],
          en: ['Kalutara', 'Panadura', 'Beruwala', 'Aluthgama', 'Horana'],
        },
        attractions: {
          si: ['කළුතර බෝධිය', 'බේරුවල රන්වැලි වෙරළ', 'බ්‍රීෆ් ගාර්ඩන්', 'කළු ගඟ'],
          en: ['Kalutara Bodhiya', 'Beruwala Golden Mile', 'Brief Garden', 'Kalu Ganga River'],
        },
        historicalSites: {
          si: ['රිච්මන්ඩ් කාසල්', 'කෙච්චිමලේ මුස්ලිම් පල්ලිය', 'පාහියංගල ආසන්න පෞරාණික ලෙන්'],
          en: ['Richmond Castle', 'Ketchimalai Mosque', 'Historic Coastal Trading Ports'],
        },
        culture: {
          si: 'මැංගුස් වගාව, ඓතිහාසික මැණික් වෙළඳාම සහ ශ්‍රී ලාංකික වාස්තු විද්‍යාත්මක උරුමය.',
          en: 'Renowned for mangosteen orchards, historic gem traders, and Geoffrey Bawa architectural estates.',
        },
        geography: {
          si: 'කළු ගඟ මුහුදට වැටෙන සුන්දර වෙරළබඩ දිස්ත්‍රික්කය.',
          en: 'River-laced coastal belt extending eastward into lush rubber hills and waterfalls.',
        },
        coordinates: '6.5854° N, 79.9607° E',
      },
    ],
  },
  {
    id: 'sabaragamuwa',
    name: { si: 'සබරගමුව පළාත', en: 'Sabaragamuwa Province' },
    capital: { si: 'රත්නපුර', en: 'Ratnapura' },
    areaKm2: 4968,
    population: '2,095,000',
    climate: {
      si: 'තෙත් කලාපය — වසර පුරා ඉහළ වර්ෂාපතනය',
      en: 'Lush wet-zone rainforest climate with abundant rainfall',
    },
    summary: {
      si: 'ලෝක ප්‍රසිද්ධ නිල් මැණික්වල නිජබිම වන රත්නපුරය, ශ්‍රී පාදස්ථානය, සිංහරාජ වනාන්තරය සහ උඩවලව ඇත් අතුරු සෙවණ මෙහි පිහිටා ඇත.',
      en: 'The gem capital of Sri Lanka, bridging prehistoric caves, Adam’s Peak (Sri Pada), Sinharaja Rainforest, and Udawalawe National Park.',
    },
    geography: {
      si: 'සිංහරාජ වැසි වනාන්තරය, ගැඹුරු ගංගා ද්‍රෝණි සහ උස් දිය ඇලි (බඹරකන්ද, බෝපත් ඇල්ල).',
      en: 'Verdant river valleys, rainforest ridges, dramatic waterfalls like Bopath Ella, and gem-bearing alluvial beds.',
    },
    culture: {
      si: 'සබරගමු නර්තන සම්ප්‍රදාය, සමන් දේවාල පෙරහැර, මැණික් කැණීම් හා කපන ශිල්පය.',
      en: 'Home to Sabaragamuwa dance, Maha Saman Devalaya pageants, and centuries-old gemology traditions.',
    },
    highlights: {
      si: ['ශ්‍රී පාදය', 'සිංහරාජ වනාන්තරය', 'බෝපත් ඇල්ල', 'පින්නවල', 'පාහියංගල'],
      en: ['Adam’s Peak (Sri Pada)', 'Sinharaja Forest', 'Bopath Ella', 'Pinnawala', 'Pahiyangala Cave'],
    },
    svgPath:
      'M136,344 L172,318 L172,364 L196,386 L206,438 L178,478 L154,432 L144,386 Z',
    labelX: 170,
    labelY: 416,
    tintHex: '#67E8F9',
    districts: [
      {
        id: 'ratnapura',
        provinceId: 'sabaragamuwa',
        name: { si: 'රත්නපුර දිස්ත්‍රික්කය', en: 'Ratnapura District' },
        capital: { si: 'රත්නපුර', en: 'Ratnapura' },
        areaKm2: 3275,
        population: '1,196,000',
        mainCities: {
          si: ['රත්නපුර', 'බලංගොඩ', 'ඇඹිලිපිටිය', 'පැල්මඩුල්ල', 'කුරුවිට'],
          en: ['Ratnapura', 'Balangoda', 'Embilipitiya', 'Pelmadulla', 'Kuruwita'],
        },
        attractions: {
          si: ['ශ්‍රී පාදස්ථානය', 'උඩවලව ජාතික උද්‍යානය', 'බෝපත් ඇල්ල', 'සිංහරාජ වනාන්තරය'],
          en: ['Adam’s Peak (Sri Pada)', 'Udawalawe National Park', 'Bopath Ella', 'Sinharaja Reserve'],
        },
        historicalSites: {
          si: ['සබරගමුව මහා සමන් දේවාලය', 'බටදොඹලෙන', 'මැණික් කෞතුකාගාරය'],
          en: ['Maha Saman Devalaya', 'Batadombalena Prehistoric Cave', 'National Gem Museum'],
        },
        culture: {
          si: '“රත්න නගරය” ලෙස ලොව පුරා ප්‍රකට වූ මැණික් සංස්කෘතිය සහ වාර්ෂික ශ්‍රී පාද වන්දනාව.',
          en: 'World-renowned sapphire mining and trading heritage paired with multi-faith Sri Pada pilgrimage.',
        },
        geography: {
          si: 'කළු ගඟ නිම්නය, බලංගොඩ සානුව සහ ජෛව විවිධත්වයෙන් ඉහළ වැසි වනාන්තර.',
          en: 'Mountain foothills rich in alluvial gems sloping toward fertile plains and tropical rainforest.',
        },
        coordinates: '6.6828° N, 80.3992° E',
      },
      {
        id: 'kegalle',
        provinceId: 'sabaragamuwa',
        name: { si: 'කෑගල්ල දිස්ත්‍රික්කය', en: 'Kegalle District' },
        capital: { si: 'කෑගල්ල', en: 'Kegalle' },
        areaKm2: 1693,
        population: '899,000',
        mainCities: {
          si: ['කෑගල්ල', 'මාවනැල්ල', 'වරකාපොල', 'රඹුක්කන', 'දැරණියගල'],
          en: ['Kegalle', 'Mawanella', 'Warakapola', 'Rambukkana', 'Deraniyagala'],
        },
        attractions: {
          si: ['පින්නවල අලි අනාථාගාරය', 'බතලේගල (බයිබල් රොක්)', 'අලගල්ල කඳු වැටිය'],
          en: ['Pinnawala Elephant Orphanage', 'Bathalegala (Bible Rock)', 'Alagalla Mountain'],
        },
        historicalSites: {
          si: ['දෙවනගල විහාරය', 'බෙලිලෙන ප්‍රාග් ඓතිහාසික ලෙන', 'සූරසරදියෙල් උතුවන්කන්ද'],
          en: ['Devanagala Temple', 'Belilena Prehistoric Cave', 'Uthuwankanda Rock'],
        },
        culture: {
          si: 'රබර් වගාව, කුළුබඩු ගෙවතු සහ සාම්ප්‍රදායික ගැමි වීර කතා උරුමය.',
          en: 'Spice gardens, rubber estates, and folklore woven into historic central-western trade routes.',
        },
        geography: {
          si: 'කොළඹ හා මහනුවර අතර පිහිටි සුන්දර කඳු, දිය ඇලි සහ රබර් වනාන්තර.',
          en: 'Scenic mid-country hills connecting the western plains to the central highlands.',
        },
        coordinates: '7.2513° N, 80.3464° E',
      },
    ],
  },
  {
    id: 'uva',
    name: { si: 'ඌව පළාත', en: 'Uva Province' },
    capital: { si: 'බදුල්ල', en: 'Badulla' },
    areaKm2: 8500,
    population: '1,394,000',
    climate: {
      si: 'කඳුකර සිසිල් කලාපයේ සිට වියළි සවානා කලාපය දක්වා',
      en: 'From cool misty mountain ridges to warm dry savanna plains',
    },
    summary: {
      si: 'ඇල්ල ආරුක්කු නවයේ පාලම, දුන්හිඳ හා දියලුම දිය ඇලි, මහියංගණය පුදබිම සහ ඌවේ ඉහළ තේ නිම්න වලින් සමන්විත චමත්කාරජනක පළාතයි.',
      en: 'Home to Ella’s iconic Nine Arch Bridge, Sri Lanka’s tallest waterfalls, sacred Mahiyanganaya, and the aromatic Uva tea valleys.',
    },
    geography: {
      si: 'බඹරකන්ද, දියලුම, නමුණුකුල කඳු වැටිය සහ ගල් ඔය/යාල ආසන්න වියළි වනාන්තර.',
      en: 'Sweeping mountain escarpments yielding to eastern wildlife corridors and rolling savanna hills.',
    },
    culture: {
      si: 'ආදිවාසී (වැදි) ජනතාවගේ උරුමය, කතරගම දේවාල වන්දනාව සහ ඌව වෙල්ලස්සේ විරුවන්ගේ ඉතිහාසය.',
      en: 'Indigenous Vedda heritage, the sacred Kataragama pilgrimage, and the historic pride of Uva Wellassa.',
    },
    highlights: {
      si: ['ඇල්ල ආරුක්කු නවයේ පාලම', 'දුන්හිඳ ඇල්ල', 'දියලුම ඇල්ල', 'කතරගම', 'මහියංගණය'],
      en: ['Nine Arch Bridge', 'Dunhinda Falls', 'Diyaluma Falls', 'Kataragama', 'Mahiyanganaya'],
    },
    svgPath:
      'M262,310 L286,356 L294,404 L322,428 L298,468 L242,468 L206,438 L196,386 L236,356 Z',
    labelX: 256,
    labelY: 412,
    tintHex: '#A5F3FC',
    districts: [
      {
        id: 'badulla',
        provinceId: 'uva',
        name: { si: 'බදුල්ල දිස්ත්‍රික්කය', en: 'Badulla District' },
        capital: { si: 'බදුල්ල', en: 'Badulla' },
        areaKm2: 2861,
        population: '891,000',
        mainCities: {
          si: ['බදුල්ල', 'ඇල්ල', 'බණ්ඩාරවෙල', 'හපුතලේ', 'මහියංගණය'],
          en: ['Badulla', 'Ella', 'Bandarawela', 'Haputale', 'Mahiyanganaya'],
        },
        attractions: {
          si: ['ආරුක්කු නවයේ පාලම', 'ලිප්ටන් සීට්', 'දුන්හිඳ හා දියලුම ඇලි', 'පුංචි සිරිපාදය'],
          en: ['Nine Arch Bridge', 'Lipton’s Seat', 'Dunhinda & Diyaluma Falls', 'Little Adam’s Peak'],
        },
        historicalSites: {
          si: ['මුතියංගණය රජමහා විහාරය', 'මහියංගණය ස්තූපය', 'බෝගොඩ පැරණි ලී පාලම'],
          en: ['Muthiyangana Temple', 'Mahiyanganaya Stupa', 'Bogoda Ancient Wooden Bridge'],
        },
        culture: {
          si: 'දඹාන ආදිවාසී සංස්කෘතිය, උඩරට දුම්රිය ගමන සහ ලෝක ප්‍රසිද්ධ ඌව තේ.',
          en: 'Indigenous Dambana Vedda traditions, scenic rail heritage, and world-famous aromatic Uva teas.',
        },
        geography: {
          si: 'නමුණුකුල කඳු වැටිය, ඇල්ල කපොල්ල සහ බඹරකන්ද දිය ඇල්ල (මීටර් 263).',
          en: 'Dramatic cloud-kissed ridges, Ella Gap, and Bambarakanda—Sri Lanka’s tallest waterfall (263 m).',
        },
        coordinates: '6.9934° N, 81.0550° E',
      },
      {
        id: 'monaragala',
        provinceId: 'uva',
        name: { si: 'මොණරාගල දිස්ත්‍රික්කය', en: 'Monaragala District' },
        capital: { si: 'මොණරාගල', en: 'Monaragala' },
        areaKm2: 5639,
        population: '503,000',
        mainCities: {
          si: ['මොණරාගල', 'වැල්ලවාය', 'කතරගම', 'බිබිල', 'බුත්තල'],
          en: ['Monaragala', 'Wellawaya', 'Kataragama', 'Bibile', 'Buttala'],
        },
        attractions: {
          si: ['යාල වනෝද්‍යානය (බ්ලොක් 3–5)', 'මරගල කන්ද', 'ගල් ඔය නිම්නය'],
          en: ['Yala National Park (North)', 'Maragala Mountain', 'Gal Oya Wildlife Corridors'],
        },
        historicalSites: {
          si: ['රුහුණු කතරගම දේවාලය', 'බුදුරුවගල', 'මාලිගාවිල බුදු පිළිමය', 'යුදගනාව'],
          en: ['Ruhunu Kataragama Shrine', 'Buduruwagala', 'Maligawila Buddha Statue', 'Yudaganawa'],
        },
        culture: {
          si: 'කතරගම පෙරහැර, බිබිලේ දොඩම් උරුමය සහ 1818 වෙල්ලස්ස නිදහස් අරගලයේ මතකයන්.',
          en: 'Annual Kataragama festival honoring deities revered by Buddhists, Hindus, Muslims, and Veddas.',
        },
        geography: {
          si: 'ශ්‍රී ලංකාවේ දෙවන විශාලතම දිස්ත්‍රික්කය — හුදෙකලා වනාන්තර හා කෘෂිකාර්මික බිම්.',
          en: 'Sri Lanka’s second-largest district, rich in ancient ruins, sugar/citrus farming, and wildlife habitats.',
        },
        coordinates: '6.8728° N, 81.3507° E',
      },
    ],
  },
  {
    id: 'southern',
    name: { si: 'දකුණු පළාත', en: 'Southern Province' },
    capital: { si: 'ගාල්ල', en: 'Galle' },
    areaKm2: 5544,
    population: '2,692,000',
    climate: {
      si: 'හිරු එළියෙන් පිරුණු නිවර්තන වෙරළබඩ දේශගුණය',
      en: 'Sun-drenched tropical Indian Ocean coastal climate',
    },
    summary: {
      si: 'ගාලු කොටුව, මිරිස්ස තල්මසුන් නැරඹීම, උණවටුන, හික්කඩුව, රුහුණු පුරවරය සහ යාල ජාතික උද්‍යානය පිහිටි සංචාරක පාරාදීසයයි.',
      en: 'Sri Lanka’s celebrated southern coast combining the UNESCO Galle Fort, whale watching at Mirissa, golden surfing bays, and Yala wildlife.',
    },
    geography: {
      si: 'රන්වන් වැලි වෙරළ, කොරල්පර, බුන්දල තෙත්බිම සහ කන්නෙලිය වැසි වනාන්තරය.',
      en: 'Golden crescent beaches, coral reefs, coastal wetlands at Bundala, and lowland rainforests at Kanneliya.',
    },
    culture: {
      si: 'පහතරට නර්තනය, අම්බලන්ගොඩ වෙස් මුහුණු, බීරළු රේන්ද, රිටිපන්න ධීවර කලාව සහ දක්ෂිණ ආගන්තුක සත්කාරය.',
      en: 'Low-country masked dances, Ambalangoda woodwork, Beeralu lace, stilt fishing, and cinnamon heritage.',
    },
    highlights: {
      si: ['ගාලු කොටුව', 'මිරිස්ස', 'උණවටුන', 'හික්කඩුව', 'යාල ජාතික උද්‍යානය'],
      en: ['Galle Fort', 'Mirissa', 'Unawatuna', 'Hikkaduwa', 'Yala National Park'],
    },
    svgPath:
      'M132,462 L154,432 L178,478 L206,438 L242,468 L298,468 L322,428 L314,478 L280,536 L232,576 L186,584 L150,564 L124,518 Z',
    labelX: 214,
    labelY: 528,
    tintHex: '#0284C7',
    districts: [
      {
        id: 'galle',
        provinceId: 'southern',
        name: { si: 'ගාල්ල දිස්ත්‍රික්කය', en: 'Galle District' },
        capital: { si: 'ගාල්ල', en: 'Galle' },
        areaKm2: 1652,
        population: '1,145,000',
        mainCities: {
          si: ['ගාල්ල', 'හික්කඩුව', 'අම්බලන්ගොඩ', 'බෙන්තොට', 'ඇල්පිටිය'],
          en: ['Galle', 'Hikkaduwa', 'Ambalangoda', 'Bentota', 'Elpitiya'],
        },
        attractions: {
          si: ['උණවටුන වෙරළ', 'හික්කඩුව කොරල්පර', 'මාදු ගඟ', 'කන්නෙලිය වනාන්තරය'],
          en: ['Unawatuna Beach', 'Hikkaduwa Coral Reef', 'Madu River Safari', 'Kanneliya Forest'],
        },
        historicalSites: {
          si: ['ගාලු ඕලන්ද කොටුව (UNESCO)', 'අම්බලන්ගොඩ වෙස් මුහුණු කෞතුකාගාරය', 'ගාලු ප්‍රදීපාගාරය'],
          en: ['Galle Dutch Fort (UNESCO)', 'Ambalangoda Mask Museum', 'Galle Lighthouse'],
        },
        culture: {
          si: 'වෙස් මුහුණු කලාව, කුරුඳු කර්මාන්තය, බීරළු රේන්ද සහ ජාත්‍යන්තර ගාලු සාහිත්‍ය උළෙල.',
          en: 'Traditional mask carving, world-famous Ceylon cinnamon, lace-making, and the Galle Literary Festival.',
        },
        geography: {
          si: 'කොරල්පර, මාදු ගඟ දූපත් සහ සුන්දර දකුණු වෙරළ තීරය.',
          en: 'Picturesque headland reefs, mangrove islands, and lowland tropical tea and cinnamon hills.',
        },
        coordinates: '6.0535° N, 80.2210° E',
      },
      {
        id: 'matara',
        provinceId: 'southern',
        name: { si: 'මාතර දිස්ත්‍රික්කය', en: 'Matara District' },
        capital: { si: 'මාතර', en: 'Matara' },
        areaKm2: 1283,
        population: '872,000',
        mainCities: {
          si: ['මාතර', 'වැලිගම', 'මිරිස්ස', 'දෙවිනුවර', 'දික්වැල්ල'],
          en: ['Matara', 'Weligama', 'Mirissa', 'Dondra', 'Dickwella'],
        },
        attractions: {
          si: ['මිරිස්ස තල්මසුන් නැරඹීම', 'වැලිගම සර්ෆින්', 'පොල්හේන වෙරළ', 'හුම්මානය'],
          en: ['Mirissa Whale Watching', 'Weligama Surfing', 'Polhena Beach', 'Hummanaya Blowhole'],
        },
        historicalSites: {
          si: ['තාරකා කොටුව', 'දෙවිනුවර උපුල්වන් දේවාලය', 'වැවුරුකන්නල', 'දෙවිනුවර ප්‍රදීපාගාරය'],
          en: ['Star Fort Matara', 'Dondra Head Shrine', 'Wewurukannala Viharaya', 'Dondra Lighthouse'],
        },
        culture: {
          si: 'මාතර සාහිත්‍ය සම්ප්‍රදාය, රිටිපන්න ධීවර කලාව සහ නිල්වලා ගඟ ආශ්‍රිත ගැමි උරුමය.',
          en: 'Celebrated Sinhala literary heritage, stilt fishing, and vibrant southern coastal festivals.',
        },
        geography: {
          si: 'ශ්‍රී ලංකාවේ දකුණුතම තුඩුව වන දෙවිනුවර සහ නිල්වලා ගං ද්‍රෝණිය.',
          en: 'Contains Dondra Head, Sri Lanka’s southernmost point, framed by deep blue whale corridors.',
        },
        coordinates: '5.9549° N, 80.5550° E',
      },
      {
        id: 'hambantota',
        provinceId: 'southern',
        name: { si: 'හම්බන්තොට දිස්ත්‍රික්කය', en: 'Hambantota District' },
        capital: { si: 'හම්බන්තොට', en: 'Hambantota' },
        areaKm2: 2609,
        population: '675,000',
        mainCities: {
          si: ['හම්බන්තොට', 'තංගල්ල', 'තිස්සමහාරාමය', 'අම්බලන්තොට', 'බෙලිඅත්ත'],
          en: ['Hambantota', 'Tangalle', 'Tissamaharama', 'Ambalantota', 'Beliatta'],
        },
        attractions: {
          si: ['යාල ජාතික උද්‍යානය', 'බුන්දල ජාතික උද්‍යානය', 'තංගල්ල වෙරළ', 'රැකව කැස්බෑ වෙරළ'],
          en: ['Yala National Park', 'Bundala National Park', 'Tangalle Bay', 'Rekawa Turtle Beach'],
        },
        historicalSites: {
          si: ['තිස්සමහාරාම රජමහා විහාරය', 'සිතුල්පව්ව', 'මුල්කිරිගල රජමහා විහාරය', 'මාගම'],
          en: ['Tissamaharama Viharaya', 'Sithulpawwa', 'Mulkirigala Rock Temple', 'Ancient Magama'],
        },
        culture: {
          si: 'රුහුණු රාජධානියේ පුරාවෘත්ත, මී කිරි සහ පැණි කර්මාන්තය සහ නවීන වරාය ආර්ථිකය.',
          en: 'Ancient Ruhuna royal heritage, curd-and-treacle craft, salt pans, and modern southern port development.',
        },
        geography: {
          si: 'වියළි ලුණු ලේවායන්, කුරුලු අභයභූමි, නිස්කලංක වෙරළ සහ දිවියන් බහුල වනෝද්‍යාන.',
          en: 'Coastal salt pans, wildlife-rich dry forests, turtle nesting beaches, and lagoons.',
        },
        coordinates: '6.1241° N, 81.1185° E',
      },
    ],
  },
];
