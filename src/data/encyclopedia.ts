import {
  CultureItem,
  EconomyItem,
  FoodItem,
  HistoryMilestone,
  LocalizedText,
  WildlifeItem,
} from '../types/srilanka';
import { ASSETS } from './assets';

export interface StatMetric {
  id: string;
  target: number;
  suffix: string;
  decimals?: number;
  label: LocalizedText;
  sublabel: LocalizedText;
}

export const KEY_STATS: StatMetric[] = [
  {
    id: 'population',
    target: 22.2,
    decimals: 1,
    suffix: 'M',
    label: { si: 'ජනගහනය', en: 'Population' },
    sublabel: { si: 'බහු-සංස්කෘතික ජාතියක්', en: 'Multi-ethnic nation' },
  },
  {
    id: 'area',
    target: 65610,
    suffix: ' km²',
    label: { si: 'භූමි ප්‍රමාණය', en: 'Land Area' },
    sublabel: { si: 'ඉන්දියන් සාගරයේ මුතු ඇටය', en: 'Pearl of the Indian Ocean' },
  },
  {
    id: 'provinces',
    target: 9,
    suffix: ' / 25',
    label: { si: 'පළාත් / දිස්ත්‍රික්ක', en: 'Provinces / Districts' },
    sublabel: { si: 'ප්‍රාදේශීය ලේකම් කොට්ඨාස 331', en: '331 Divisional Secretariats' },
  },
  {
    id: 'unesco',
    target: 8,
    suffix: '',
    label: { si: 'ලෝක උරුම ස්ථාන', en: 'UNESCO Sites' },
    sublabel: { si: 'සංස්කෘතික 6 හා ස්වභාවික 2', en: '6 cultural & 2 natural' },
  },
  {
    id: 'coastline',
    target: 1340,
    suffix: ' km',
    label: { si: 'වෙරළ තීරය', en: 'Coastline' },
    sublabel: { si: 'නීල සාගර වෙරළ හා කලපු', en: 'Golden bays & lagoons' },
  },
  {
    id: 'history',
    target: 2500,
    suffix: '+',
    label: { si: 'වසරක ලිඛිත ඉතිහාසය', en: 'Years of History' },
    sublabel: { si: 'මහාවංශය හා රජරට ශිෂ්ටාචාරය', en: 'Recorded chronicle heritage' },
  },
];

export interface NationalIdentityItem {
  id: string;
  label: LocalizedText;
  value: LocalizedText;
  detail: LocalizedText;
}

export const NATIONAL_IDENTITY: NationalIdentityItem[] = [
  {
    id: 'official-name',
    label: { si: 'නිල නාමය', en: 'Official Name' },
    value: { si: 'ශ්‍රී ලංකා ප්‍රජාතාන්ත්‍රික සමාජවාදී ජනරජය', en: 'Democratic Socialist Republic of Sri Lanka' },
    detail: { si: 'පෙර හැඳින්වූයේ ලංකාව (Ceylon) යනුවෙනි', en: 'Known historically as Ceylon, Serendib, and Taprobane' },
  },
  {
    id: 'capitals',
    label: { si: 'අගනුවරවල්', en: 'Capital Cities' },
    value: { si: 'ශ්‍රී ජයවර්ධනපුර කෝට්ටේ / කොළඹ', en: 'Sri Jayawardenepura Kotte / Colombo' },
    detail: { si: 'නීතිමය හා පරිපාලන අගනුවර කෝට්ටේ; වාණිජ අගනුවර කොළඹ', en: 'Legislative/administrative capital: Kotte; commercial hub: Colombo' },
  },
  {
    id: 'languages',
    label: { si: 'භාෂා', en: 'Official Languages' },
    value: { si: 'සිංහල, ද්‍රවිඩ', en: 'Sinhala & Tamil' },
    detail: { si: 'ඉංග්‍රීසි සම්බන්ධීකරණ (Link) භාෂාව ලෙස භාවිතා වේ', en: 'English serves as the official link language nationwide' },
  },
  {
    id: 'currency',
    label: { si: 'මුදල් ඒකකය', en: 'Currency' },
    value: { si: 'ශ්‍රී ලංකා රුපියල (LKR)', en: 'Sri Lankan Rupee (LKR / Rs.)' },
    detail: { si: 'ශ්‍රී ලංකා මහ බැංකුව මගින් නිකුත් කෙරේ', en: 'Issued and regulated by the Central Bank of Sri Lanka' },
  },
  {
    id: 'anthem',
    label: { si: 'ජාතික ගීය', en: 'National Anthem' },
    value: { si: 'ශ්‍රී ලංකා මාතා (නමෝ නමෝ මාතා)', en: 'Sri Lanka Matha' },
    detail: { si: 'රචනය හා සංගීතය: ආනන්ද සමරකෝන් (1940)', en: 'Composed by Ananda Samarakoon (adopted 1951)' },
  },
  {
    id: 'flower',
    label: { si: 'ජාතික පුෂ්පය', en: 'National Flower' },
    value: { si: 'නිල් මානෙල් (Nymphaea nouchali)', en: 'Blue Water Lily (Nil Manel)' },
    detail: { si: 'සත්‍යය, පාරිශුද්ධත්වය හා සාමය සංකේතවත් කරයි', en: 'Symbolizes purity, truth, and spiritual discipline' },
  },
  {
    id: 'tree',
    label: { si: 'ජාතික වෘක්ෂය', en: 'National Tree' },
    value: { si: 'නා ගස (Mesua ferrea)', en: 'Ceylon Ironwood (Na)' },
    detail: { si: 'ශක්තිමත්භාවය හා ඓතිහාසික ආගමික ගෞරවය සංකේතවත් කරයි', en: 'Revered for strength, resilience, and sacred heritage' },
  },
  {
    id: 'bird',
    label: { si: 'ජාතික පක්ෂියා', en: 'National Bird' },
    value: { si: 'වළි කුකුළා (Gallus lafayettii)', en: 'Sri Lankan Junglefowl' },
    detail: { si: 'ශ්‍රී ලංකාවට පමණක් ආවේණික වර්ණවත් පක්ෂියෙකි', en: 'Vibrant endemic pheasant found solely on the island' },
  },
  {
    id: 'animal',
    label: { si: 'ජාතික සත්වයා', en: 'National Animal' },
    value: { si: 'දඬුලේනා (Ratufa macroura)', en: 'Sri Lankan Giant Squirrel' },
    detail: { si: 'අලි ඇතුන් ශ්‍රී ලංකාවේ ජාතික උරුම සංකේතයක් ලෙස ද සැලකේ', en: 'Official national mammal; the elephant is a revered national heritage icon' },
  },
  {
    id: 'coordinates',
    label: { si: 'භූගෝලීය පිහිටීම', en: 'Geography & Location' },
    value: { si: '7.8731° N, 80.7718° E (UTC +5:30)', en: '7.8731° N, 80.7718° E (UTC +5:30)' },
    detail: { si: 'පෝක් සමුද්‍ර සන්ධියෙන් ඉන්දියාවෙන් වෙන් වූ ඉන්දියන් සාගර දිවයින', en: 'South Asian island separated from India by the Palk Strait' },
  },
];

export const HISTORY_MILESTONES: HistoryMilestone[] = [
  {
    id: 'ancient-civilization',
    period: '38,000 BCE – 377 BCE',
    group: 'ancient',
    title: { si: 'ප්‍රාග් ඓතිහාසික හා පුරාණ ශිෂ්ටාචාරය', en: 'Prehistoric & Ancient Civilization' },
    subtitle: { si: 'බලංගොඩ මානවයා සහ විජය කුමරුගේ ආගමනය', en: 'Balangoda Man to the arrival of Prince Vijaya' },
    summary: {
      si: 'බටදොඹලෙන, පාහියංගල වැනි ලෙන් වලින් වසර 38,000කට පෙර මානව ජනාවාස තහවුරු වී ඇති අතර ක්‍රි.පූ. 543 දී විජය කුමරුගේ ආගමනයත් සමඟ ලිඛිත ඉතිහාසය ඇරඹේ.',
      en: 'Archaeology from Pahiyangala and Batadombalena dates human settlement to ~38,000 years ago; chronicles begin with Prince Vijaya around 543 BCE.',
    },
    details: {
      si: 'මෙසොලිතික යුගයේ බලංගොඩ මානවයා ගල් ආයුධ නිර්මාණය, ගිනි භාවිතය සහ මූලික කෘෂිකාර්මික හැසිරීම් දැක්වීය. පසුව උතුරු ඉන්දියානු සංක්‍රමණ හා දේශීය ජනාවාස එක්ව තම්බපණ්ණි රාජධානිය බිහි විය.',
      en: 'Sri Lanka’s prehistoric ancestors mastered microlithic tools and coastal trade. By the Iron Age, megalithic sites like Ibbankatuwa flourished, laying foundations for the early Tambapanni kingdom.',
    },
    keyHighlights: {
      si: ['පාහියංගල සහ බටදොඹලෙන ලෙන්', 'ඉබ්බන්කටුව සුසාන භූමිය', 'ක්‍රි.පූ. 543 තම්බපණ්ණිය'],
      en: ['Pahiyangala & Batadombalena caves', 'Ibbankatuwa megalithic burial site', 'Tambapanni Kingdom (543 BCE)'],
    },
    location: { si: 'රත්නපුර / මන්නාරම', en: 'Ratnapura & Mannar' },
  },
  {
    id: 'anuradhapura-kingdom',
    period: '377 BCE – 1017 CE',
    group: 'ancient',
    title: { si: 'අනුරාධපුර රාජධානිය', en: 'Anuradhapura Kingdom' },
    subtitle: { si: 'ශ්‍රී ලංකාවේ ප්‍රථම සහ දීර්ඝතම රාජධානිය', en: 'First and longest-standing capital of Lanka' },
    summary: {
      si: 'පණ්ඩුකාභය රජු විසින් ආරම්භ කළ අනුරාධපුරය, වසර 1,400කට ආසන්න කාලයක් රාජ්‍යත්වය, බුදු දහම සහ මහා වාරි ශිෂ්ටාචාරය ගොඩනැගීය.',
      en: 'Founded by King Pandukabhaya, Anuradhapura thrived for nearly 1,400 years as a luminous center of Theravada Buddhism and hydraulic civilization.',
    },
    details: {
      si: 'ක්‍රි.පූ. 3 වන සියවසේ මහින්ද හිමියන්ගේ ආගමනය (මහින්දාගමනය) සමඟ බුදු දහම රාජ්‍ය ආගම බවට පත් විය. දුටුගැමුණු, වළගම්බා, ධාතුසේන වැනි ශ්‍රේෂ්ඨ රජවරුන් අතින් රුවන්වැලිසෑය, ජේතවනාරාමය හා සීගිරිය බිහි විය.',
      en: 'Following Arahat Mahinda’s arrival in the 3rd century BCE, monarchs built colossal stupas (Jetavanaramaya was among the tallest ancient brick structures in the world), monastic universities, and vast irrigation tanks.',
    },
    keyHighlights: {
      si: ['මහින්දාගමනය (ක්‍රි.පූ. 247)', 'ජය ශ්‍රී මහා බෝධි රෝපණය', 'රුවන්වැලිසෑය හා ජේතවනාරාමය', 'සීගිරිය (ක්‍රි.ව. 477)'],
      en: ['Introduction of Buddhism (3rd c. BCE)', 'Jaya Sri Maha Bodhi planted', 'Ruwanwelisaya & Jetavanaramaya', 'Sigiriya citadel (5th c. CE)'],
    },
    location: { si: 'අනුරාධපුරය', en: 'Anuradhapura' },
  },
  {
    id: 'ancient-irrigation',
    period: '4th c. BCE – 12th c. CE',
    group: 'ancient',
    title: { si: 'පුරාණ වාරි ශිෂ්ටාචාරය', en: 'Ancient Irrigation Systems' },
    subtitle: { si: 'බිසෝකොටුව සහ මහා ජලාශ තාක්ෂණය', en: 'Bisokotuwa sluice gates & cascading tank networks' },
    summary: {
      si: '“එල්ලංගා” වැව් පද්ධති සහ බිසෝකොටුව නම් පීඩන පාලක දොරටු මගින් වියළි කලාපය සශ්‍රීක වී නිෂ්පාදන බිමක් බවට පත් කළේය.',
      en: 'Ingenious cascading tanks (Ellanga systems) and stone sluice valves (Bisokotuwa) turned the dry zone into the granary of the East.',
    },
    details: {
      si: 'යෝධ ඇළ (මීටර 87ක දිග, කිලෝමීටරයකට සෙන්ටිමීටර් 10–20ක සියුම් බෑවුම), කලා වැව, මින්නේරිය සහ පරාක්‍රම සමුද්‍රය ලෝක ඉංජිනේරු ඉතිහාසය මවිත කරවයි.',
      en: 'The 87-km Yodha Ela (Jaya Ganga) canal maintained an astonishing gradient of ~10–20 cm per kilometer, feeding Anuradhapura’s city reservoirs from Kala Wewa with gravity alone.',
    },
    keyHighlights: {
      si: ['බිසෝකොටුව ජල තාක්ෂණය', 'යෝධ ඇළ (ජය ගඟ)', 'පරාක්‍රම සමුද්‍රය සහ කලා වැව'],
      en: ['Bisokotuwa valve-pit engineering', '87 km Yodha Ela canal', 'Parakrama Samudra & Kala Wewa'],
    },
    location: { si: 'රජරට කලාපය', en: 'Rajarata Region' },
  },
  {
    id: 'ancient-architecture',
    period: '3rd c. BCE – 18th c. CE',
    group: 'ancient',
    title: { si: 'පුරාණ විහාර සහ වාස්තු විද්‍යාව', en: 'Ancient Temples & Architecture' },
    subtitle: { si: 'දාගැබ්, වටදාගෙවල්, සඳකඩපහණ සහ බිතුසිතුවම්', en: 'Stupas, vatadages, moonstones & frescoes' },
    summary: {
      si: 'අනුරාධපුරයේ සිට මහනුවර දක්වා ගොඩනැගුණු ගඩොල් හා ගල් නිර්මාණ, සිංහල කලා ශිල්පීන්ගේ සියුම් ප්‍රතිභාව ප්‍රදර්ශනය කරයි.',
      en: 'Architectural traditions evolved from monumental hemispherical stupas to intricately carved timber shrines, lotus pillars, and drip-ledge caves.',
    },
    details: {
      si: 'මුරගල්, සඳකඩපහණ, කොරවක්ගල්, ලෝවාමහාපාය, පොළොන්නරුව වටදාගෙය සහ ඇම්බැක්කේ ලී කැටයම් ශ්‍රී ලාංකික වාස්තු විද්‍යාවේ අද්විතීය අනන්‍යතාවයයි.',
      en: 'Iconic forms include concentric carved moonstones (Sandakada Pahana), guardstones (Muragala), circular relic shrines (Vatadage), and Kandy’s masterwood carvings at Embekka Devalaya.',
    },
    keyHighlights: {
      si: ['සඳකඩපහණ සහ මුරගල්', 'වටදාගෙවල් (මැදිරිගිරිය/පොළොන්නරුව)', 'ඇම්බැක්කේ ලී කැටයම්'],
      en: ['Sandakada Pahana moonstones', 'Circular Vatadage sanctuaries', 'Embekka intricate timber carvings'],
    },
    location: { si: 'දිවයින පුරා', en: 'Island-wide' },
  },
  {
    id: 'polonnaruwa-kingdom',
    period: '1056 – 1236 CE',
    group: 'medieval',
    title: { si: 'පොළොන්නරුව රාජධානිය', en: 'Polonnaruwa Kingdom' },
    subtitle: { si: 'දෙවන අගනුවර සහ සමෘද්ධිමත් ස්වර්ණමය යුගය', en: 'Second capital & golden age of irrigation' },
    summary: {
      si: 'පළමු විජයබාහු රජු විසින් චෝල පාලනයෙන් දිවයින නිදහස් කරගත් පසු පොළොන්නරුව මහා පරාක්‍රමබාහු හා නිශ්ශංකමල්ල රජවරුන් යටතේ උච්චතම තලයට ළඟා විය.',
      en: 'Reclaimed by King Vijayabahu I, Polonnaruwa blossomed under King Parakramabahu I as a cosmopolitan medieval capital famed across South Asia.',
    },
    details: {
      si: 'පරාක්‍රම සමුද්‍රය ඉදිකිරීම, සාහිත්‍යයේ නවෝදය, සහ ගල් විහාරය වැනි ලෝක ප්‍රසිද්ධ ගල් මූර්ති නිර්මාණ මෙම යුගයේ අමරණීය උරුමයන්ය.',
      en: 'Parakramabahu unified the island, codified Buddhist monastic unity, commissioned the vast Parakrama Samudra, and built the luminous Gal Vihara rock temple.',
    },
    keyHighlights: {
      si: ['පළමු විජයබාහු සහ මහා පරාක්‍රමබාහු', 'ගල් විහාරය හා ලංකාතිලකය', 'නිශ්ශංක ලතා මණ්ඩපය'],
      en: ['Kings Vijayabahu I & Parakramabahu I', 'Gal Vihara sculptures', 'Nissanka Lata Mandapaya'],
    },
    location: { si: 'පොළොන්නරුව', en: 'Polonnaruwa' },
  },
  {
    id: 'dambadeniya-kingdom',
    period: '1220 – 1345 CE',
    group: 'medieval',
    title: { si: 'දඹදෙණිය රාජධානිය', en: 'Dambadeniya Kingdom' },
    subtitle: { si: 'සිංහල සාහිත්‍යයේ හා අධ්‍යාපනයේ පුනරුදය', en: 'Renaissance of Sinhala classical literature' },
    summary: {
      si: 'මාඝගේ ආක්‍රමණවලින් පසු තෙවන විජයබාහු රජු විසින් දඹදෙණිය ආරක්ෂිත පර්වත අගනුවර ලෙස තෝරා ගන්නා ලදී.',
      en: 'Established by King Vijayabahu III on a defensible rock outcrop, Dambadeniya sparked a celebrated flowering of classical Sinhala prose and poetry.',
    },
    details: {
      si: 'දෙවන පරාක්‍රමබාහු රජතුමා “කව්සිළුමිණ” මහා කාව්‍යය රචනා කළ අතර සද්ධර්ම රත්නාවලිය හා පූජාවලිය වැනි අගනා ග්‍රන්ථ මෙම යුගයේ බිහි විය.',
      en: 'King Parakramabahu II authored the poetic masterpiece Kavsilumina, while timeless prose works such as Saddharmaratnavaliya and Pujavaliya emerged.',
    },
    keyHighlights: {
      si: ['කව්සිළුමිණ හා පූජාවලිය', 'දළදා වහන්සේගේ ආරක්ෂාව', 'බෙලිගල පුදබිම'],
      en: ['Kavsilumina & Pujavaliya', 'Safeguarding the Tooth Relic', 'Dambadeniya monastery murals'],
    },
    location: { si: 'කුරුණෑගල දිස්ත්‍රික්කය', en: 'Kurunegala District' },
  },
  {
    id: 'yapahuwa-kingdom',
    period: '1273 – 1284 CE',
    group: 'medieval',
    title: { si: 'යාපහුව රාජධානිය', en: 'Yapahuwa Kingdom' },
    subtitle: { si: 'විශිෂ්ට සිංහ පියගැට පෙළ සහිත බලකොටුව', en: 'Fortress citadel famous for its lion staircase' },
    summary: {
      si: 'පළමු බුවනෙකබාහු රජු විසින් සියවසකට පමණ ආසන්න කෙටි කලකට අගනුවර කරගත් යාපහුව, විශිෂ්ට ශිලාමය පියගැට පෙළ සඳහා ප්‍රසිද්ධය.',
      en: 'Briefly capital under King Bhuvanaikabahu I, Yapahuwa crowns a sheer granite rock reached by an ornate monumental stone staircase.',
    },
    details: {
      si: 'මෙහි පිහිටි යාපහුව සිංහ මූර්ති හා කැටයම් පියගැට පෙළ ශ්‍රී ලංකාවේ මධ්‍යකාලීන ශිල්පීය හැකියාවේ සුවිශේෂී සංකේතයකි (රු. 10 මුදල් නෝට්ටුවේ ද දිස්වේ).',
      en: 'Its steep carved stairway flanked by mythical lions and dancers remains one of Sri Lanka’s most photographed medieval landmarks.',
    },
    keyHighlights: {
      si: ['යාපහුව සිංහ පියගැට පෙළ', 'පළමු බුවනෙකබාහු රජු', 'ද්විත්ව දිය අගල හා පවුර'],
      en: ['Ornate carved lion stairway', 'King Bhuvanaikabahu I', 'Concentric moat fortifications'],
    },
    location: { si: 'කුරුණෑගල දිස්ත්‍රික්කය', en: 'Kurunegala District' },
  },
  {
    id: 'kotte-kingdom',
    period: '1412 – 1597 CE',
    group: 'medieval',
    title: { si: 'කෝට්ටේ රාජධානිය', en: 'Kotte Kingdom' },
    subtitle: { si: 'සන්දේශ කාව්‍ය යුගය සහ හයවන පරාක්‍රමබාහු', en: 'Unification under Parakramabahu VI & Sandesha poetry' },
    summary: {
      si: 'හයවන පරාක්‍රමබාහු රජු (1412–1467) සමස්ත දිවයිනම යළි එක්සේසත් කළ අතර සන්දේශ කාව්‍ය සම්ප්‍රදාය හා අධ්‍යාපන පිරිවෙන් සමෘද්ධිමත් විය.',
      en: 'Under King Parakramabahu VI, Kotte briefly achieved the last unification of the entire island, sparking a golden age of Sandesha messenger poetry.',
    },
    details: {
      si: 'තොටගමුවේ ශ්‍රී රාහුල හිමියන්ගේ පිරිවෙන් අධ්‍යාපනය, සැළලිහිණි, ගිරා සහ හංස සන්දේශ කාව්‍ය කෝට්ටේ යුගයේ අද්විතීය සංස්කෘතික සලකුණු වේ.',
      en: 'Centered on the marshy fortress of Sri Jayawardenepura (now the modern legislative capital), Kotte patronized eminent monastic academies led by Ven. Totagamuwa Sri Rahula.',
    },
    keyHighlights: {
      si: ['හයවන පරාක්‍රමබාහු රජු', 'සැළලිහිණි සන්දේශය', 'තොටගමුවේ විජයබා පිරිවෙන'],
      en: ['Last full unification of the island', 'Salalihini Sandesha masterpiece', 'Vijayaba Pirivena scholarship'],
    },
    location: { si: 'ශ්‍රී ජයවර්ධනපුර කෝට්ටේ', en: 'Sri Jayawardenepura Kotte' },
  },
  {
    id: 'kandy-kingdom',
    period: '1469 – 1815 CE',
    group: 'medieval',
    title: { si: 'මහනුවර රාජධානිය', en: 'Kingdom of Kandy' },
    subtitle: { si: 'අවසන් සිංහල රාජධානිය සහ කන්ද උඩරට උරුමය', en: 'Last independent royal kingdom until 1815' },
    summary: {
      si: 'විදේශ බලවේගයන්ට එරෙහිව වසර 300කට අධික කාලයක් ස්වාධීනත්වය රැකගත් මහනුවර, උඩරට කලා ශිල්ප සහ දළදා සංස්කෘතිය ආරක්ෂා කළේය.',
      en: 'Protected by rugged mountain passes, Kandy resisted Portuguese and Dutch campaigns for three centuries until the Kandyan Convention of 1815.',
    },
    details: {
      si: 'සේනාසම්මත වික්‍රමබාහු, පළමු විමලධර්මසූරිය සහ රාජසිංහ රජවරුන් මහනුවර සංස්කෘතියට නායකත්වය දුන් අතර කීර්ති ශ්‍රී රාජසිංහ රජු දළදා පෙරහැරේ වත්මන් ස්වරූපය ස්ථාපිත කළේය.',
      en: 'Kings Vimaladharmasuriya I, Rajasinghe II, and Kirti Sri Rajasinghe fortified Buddhist scholarship and shaped the grand Esala Perahera pageant.',
    },
    keyHighlights: {
      si: ['ශ්‍රී දළදා මාලිගාව', 'වැලිවිට ශ්‍රී සරණංකර සංඝරාජ හිමි', '1815 උඩරට ගිවිසුම'],
      en: ['Sacred Temple of the Tooth', 'Revival of monastic ordination', '1815 Kandyan Convention'],
    },
    location: { si: 'මහනුවර', en: 'Kandy' },
  },
  {
    id: 'portuguese-period',
    period: '1505 – 1658',
    group: 'colonial',
    title: { si: 'පෘතුගීසි යුගය', en: 'Arrival of the Portuguese' },
    subtitle: { si: 'යුරෝපීය සම්බන්ධතා සහ කුරුඳු වෙළඳාම', en: 'First European contact & coastal spice trade' },
    summary: {
      si: '1505 දී ලොරෙන්සෝ ද අල්මේදා කොළඹට පැමිණීමත් සමඟ මුහුදුබඩ පළාත්වල පෘතුගීසි බලපෑම සහ කතෝලික ධර්මය ව්‍යාප්ත විය.',
      en: 'Beginning with Lourenço de Almeida’s arrival in 1505, Portugal gained control of coastal kingdoms driven by Sri Lanka’s prized cinnamon.',
    },
    details: {
      si: 'මෙම යුගයේ සංස්කෘතික හුවමාරුවෙන් රෝමානු කතෝලික සම්ප්‍රදාය, වචන මාලාව, සංගීතය (බයිලා) සහ වෙරළබඩ බලකොටු ඉදිකිරීම ආරම්භ විය.',
      en: 'Their 150-year presence introduced Roman Catholicism, early forts at Colombo and Galle, enduring loanwords in Sinhala and Tamil, and coastal musical roots.',
    },
    keyHighlights: {
      si: ['1505 කොළඹ ආගමනය', 'මුහුදුබඩ කුරුඳු වෙළඳාම', 'ගාලු හා කොළඹ බලකොටු'],
      en: ['First arrival in Colombo (1505)', 'Cinnamon trade monopoly', 'Early coastal fortifications'],
    },
    location: { si: 'බටහිර හා දකුණු වෙරළ', en: 'Western & Southern Coast' },
  },
  {
    id: 'dutch-period',
    period: '1658 – 1796',
    group: 'colonial',
    title: { si: 'ඕලන්ද යුගය', en: 'Dutch Colonial Period' },
    subtitle: { si: 'ඇළ මාර්ග, බලකොටු සහ රෝම-ලන්දේසි නීතිය', en: 'Canals, coral forts & Roman-Dutch law' },
    summary: {
      si: 'මහනුවර රජුගේ සහාය ඇතිව පෘතුගීසීන් පරාජය කළ ලන්දේසි පෙරදිග ඉන්දියා වෙළඳ සමාගම (VOC), වෙරළබඩ නීති හා වාස්තු විද්‍යාව හැඩගැස්වීය.',
      en: 'After expelling the Portuguese, the Dutch VOC built grand forts (Galle, Jaffna, Matara), transport canals, and introduced Roman-Dutch law.',
    },
    details: {
      si: 'හැමිල්ටන් ඇළ, ගාලු කොටුවේ පැරණි වීදි, පැරණි රෙපරමාදු දේවස්ථාන සහ අදටත් ක්‍රියාත්මක රෝම-ලන්දේසි සිවිල් නීති පද්ධතිය ඔවුන්ගේ ප්‍රධාන උරුමයන්ය.',
      en: 'Their legacy endures in Galle’s UNESCO ramparts, coastal canal networks, Dutch Burgher heritage, and Sri Lanka’s civil legal framework.',
    },
    keyHighlights: {
      si: ['ගාලු කොටුව පුළුල් කිරීම', 'රෝම-ලන්දේසි නීති පද්ධතිය', 'වෙරළබඩ ඇළ මාර්ග'],
      en: ['Fortification of Galle & Jaffna', 'Roman-Dutch legal foundation', 'Coastal canal engineering'],
    },
    location: { si: 'ගාල්ල / කොළඹ / යාපනය', en: 'Galle, Colombo & Jaffna' },
  },
  {
    id: 'british-period',
    period: '1796 – 1948',
    group: 'colonial',
    title: { si: 'බ්‍රිතාන්‍ය යුගය', en: 'British Colonial Period' },
    subtitle: { si: 'එක්සත් පාලනය, තේ වගාව සහ දුම්රිය ජාලය', en: 'Island-wide rule, Ceylon tea & railways' },
    summary: {
      si: '1815 උඩරට ගිවිසුමෙන් සමස්ත දිවයිනම බ්‍රිතාන්‍ය පාලනයට නතු වූ අතර, වැවිලි ආර්ථිකය, දුම්රිය මාර්ග සහ නූතන පරිපාලනය බිහි විය.',
      en: 'Following the 1815 Kandyan Convention, British administration unified the island, building highland railways, roads, schools, and the Ceylon tea industry.',
    },
    details: {
      si: 'කෝල්බෲක්-කැමරන් (1833), ඩොනමෝර් (1931 - සර්වජන ඡන්ද බලය) සහ සෝල්බරි ආණ්ඩුක්‍රම ප්‍රතිසංස්කරණ තුළින් ශ්‍රී ලංකාව ප්‍රජාතන්ත්‍රවාදී නිදහස කරා ගමන් කළේය.',
      en: 'Despite major rebellions in 1818 and 1848, constitutional reforms brought universal adult franchise in 1931—one of the earliest in Asia—and the free education act of 1945.',
    },
    keyHighlights: {
      si: ['1818 හා 1848 නිදහස් සටන්', 'සිලෝන් තේ හා දුම්රිය මාර්ග', '1931 සර්වජන ඡන්ද බලය'],
      en: ['1818 & 1848 independence uprisings', 'Ceylon tea & hill-country rail', 'Universal franchise (1931)'],
    },
    location: { si: 'දිවයින පුරා', en: 'Island-wide' },
  },
  {
    id: 'independence-1948',
    period: 'February 4, 1948',
    group: 'modern',
    title: { si: '1948 නිදහස ලැබීම', en: 'Independence in 1948' },
    subtitle: { si: 'සාමකාමී නිදහස් අරගලයේ ජයග්‍රහණය', en: 'Sovereignty achieved on 4 February 1948' },
    summary: {
      si: 'ඩී.එස්. සේනානායක, ශ්‍රීමත් පොන්නම්බලම් රාමනාදන්, ටී.බී. ජයා ඇතුළු සියලු ජාතික නායකයින්ගේ එකමුතුවෙන් 1948 පෙබරවාරි 4 දින ශ්‍රී ලංකාව නිදහස ලැබීය.',
      en: 'After decades of constitutional advocacy led by multi-ethnic leaders, Ceylon achieved peaceful independence on February 4, 1948.',
    },
    details: {
      si: 'ඩී.එස්. සේනානායක මහතා ප්‍රථම අග්‍රාමාත්‍යවරයා ලෙස පත් වූ අතර, ජාතික අනන්‍යතාවය, නොමිලේ අධ්‍යාපනය (සී.ඩබ්.ඩබ්. කන්නන්ගර) සහ ගල් ඔය වැනි යෝධ සංවර්ධන යෝජනා ක්‍රම ඇරඹුණි.',
      en: 'D.S. Senanayake became the first Prime Minister, launching major agrarian settlements such as Gal Oya and strengthening public health and education.',
    },
    keyHighlights: {
      si: ['1948 පෙබරවාරි 4 නිදහස් දිනය', 'ප්‍රථම අගමැති ඩී.එස්. සේනානායක', 'නිදහස් අධ්‍යාපන පනත (1945)'],
      en: ['February 4, 1948 Independence Day', 'First PM D.S. Senanayake', 'Nationwide Free Education'],
    },
    location: { si: 'නිදහස් චතුරස්‍රය, කොළඹ', en: 'Independence Square, Colombo' },
  },
  {
    id: 'modern-sri-lanka',
    period: '1972 – Present',
    group: 'modern',
    title: { si: 'නූතන ශ්‍රී ලංකාව', en: 'Modern Sri Lankan History' },
    subtitle: { si: '1972 ජනරජය, සංවර්ධනය සහ ගෝලීය දැක්ම', en: 'Republic era, literacy, digital & tourism growth' },
    summary: {
      si: '1972 මැයි 22 දින ශ්‍රී ලංකා ජනරජය බිහි වූ අතර 1978 නව ව්‍යවස්ථාව, මහවැලි යෝජනා ක්‍රමය, අධිවේගී මාර්ග සහ තාක්ෂණික සංවර්ධනයත් සමඟ නව යුගයක් උදා විය.',
      en: 'Becoming a Republic in 1972 with the name Sri Lanka, the nation advanced through Mahaweli hydropower, expressways, global apparel/IT exports, and world-leading tourism.',
    },
    details: {
      si: 'ඉහළ සාක්ෂරතාවය, ශක්තිමත් සෞඛ්‍ය සේවය, තිරසාර සංචාරක කර්මාන්තය සහ නවෝත්පාදන ආර්ථිකය ඔස්සේ ශ්‍රී ලංකාව අද ඉන්දියන් සාගරයේ ප්‍රමුඛ රාජ්‍යයක් ලෙස ඉදිරියට යයි.',
      en: 'Today Sri Lanka stands out across South Asia for high literacy (~92.5%+), universal healthcare, resilient communities, renewable energy ambitions, and iconic biodiversity.',
    },
    keyHighlights: {
      si: ['1972 ජනරජ ව්‍යවස්ථාව', 'මහවැලි බහුකාර්ය සංවර්ධන ව්‍යාපෘතිය', 'ඩිජිටල් හා සංචාරක නවෝදය'],
      en: ['Republic of Sri Lanka (1972)', 'Mahaweli Development Project', 'Modern ports, rail & IT growth'],
    },
    location: { si: 'ශ්‍රී ලංකාව පුරා', en: 'Nationwide' },
  },
];

export const CULTURE_ITEMS: CultureItem[] = [
  {
    id: 'avurudu',
    category: 'festivals',
    title: { si: 'සිංහල හා ද්‍රවිඩ අලුත් අවුරුද්ද', en: 'Sinhala & Tamil New Year' },
    subtitle: { si: 'සූර්ය මංගල්‍යය හා නැකැත් චාරිත්‍ර', en: 'Harvest festival aligned with the solar cycle' },
    timing: { si: 'අප්‍රේල් 13 – 14', en: 'April 13 – 14' },
    description: {
      si: 'සූර්යයා මීන රාශියෙන් මේෂ රාශියට සංක්‍රමණය වීම සමරමින් නැකැත් අනුව ලිප ගිනි මෙළවීම, කිරිබත් ඉවීම, ගනුදෙනු කිරීම, හිසතෙල් ගෑම සහ අවුරුදු ක්‍රීඩා පැවැත්වේ.',
      en: 'Celebrated nationwide as the sun moves into Aries, uniting families around auspicious times for lighting the hearth, cooking milk rice, exchanging gifts, and traditional village games.',
    },
    significance: {
      si: 'සමගිය, පවුල් බැඳීම්, සමාව දීම සහ සොබාදහමට කෘතවේදීත්වය පළ කිරීමේ ජාතික මංගල්‍යයයි.',
      en: 'A joyous national celebration of renewal, gratitude for the harvest, reconciliation, and harmony.',
    },
  },
  {
    id: 'vesak',
    category: 'festivals',
    title: { si: 'වෙසක් උත්සවය', en: 'Vesak Festival' },
    subtitle: { si: 'ආලෝකයේ සහ සාමයේ පූජනීය දිනය', en: 'Festival of lights celebrating the Buddha' },
    timing: { si: 'මැයි මස පුර පසළොස්වක පොහොය', en: 'May Full Moon Poya Day' },
    description: {
      si: 'බුදුරජාණන් වහන්සේගේ තෙමඟුල සිහිකරමින් දිවයින පුරා වෙසක් කූඩු, තොරණ, භක්ති ගීත සහ දන්සල් පැවැත්වේ.',
      en: 'Commemorating the birth, enlightenment, and parinirvana of the Buddha, Sri Lanka glows with handcrafted lanterns (kudu), illuminated pandals (thorana), and free food stalls (dansal).',
    },
    significance: {
      si: 'දානය, ශීලය, කරුණාව සහ නිර්මාණශීලී ආලෝක සැරසිලි වලින් ශ්‍රී ලංකාව එකම ආලෝක නගරයක් බවට පත් වේ.',
      en: 'A profound expression of generosity, peace, and community artistry visible across every street.',
    },
  },
  {
    id: 'poson',
    category: 'festivals',
    title: { si: 'පොසොන් උත්සවය', en: 'Poson Festival' },
    subtitle: { si: 'මහින්දාගමනය සිහිගන්වන පුදබිම් උළෙල', en: 'Commemorating the arrival of Buddhism' },
    timing: { si: 'ජූනි මස පුර පසළොස්වක පොහොය', en: 'June Full Moon Poya Day' },
    description: {
      si: 'ක්‍රි.පූ. 247 දී මිහිඳු මහ රහතන් වහන්සේ මිහින්තලයට වැඩම කර බුදු දහම ශ්‍රී ලංකාවට හඳුන්වා දීම සමරමින් අනුරාධපුරය හා මිහින්තලය වන්දනා කරති.',
      en: 'Marks the historic 3rd-century BCE arrival of Arahat Mahinda at Mihintale; tens of thousands dressed in white pilgrim to Anuradhapura and Mihintale.',
    },
    significance: {
      si: 'ශ්‍රී ලංකාවේ සංස්කෘතික, සදාචාරාත්මක සහ අධ්‍යාපනික ඉතිහාසයේ සුවිශේෂී හැරවුම් ලක්ෂ්‍යයයි.',
      en: 'Celebrates the philosophical and artistic turning point that shaped Sri Lankan civilization.',
    },
  },
  {
    id: 'esala-perahera',
    category: 'festivals',
    title: { si: 'මහනුවර ඇසළ පෙරහැර', en: 'Kandy Esala Perahera' },
    subtitle: { si: 'ආසියාවේ විශිෂ්ටතම සංස්කෘතික පෙරහැර', en: 'Grand sacred pageant of the Tooth Relic' },
    timing: { si: 'ජූලි / අගෝස්තු (දින 10ක්)', en: 'July / August (10 nights)' },
    description: {
      si: 'සැරසුණු ඇතුන්, උඩරට වෙස් නැට්ටුවන්, කසකරුවන්, ගිනිබෝල නැටුම් සහ සාම්ප්‍රදායික බෙර නාදයන්ගෙන් මහනුවර වීදි ආලෝකවත් කරන ඓතිහාසික මංගල්‍යයකි.',
      en: 'Over ten unforgettable nights, richly caparisoned elephants, whip-crackers, fire dancers, and Kandyan drummers parade around Kandy Lake honoring the Sacred Tooth Relic.',
    },
    significance: {
      si: 'සෞභාග්‍යය, වැසි පැතීම සහ ශ්‍රී දළදා වහන්සේට ගෞරව දැක්වීම සඳහා සියවස් ගණනාවක් පැවැත්වෙන උරුමයකි.',
      en: 'One of Asia’s oldest and most dazzling living cultural processions.',
    },
    image: ASSETS.kandyTemple,
  },
  {
    id: 'dances',
    category: 'arts',
    title: { si: 'සාම්ප්‍රදායික නර්තන කලාව', en: 'Traditional Sri Lankan Dances' },
    subtitle: { si: 'උඩරට, පහතරට සහ සබරගමු නර්තන', en: 'Kandyan, Low-Country & Sabaragamuwa forms' },
    timing: { si: 'වසර පුරා', en: 'Year-round' },
    description: {
      si: 'උඩරට වෙස් නැටුම් (වන්නම් 18), පහතරට කෝලම් හා දෙවොල් මඩු නැටුම් සහ සබරගමුවේ පහන් මඩු නැටුම් ශ්‍රී ලංකාවේ ත්‍රිවිධ නර්තන සම්ප්‍රදායන් වේ.',
      en: 'Three vibrant classical schools: athletic Kandyan Ves dance, theatrical masked Low-Country dances, and ritualistic Sabaragamuwa performances.',
    },
    significance: {
      si: 'ශරීර අභ්‍යාස, රිද්මය සහ දේව පුදපූජා මුසු වූ ජාතික කලා අනන්‍යතාවයකි.',
      en: 'Expresses rhythmic storytelling, gratitude, healing rituals, and Sri Lanka’s poetic heritage.',
    },
  },
  {
    id: 'music',
    category: 'arts',
    title: { si: 'සාම්ප්‍රදායික සංගීතය හා බෙර', en: 'Traditional Music & Drums' },
    subtitle: { si: 'ගැට බෙරය, යක් බෙරය, තම්මැට්ටම සහ හොරණෑව', en: 'Geta Bera, Yak Bera, Thammattama & Horanawa' },
    timing: { si: 'වසර පුරා', en: 'Year-round' },
    description: {
      si: 'පෙරහැර, තේවාව, ශාන්තිකර්ම සහ ජන ගී සඳහා යොදාගන්නා පංචතූර්ය නාදය ශ්‍රී ලාංකික සංගීතයේ හදවතයි. කර්ණාටක සංගීතය හා බයිලා ගීත ද සුවිශේෂී වේ.',
      en: 'Ceremonial drumming anchors Sri Lankan soundscapes, complemented by folk harvest songs, northern Carnatic classics, and joyful coastal baila rhythms.',
    },
    significance: {
      si: 'ශබ්දය සහ රිද්මය ඔස්සේ සමාජ එකමුතුව සහ ආධ්‍යාත්මිකත්වය පෝෂණය කරයි.',
      en: 'A deeply expressive acoustic tradition handed down through master drum lineages (Parampara).',
    },
  },
  {
    id: 'clothing',
    category: 'arts',
    title: { si: 'සාම්ප්‍රදායික ඇඳුම් පැළඳුම්', en: 'Traditional Clothing' },
    subtitle: { si: 'ඔසරිය, සාරිය, මුල් ඇඳුම සහ වේට්ටිය', en: 'Osariya, Saree, Mul Aduma & Verti' },
    timing: { si: 'උත්සව හා විවාහ අවස්ථා', en: 'Ceremonial & Everyday' },
    description: {
      si: 'උඩරට ඔසරිය (කැන්ඩියන් සාරිය), සිංහල ජාතික ඇඳුම, ද්‍රවිඩ පට්ටු සාරිය හා වේට්ටිය, සහ දේශීය හස්ත සළුපිළි ශ්‍රී ලංකාවේ අභිමානවත් වස්ත්‍ර සම්ප්‍රදායන්ය.',
      en: 'Iconic attire includes the graceful Kandyan Osariya, silk sarees, the dignified National Dress, traditional Mul Aduma, and cotton sarongs suited to tropical warmth.',
    },
    significance: {
      si: 'දේශීය අත්යන්ත්‍ර හා බතික් කර්මාන්ත සමඟ බැඳුණු සුවිශේෂී අනන්‍යතාවයකි.',
      en: 'Celebrates handloom weaving, delicate Kandyan jewelry, and radiant batik craftsmanship.',
    },
  },
  {
    id: 'crafts',
    category: 'arts',
    title: { si: 'සාම්ප්‍රදායික කලා හා හස්ත කර්මාන්ත', en: 'Traditional Arts & Crafts' },
    subtitle: { si: 'වෙස් මුහුණු, ලාක්ෂා, බතික්, පිත්තල සහ දුම්බර රෙදි', en: 'Masks, lacquerware, batik, brass & weaving' },
    timing: { si: 'වසර පුරා', en: 'Year-round' },
    description: {
      si: 'අම්බලන්ගොඩ කොලම් වෙස් මුහුණු, මාතලේ ලාක්ෂා කර්මාන්තය, පිළිමතලාවේ පිත්තල, දුම්බර පැදුරු හා මැටි කර්මාන්තය ලෝක ප්‍රසිද්ධය.',
      en: 'Artisan villages specialize in Ambalangoda wooden masks, vibrant wax-resist batiks, Dumbara patterned mats, Matale lacquerware, brass lamps, and Beeralu lace.',
    },
    significance: {
      si: 'පරම්පරා ගණනාවක් පුරා ගැමි ආර්ථිකය හා නිර්මාණශීලී උරුමය රැකගත් ක්ෂේත්‍රයකි.',
      en: 'Preserves living indigenous craft ecosystems across every region of Sri Lanka.',
    },
  },
  {
    id: 'religious-heritage',
    category: 'heritage',
    title: { si: 'ආගමික උරුමය හා සහජීවනය', en: 'Religious Heritage' },
    subtitle: { si: 'බුදු දහම, හින්දු, ඉස්ලාම් හා ක්‍රිස්තියානි', en: 'Buddhism, Hinduism, Islam & Christianity' },
    timing: { si: 'වසර පුරා', en: 'Year-round' },
    description: {
      si: 'ශ්‍රී ලංකාව සිව් මහා ආගම් එකට සාමයෙන් ජීවත් වන දිවයිනකි. සිරිපාදය හා කතරගම වැනි පුදබිම් සියලු ආගමිකයන්ගේ ගෞරවයට පාත්‍ර වේ.',
      en: 'Temples, kovils, mosques, and churches coexist harmoniously across cities and villages; landmarks like Sri Pada and Kataragama welcome all faiths.',
    },
    significance: {
      si: 'අධ්‍යාත්මික සංයමය, කරුණාව සහ සංස්කෘතික විවිධත්වය දිවයිනේ ශක්තියයි.',
      en: 'Forms the compassionate moral fabric and pluralistic identity of Sri Lankan society.',
    },
  },
  {
    id: 'weddings',
    category: 'heritage',
    title: { si: 'විවාහ චාරිත්‍ර (පෝරුව)', en: 'Wedding Traditions' },
    subtitle: { si: 'පෝරුවේ චාරිත්‍රය, ජයමංගල ගාථා සහ ආශිර්වාදය', en: 'Poruwa ceremony, oil lamps & blessings' },
    timing: { si: 'සුබ නැකැත් අනුව', en: 'Auspicious dates' },
    description: {
      si: 'මල් පහන් පුදා, අෂ්ටක කියමින්, දෑඟිලි පිරිත් නූලෙන් බැඳ ජයමංගල ගාථා ගායනා කරන පෝරුවේ චාරිත්‍රය අතිශය ගෞරවනීය සම්ප්‍රදායකි.',
      en: 'Traditional Sri Lankan weddings center on the richly carved Poruwa stage, where couples exchange betel leaves, light the brass oil lamp, and receive blessings.',
    },
    significance: {
      si: 'පවුල් දෙකක් එක්සත් කරන ආධ්‍යාත්මික හා සමාජීය බැඳීම සංකේතවත් කරයි.',
      en: 'Honors elders, ancestral continuity, and joyous family union.',
    },
  },
  {
    id: 'customs',
    category: 'heritage',
    title: { si: 'ආචාරශීලීත්වය හා සිරිත් විරිත්', en: 'Sri Lankan Customs & Hospitality' },
    subtitle: { si: '“ආයුබෝවන්” හා “වනක්කම්” උණුසුම් පිළිගැනීම', en: 'Warmth of Ayubowan & Vanakkam' },
    timing: { si: 'සැමදා', en: 'Everyday life' },
    description: {
      si: 'දෑත් එක්කොට “ආයුබෝවන්” (ඔබට දීර්ඝායුෂ වේවා!) හෝ “වනක්කම්” යැයි පවසා සිනහවෙන් පිළිගැනීම ශ්‍රී ලාංකික ආගන්තුක සත්කාරයේ අපූරු ලකුණකි.',
      en: 'Palms pressed together with “Ayubowan” (may you live long) or “Vanakkam” welcomes every guest, accompanied by heartfelt tea hospitality and respect for elders.',
    },
    significance: {
      si: 'විහාරස්ථාන වලට ඇතුළු වීමේදී පාවහන් ඉවත් කිරීම හා සංවර ඇඳුම් ඇඳීම ගෞරවයේ සංකේතයකි.',
      en: 'Removing footwear at sacred sites and dressing modestly reflects deep cultural respect.',
    },
  },
];

export const FOOD_ITEMS: FoodItem[] = [
  {
    id: 'rice-and-curry',
    title: { si: 'බත් සහ ව්‍යංජන', en: 'Rice and Curry' },
    sinhalaNative: 'බත් සහ මාළු / එළවළු',
    origin: { si: 'දිවයින පුරා', en: 'Nationwide staple' },
    description: {
      si: 'සුදු හෝ රතු කැකුළු බත් සමඟ පරිප්පු, පොලොස්, කොළ මැල්ලුම්, මාළු/කුකුළු මස් සහ පපඩම් වලින් සමන්විත සෞඛ්‍ය සම්පන්න ප්‍රධාන ආහාර වේල.',
      en: 'Sri Lanka’s quintessential meal uniting fragrant rice with coconut-milk dhal, young jackfruit (polos), fiery fish/chicken curry, crispy papadam, and mallung greens.',
    },
    keyIngredients: {
      si: ['සහල්', 'පොල් කිරි', 'කුරුඳු හා කරපිංචා', 'තුනපහ'],
      en: ['Red or white rice', 'Fresh coconut milk', 'Curry leaves & cinnamon', 'Roasted spice blend'],
    },
    servingStyle: { si: 'උණුසුම් මැටි හට්ටි වලින් කෙසෙල් කොළයක පිළිගන්වයි', en: 'Served hot from clay pots, traditionally on a banana leaf' },
    featured: true,
  },
  {
    id: 'hoppers',
    title: { si: 'ආප්ප', en: 'Hoppers (Appa)' },
    sinhalaNative: 'ආප්ප / බිත්තර ආප්ප',
    origin: { si: 'දකුණු හා බටහිර වෙරළ', en: 'Coastal & Island-wide' },
    description: {
      si: 'හාල් පිටි හා පොල් කිරි මිශ්‍රණයෙන් තාච්චියේ පුළුස්සා ගන්නා, වටේ කරස් ගාන හා මැද මෘදු ආප්ප (සාමාන්‍ය, බිත්තර හා පැණි ආප්ප).',
      en: 'Bowl-shaped fermented rice-flour and coconut-milk crêpes with delicate lacy edges and soft centers, enjoyed plain, with an egg, or drizzled with treacle.',
    },
    keyIngredients: {
      si: ['හාල් පිටි', 'පොල් කිරි', 'බිත්තර (අවශ්‍ය නම්)', 'සීනි/ලුණු'],
      en: ['Rice flour', 'Coconut milk', 'Optional egg or treacle', 'Pinch of salt'],
    },
    servingStyle: { si: 'ලුණුමිරිස් හෝ සීනි සම්බෝල සමඟ උදෑසන/රාත්‍රී ආහාරයට', en: 'Paired with spicy lunu miris or seeni sambol' },
    featured: true,
  },
  {
    id: 'string-hoppers',
    title: { si: 'ඉඳිආප්ප', en: 'String Hoppers (Indiappa)' },
    sinhalaNative: 'ඉඳිආප්ප',
    origin: { si: 'දිවයින පුරා', en: 'Nationwide classic' },
    description: {
      si: 'රතු හෝ සුදු හාල් පිටි වලින් වට්ටි මත වක්කර හුමාලයෙන් තම්බා ගන්නා සියුම්, සැහැල්ලු ආහාරයකි.',
      en: 'Steamed nests of delicate red or white rice-flour noodles pressed through wooden molds, loved for breakfast or light dinners.',
    },
    keyIngredients: {
      si: ['රතු/සුදු හාල් පිටි', 'උණු වතුර', 'ලුණු'],
      en: ['Roasted rice flour', 'Hot water', 'Sea salt'],
    },
    servingStyle: { si: 'කිරි හොදි, පොල් සම්බෝල සහ මාළු ඇඹුල් තියල් සමඟ', en: 'Best with coconut kiri hodi, pol sambol, and dhal curry' },
  },
  {
    id: 'kottu-roti',
    title: { si: 'කොත්තු රොටි', en: 'Kottu Roti' },
    sinhalaNative: 'කොත්තු රොටි',
    origin: { si: 'නැගෙනහිර / දිවයින පුරා', en: 'East Coast street icon' },
    description: {
      si: 'ගොදම්බ රොටි තීරු, එළවළු, බිත්තර, මස් හෝ චීස් සමඟ රත් වූ තැටියක යකඩ තල දෙකකින් රිද්මයානුකූලව කොටා සාදන ජනප්‍රියම වීදි ආහාරය.',
      en: 'Sri Lanka’s beloved night-market rhythm dish: chopped godamba flatbread stir-fried noisily on a hot iron griddle with spices, vegetables, egg, meat, or cheese.',
    },
    keyIngredients: {
      si: ['ගොදම්බ රොටි', 'ලීක්ස් හා කැරට්', 'කුළුබඩු හොදි', 'බිත්තර/මස්'],
      en: ['Shredded flatbread', 'Leeks, carrots & onion', 'Savory gravy', 'Egg, chicken, or veggies'],
    },
    servingStyle: { si: 'උණුසුම් මිරිස් හොදි සමඟ රාත්‍රී ආහාරයට', en: 'Served piping hot with spicy curry gravy' },
  },
  {
    id: 'lamprais',
    title: { si: 'ලැම්ප්‍රයිස්', en: 'Lamprais' },
    sinhalaNative: 'ලැම්ප්‍රයිස්',
    origin: { si: 'ලන්දේසි-බර්ගර් උරුමය, කොළඹ', en: 'Dutch Burgher heritage' },
    description: {
      si: 'තම්බපු කෙසෙල් කොළයක ඔතා පෝරණුවේ පුළුස්සා ගන්නා බත්, මිශ්‍ර මස් කරි, බටු මෝජු, සීනි සම්බෝල, ෆ්‍රිකඩෙල්ස් සහ කට්ලට් වලින් සමන්විත රසවත් පැකැට්ටුවකි.',
      en: 'A prized Dutch Burgher parcel of stock-cooked rice, slow-braised mixed meat curry, eggplant moju, seeni sambol, frikkadel meatballs, and ash plantain baked inside a banana leaf.',
    },
    keyIngredients: {
      si: ['සම්බා බත්', 'මිශ්‍ර මස් කරි', 'වම්බටු මෝජු', 'කෙසෙල් කොළ'],
      en: ['Short-grain rice', 'Mixed meat curry', 'Brinjal moju & frikkadels', 'Banana leaf wrap'],
    },
    servingStyle: { si: 'කෙසෙල් කොළය තුළ සුවඳ හමන උණුසුම් ආහාරයක් ලෙස', en: 'Unwrapped tableside to release aromatic steam' },
  },
  {
    id: 'kiribath',
    title: { si: 'කිරිබත්', en: 'Kiribath (Milk Rice)' },
    sinhalaNative: 'කිරිබත්',
    origin: { si: 'සෑම සුබ අවස්ථාවකම', en: 'Ceremonial national dish' },
    description: {
      si: 'අලුත් අවුරුද්ද, උපන්දින හා සෑම සුබ කටයුත්තකදීම උකු පොල් කිරිවලින් පිස දියමන්ති හැඩයට කපා පිළිගන්වන සංස්කෘතික ආහාරයකි.',
      en: 'Creamy coconut milk rice cut into diamond slices—the indispensable symbol of prosperity cooked on New Year mornings, weddings, and auspicious milestones.',
    },
    keyIngredients: {
      si: ['රතු/සුදු කැකුළු සහල්', 'උකු පොල් කිරි', 'ලුණු'],
      en: ['Short-grain rice', 'Thick coconut milk', 'Pinch of salt'],
    },
    servingStyle: { si: 'සැර ලුණුමිරිස් හෝ කිතුල් හකුරු හා කෙසෙල් ගෙඩි සමඟ', en: 'Paired with fiery lunu miris or sweet jaggery' },
  },
  {
    id: 'pol-sambol',
    title: { si: 'පොල් සම්බෝල', en: 'Pol Sambol' },
    sinhalaNative: 'පොල් සම්බෝල',
    origin: { si: 'දිවයින පුරා', en: 'Essential accompaniment' },
    description: {
      si: 'ගාගත් පොල්, රතු ළූණු, මිරිස් කුඩු, උම්බලකඩ සහ දෙහි යුෂ එක්කර සාදන ශ්‍රී ලංකාවේ අනන්‍ය රසවත් අතුරු කෑමකි.',
      en: 'Bright citrusy relish of freshly grated coconut ground with red chili, shallots, lime juice, and optional Maldive fish flakes.',
    },
    keyIngredients: {
      si: ['ගාගත් පොල්', 'රතු ළූණු', 'මිරිස්', 'දෙහි යුෂ'],
      en: ['Grated coconut', 'Shallots', 'Chili flakes', 'Fresh lime juice'],
    },
    servingStyle: { si: 'බත්, පාන්, ආප්ප, ඉඳිආප්ප හා කිරිබත් සමඟ', en: 'Pairs effortlessly with rice, bread, hoppers, or kiribath' },
  },
  {
    id: 'watalappan',
    title: { si: 'වටලප්පන්', en: 'Watalappan' },
    sinhalaNative: 'වටලප්පන්',
    origin: { si: 'ශ්‍රී ලාංකික මැලේ උරුමය', en: 'Sri Lankan Malay tradition' },
    description: {
      si: 'කිතුල් හකුරු, උකු පොල් කිරි, බිත්තර, එනසාල් හා සාදික්කා මුසුකර හුමාලයෙන් පිසින රසවත් අතුරුපසකි.',
      en: 'Silky steamed custard crafted from rich kithul jaggery, coconut milk, farm eggs, fragrant cardamom, and nutmeg—crown jewel of festive tables.',
    },
    keyIngredients: {
      si: ['කිතුල් හකුරු', 'පොල් කිරි', 'බිත්තර', 'එනසාල්'],
      en: ['Kithul palm jaggery', 'Thick coconut milk', 'Eggs', 'Cardamom & cashews'],
    },
    servingStyle: { si: 'සිසිල් කොට කජු කැබලි වලින් සරසා පිළිගන්වයි', en: 'Served chilled and garnished with roasted cashews' },
  },
  {
    id: 'traditional-sweets',
    title: { si: 'සාම්ප්‍රදායික රසකැවිලි', en: 'Traditional Sweets' },
    sinhalaNative: 'කැවුම්, කොකිස්, අලුවා, ආස්මී',
    origin: { si: 'අවුරුදු මේසය', en: 'Avurudu festive pantry' },
    description: {
      si: 'කොණ්ඩ කැවුම්, රන්වන් කොකිස්, අලුවා, ආස්මී, මුං කැවුම් සහ දොදොල් අලුත් අවුරුදු කෑම මේසයේ අසිරිය මවයි.',
      en: 'A treasury of festive treats including oil-fried konda kevum, crisp rosette kokis, rice-flour aluwa, delicate asmi, and dark caramelized kalu dodol.',
    },
    keyIngredients: {
      si: ['හාල් පිටි', 'කිතුල් පැණි', 'පොල් කිරි', 'කජු'],
      en: ['Rice flour', 'Kithul treacle', 'Coconut milk', 'Cashews & spices'],
    },
    servingStyle: { si: 'උණුසුම් තේ කෝප්පයක් සමඟ අමුත්තන්ට සංග්‍රහ කරයි', en: 'Shared with warm Ceylon tea during family visits' },
  },
  {
    id: 'ceylon-tea',
    title: { si: 'සිලෝන් තේ', en: 'Sri Lankan (Ceylon) Tea' },
    sinhalaNative: 'ලංකාවේ තේ',
    origin: { si: 'මධ්‍යම කඳුකරය හා ඌව', en: 'Central Highlands & Uva' },
    description: {
      si: 'ලෝකයේ පිරිසිදුම හා සුවඳවත්ම තේ ලෙස පිළිගැනෙන සිලෝන් තේ, උඩරට, මැදරට හා පහතරට ලෙස ප්‍රභේද කිහිපයකින් ලොව පුරා අපනයනය කෙරේ.',
      en: 'Celebrated worldwide under the Lion Logo for purity and brightness, spanning floral Nuwara Eliya brews, crisp Uva teas, and bold lowland infusions.',
    },
    keyIngredients: {
      si: ['අතින් නෙළාගත් තේ දළු', 'ඉඟුරු හෝ එනසාල් (අවශ්‍ය නම්)', 'හකුරු'],
      en: ['Hand-plucked two leaves & a bud', 'Optional ginger/cardamom', 'Kithul jaggery side'],
    },
    servingStyle: { si: 'කළු තේ, කිරි තේ හෝ කුළුබඩු තේ ලෙස පිළිගන්වයි', en: 'Enjoyed black, spiced, or milky with a sliver of jaggery' },
    featured: true,
  },
];

export const WILDLIFE_ITEMS: WildlifeItem[] = [
  {
    id: 'elephant',
    group: 'species',
    title: { si: 'ශ්‍රී ලංකා අලියා', en: 'Sri Lankan Elephant' },
    scientificOrMeta: 'Elephas maximus maximus',
    location: { si: 'උඩවලව, මින්නේරිය, යාල, කවුඩුල්ල', en: 'Udawalawe, Minneriya, Yala, Kaudulla' },
    status: { si: 'ආරක්ෂිත වනජීවී විශේෂය', en: 'Endangered subspecies' },
    description: {
      si: 'ආසියානු අලි විශේෂ අතරින් විශාලතම උප-විශේෂය වන ශ්‍රී ලංකා අලින්ගේ “මින්නේරිය මහා රැස්වීම” ලොව විශාලතම වනජීවී දර්ශනවලින් එකකි.',
      en: 'Largest of the Asian elephant subspecies, famed for the seasonal Gathering at Minneriya and Kaudulla where hundreds congregate beside receding tank beds.',
    },
    featured: true,
  },
  {
    id: 'leopard',
    group: 'species',
    title: { si: 'ශ්‍රී ලංකා කොටියා (දිවියා)', en: 'Sri Lankan Leopard' },
    scientificOrMeta: 'Panthera pardus kotiya',
    location: { si: 'යාල, විල්පත්තු, හෝර්ටන් තැන්න', en: 'Yala, Wilpattu, Horton Plains' },
    status: { si: 'ආවේණික විශේෂය', en: 'Endemic apex predator' },
    description: {
      si: 'ශ්‍රී ලංකාවේ ආහාර දාමයේ මුදුනේ සිටින ආවේණික විලෝපිකයාය. යාල වනෝද්‍යානයේ කොටියා දිවා කාලයේදී පහසුවෙන් නිරීක්ෂණය කළ හැකිය.',
      en: 'As the island’s apex predator without competition from lions or tigers, this endemic leopard has evolved bold daytime confidence in Yala and Wilpattu.',
    },
  },
  {
    id: 'blue-whale',
    group: 'species',
    title: { si: 'නිල් තල්මසා', en: 'Blue Whale' },
    scientificOrMeta: 'Balaenoptera musculus',
    location: { si: 'මිරිස්ස, ත්‍රිකුණාමලය, කල්පිටිය', en: 'Mirissa, Trincomalee, Kalpitiya' },
    status: { si: 'ගෝලීය සංරක්ෂිත සමුද්‍ර ක්ෂීරපායී', en: 'Largest animal on Earth' },
    description: {
      si: 'මිරිස්සට දකුණින් ගැඹුරු මුහුදු ද්‍රෝණිය ආසන්නයේ පිහිටි නිසා ලොව විශාලතම සත්වයා වන නිල් තල්මසුන් ඉතා ආසන්නව නැරඹිය හැකි ප්‍රමුඛම ස්ථානයකි.',
      en: 'A deep continental shelf drops sharply off Mirissa and Trincomalee, making Sri Lanka one of the world’s premier locations for ethical blue whale sightings.',
    },
  },
  {
    id: 'dolphins',
    group: 'species',
    title: { si: 'ඩොල්ෆින් මසුන්', en: 'Spinner & Bottlenose Dolphins' },
    scientificOrMeta: 'Stenella longirostris',
    location: { si: 'කල්පිටිය, මිරිස්ස, ත්‍රිකුණාමලය', en: 'Kalpitiya, Mirissa, Trincomalee' },
    status: { si: 'බහුල සමුද්‍ර ක්ෂීරපායීන්', en: 'Year-round coastal pods' },
    description: {
      si: 'කල්පිටිය මුහුදු තීරයේ සිය ගණනින් පිරුණු ස්පිනර් ඩොල්ෆින් රංචු ජලයෙන් ඉහළට පනිමින් කරන දර්ශන සංචාරකයන් මවිත කරවයි.',
      en: 'Super-pods of hundreds of acrobatic spinner dolphins leap alongside morning boats off Kalpitiya, Trincomalee, and the southern coast.',
    },
  },
  {
    id: 'birds',
    group: 'species',
    title: { si: 'ශ්‍රී ලංකාවේ පක්ෂීන්', en: 'Endemic & Migratory Birds' },
    scientificOrMeta: '450+ species (34+ endemic)',
    location: { si: 'සිංහරාජය, කුමන, බුන්දල, සින්හරාජ', en: 'Sinharaja, Kumana, Bundala' },
    status: { si: 'ලෝක කුරුලු පාරාදීසය', en: 'Top Asian birding destination' },
    description: {
      si: 'ශ්‍රී ලංකා කැහිබෙල්ලා, වළි කුකුළා, අළු කෑදැත්තා සහ සෑම ශීත සමයකම පැමිණෙන සංක්‍රමණික පක්ෂීන් ඇතුළු විශේෂ 450කට අධික ප්‍රමාණයක් මෙහි වෙසේ.',
      en: 'Over 450 recorded bird species—including 34+ endemics like the Sri Lanka Blue Magpie and Junglefowl—draw ornithologists from every continent.',
    },
  },
  {
    id: 'reptiles',
    group: 'species',
    title: { si: 'උරගයින් සහ උභයජීවීන්', en: 'Reptiles & Amphibians' },
    scientificOrMeta: '5 marine turtle species & endemic lizards',
    location: { si: 'රැකව, කන්නෙලිය, නකල්ස්', en: 'Rekawa, Kanneliya, Knuckles' },
    status: { si: 'ඉහළ ආවේණිකත්වයක්', en: 'Global hotspot for endemics' },
    description: {
      si: 'ලොව වෙසෙන මුහුදු කැස්බෑ විශේෂ 7න් 5ක්ම ශ්‍රී ලංකාවේ වෙරළට බිජු ලෑමට පැමිණෙන අතර, ආවේණික කටුස්සන් හා ගෙඹි විශේෂ රැසක් වැසි වනාන්තරවල වෙසේ.',
      en: 'Five of the world’s seven sea turtle species nest on southern shores like Rekawa, alongside extraordinary endemic lizards and cloud-forest tree frogs.',
    },
  },
  {
    id: 'national-parks',
    group: 'ecosystems',
    title: { si: 'ජාතික වනෝද්‍යාන 26ක්', en: '26 National Parks' },
    scientificOrMeta: 'Over 15% of total island protected',
    location: { si: 'යාල, විල්පත්තු, උඩවලව, වස්ගමුව', en: 'Yala, Wilpattu, Udawalawe, Wasgamuwa' },
    status: { si: 'වනජීවී සංරක්ෂණ දෙපාර්තමේන්තුව', en: 'Protected wildlife network' },
    description: {
      si: 'ශ්‍රී ලංකාවේ භූමි ප්‍රමාණයෙන් සැලකිය යුතු කොටසක් ජාතික උද්‍යාන, අභයභූමි සහ රක්ෂිත ලෙස නීතියෙන් ආරක්ෂා කර ඇත.',
      en: 'A remarkably dense network of dry-zone parks, wetland bird sanctuaries, and marine parks ensures safaris are within hours of every city.',
    },
  },
  {
    id: 'rainforests',
    group: 'ecosystems',
    title: { si: 'වැසි වනාන්තර', en: 'Tropical Rainforests' },
    scientificOrMeta: 'Sinharaja, Kanneliya, Knuckles',
    location: { si: 'නිරිතදිග හා මධ්‍යම කඳුකරය', en: 'Southwest & Central Highlands' },
    status: { si: 'යුනෙස්කෝ ලෝක උරුම පද්ධති', en: 'UNESCO Biosphere Reserves' },
    description: {
      si: 'සිංහරාජය, කන්නෙලිය සහ දැඩියගල යනු ශ්‍රී ලංකාවේ ප්‍රධාන ජල පෝෂක සහ ආවේණික ශාක විශේෂ බහුතරයකගේ වාසස්ථානයයි.',
      en: 'Primary lowland and montane rainforests store vital watersheds and shelter ancient plant lineages dating back to Gondwanaland.',
    },
  },
  {
    id: 'waterfalls',
    group: 'ecosystems',
    title: { si: 'සුන්දර දිය ඇලි', en: 'Iconic Waterfalls' },
    scientificOrMeta: '400+ recorded cascades',
    location: { si: 'බඹරකන්ද, දියලුම, දුන්හිඳ, රාවණා', en: 'Bambarakanda, Diyaluma, Dunhinda' },
    status: { si: 'මීටර් 263 උසම බඹරකන්ද ඇල්ල', en: 'Tallest: Bambarakanda (263 m)' },
    description: {
      si: 'ශ්‍රී ලංකාවේ උසම දිය ඇල්ල වන බඹරකන්ද (මී. 263), දියලුම (මී. 220), දුන්හිඳ, ඩෙවෝන් සහ ශාන්ත ක්ලෙයාර් ඇලි මධ්‍යම කඳුකරයේ අලංකාරය වැඩි කරයි.',
      en: 'Over 400 waterfalls cascade off Sri Lanka’s misty highlands, led by towering Bambarakanda (263 m) and dramatic Diyaluma (220 m).',
    },
  },
  {
    id: 'mountains',
    group: 'ecosystems',
    title: { si: 'කඳු වැටි හා ශිඛර', en: 'Mountains & Highland Peaks' },
    scientificOrMeta: 'Pidurutalagala (2,524 m)',
    location: { si: 'මධ්‍යම කඳුකරය හා නකල්ස්', en: 'Central Highlands & Knuckles' },
    status: { si: 'යුනෙස්කෝ මධ්‍යම කඳුකරය', en: 'UNESCO Central Highlands' },
    description: {
      si: 'පිදුරුතලාගල, කිරිගල්පොත්ත, තොටුපොළ, ශ්‍රී පාදය සහ නකල්ස් දුම්බර කඳු වැටිය දේශගුණය හා ගංගා පද්ධති පාලනය කරයි.',
      en: 'Towering ridges led by Pidurutalagala (2,524 m), Kirigalpotta, and the UNESCO Knuckles Range govern the island’s monsoon rains and river basins.',
    },
  },
  {
    id: 'biodiversity',
    group: 'ecosystems',
    title: { si: 'ජෛව විවිධත්ව උණුසුම් කලාපය', en: 'Global Biodiversity Hotspot' },
    scientificOrMeta: 'Western Ghats–Sri Lanka Hotspot',
    location: { si: 'සමස්ත දිවයිනම', en: 'Island-wide ecology' },
    status: { si: 'ලොව ප්‍රමුඛතම ජෛව විවිධත්ව 34 අතර', en: 'One of 36 global hotspots' },
    description: {
      si: 'කුඩා දිවයිනක් වුවද වෙරළ, වැසි වනාන්තර, වියළි තැනිතලා හා වලාකුළු වනාන්තර එක්ව පැවතීම නිසා ශ්‍රී ලංකාව ලොව ඉහළම ජෛව විවිධත්ව ඝනත්වයක් දරයි.',
      en: 'Within a compact island, travelers pass from coral reefs and lagoons to rainforests, savannas, and alpine cloud plains inside a single afternoon.',
    },
  },
];

export const ECONOMY_ITEMS: EconomyItem[] = [
  {
    id: 'agriculture',
    group: 'economy',
    title: { si: 'කෘෂිකර්මාන්තය', en: 'Agriculture' },
    metricLabel: { si: 'ප්‍රධාන වගාවන්', en: 'Core crops' },
    metricValue: 'Rice · Coconut · Spices',
    description: {
      si: 'සහල් වගාවෙන් ස්වයංපෝෂිතභාවය කරා ගමන් කරන ශ්‍රී ලංකාව, කුරුඳු (ලොව ප්‍රමුඛ අපනයනකරු), ගම්මිරිස්, කරාබුනැටි සහ පොල් නිෂ්පාදනයෙන් ප්‍රකටය.',
      en: 'Anchored by paddy rice self-sufficiency and global leadership in true Ceylon cinnamon, black pepper, cloves, and organic coconut products.',
    },
    keyPoints: {
      si: ['සැබෑ සිලෝන් කුරුඳු ලෝක වෙළඳපොළේ ප්‍රමුඛයා', 'මහවැලි හා අම්පාර ප්‍රධාන වී කලාප'],
      en: ['World’s largest exporter of true Ceylon cinnamon', 'Rich regional farming across dry and wet zones'],
    },
  },
  {
    id: 'tea-industry',
    group: 'economy',
    title: { si: 'තේ කර්මාන්තය (Ceylon Tea)', en: 'Tea Industry' },
    metricLabel: { si: 'උරුමය', en: 'Heritage' },
    metricValue: '155+ yrs',
    description: {
      si: '1867 දී ජේම්ස් ටේලර් මහතා ලූල්කඳුර වත්තෙන් ඇරඹි සිලෝන් තේ කර්මාන්තය, ශ්‍රී ලංකාවේ විශිෂ්ටතම විදේශ විනිමය සහ ගෝලීය වෙළඳ නාමයයි.',
      en: 'Since 1867, Ceylon Tea has defined Sri Lankan global trade—renowned for artisanal hand-picking and ethically certified estates.',
    },
    keyPoints: {
      si: ['කඳුකර, මැදරට හා පහතරට තේ වර්ග', 'සිංහ සලකුණ යටතේ ගුණාත්මක තත්ත්ව සහතිකය'],
      en: ['Seven distinct regional flavor profiles', 'Protected globally by the Lion Logo quality mark'],
    },
  },
  {
    id: 'tourism-industry',
    group: 'economy',
    title: { si: 'සංචාරක කර්මාන්තය', en: 'Tourism Industry' },
    metricLabel: { si: 'ලෝක උරුම', en: 'UNESCO sites' },
    metricValue: '8 Sites',
    description: {
      si: 'වෙරළ, කඳුකරය, වනජීවී සෆාරි, ආයුර්වේද සුවසේවා සහ වසර 2,500ක ඉතිහාසය නිසා සංචාරක කර්මාන්තය රටේ වේගවත්ම විදේශ විනිමය මූලාශ්‍රයකි.',
      en: 'A pillar of foreign exchange and rural livelihoods, blending heritage cities, luxury wellness retreats, wildlife safaris, and world-class surfing.',
    },
    keyPoints: {
      si: ['සුවිශේෂී කෙටි දුර භූගෝලීය විවිධත්වය', 'තිරසාර හා පරිසර හිතකාමී සංචාරක සංවර්ධනය'],
      en: ['Compact diversity from beach to hills in hours', 'Growing eco-lodge and wellness sectors'],
    },
  },
  {
    id: 'fisheries',
    group: 'economy',
    title: { si: 'ධීවර කර්මාන්තය', en: 'Fisheries & Marine' },
    metricLabel: { si: 'වෙරළ තීරය', en: 'Coastline' },
    metricValue: '1,340 km',
    description: {
      si: 'පුළුල් ඉන්දියන් සාගර කලාපය හරහා ටූනා, කකුළුවන්, ඉස්සන් හා කරවල නිෂ්පාදනය මගින් දේශීය ආහාර සුරක්ෂිතතාව හා අපනයන ආදායම සපයයි.',
      en: 'Supports coastal communities with abundant tuna, prawn aquaculture, lagoon crab fisheries, and deep-sea export fleets.',
    },
    keyPoints: {
      si: ['නැගෙනහිර, දකුණු හා බටහිර ධීවර වරායන්', 'මිරිදිය මත්ස්‍ය වගාව'],
      en: ['Sustainable yellowfin tuna & lagoon crab exports', 'Dedicated inland aquaculture lakes'],
    },
  },
  {
    id: 'exports',
    group: 'economy',
    title: { si: 'අපනයන කර්මාන්ත', en: 'Export Industries' },
    metricLabel: { si: 'ප්‍රධාන අංශ', en: 'Top sectors' },
    metricValue: 'Apparel · Gems · Rubber',
    description: {
      si: 'සදාචාරාත්මක ඇඟලුම් නිෂ්පාදනය, සිලෝන් නිල් මැණික්, ඝන රබර් ටයර්, කුළුබඩු සහ පොල් කෙඳි නිෂ්පාදන ගෝලීය වෙළඳපොළේ ඉහළ ඉල්ලුමක් දරයි.',
      en: 'Led by ethically manufactured apparel, world-famous Ceylon sapphires, value-added rubber goods, spices, and organic coco-peat exports.',
    },
    keyPoints: {
      si: ['“Garments without Guilt” හරිත ඇඟලුම් කම්හල්', 'රත්නපුර නිල් මැණික් සඳහා ලෝක කීර්තිය'],
      en: ['Eco-certified green apparel factories', 'World-leading blue sapphire craftsmanship'],
    },
  },
  {
    id: 'education',
    group: 'education',
    title: { si: 'අධ්‍යාපන පද්ධතිය', en: 'Education System' },
    metricLabel: { si: 'සාක්ෂරතාවය', en: 'Literacy rate' },
    metricValue: '92.5%+',
    description: {
      si: '1945 දී සී.ඩබ්.ඩබ්. කන්නන්ගර මහතා විසින් හඳුන්වා දුන් නිදහස් අධ්‍යාපන ප්‍රතිපත්තිය නිසා ශ්‍රී ලංකාව දකුණු ආසියාවේ ඉහළම සාක්ෂරතාවක් හිමි රටවල් අතර වේ.',
      en: 'Universal free education from primary school through university—pioneered by Dr. C.W.W. Kannangara in 1945—anchors one of South Asia’s highest literacy rates.',
    },
    keyPoints: {
      si: ['රජයේ පාසල් 10,000කට අධික සංඛ්‍යාවක්', 'නොමිලේ පෙළපොත්, නිල ඇඳුම් හා උසස් අධ්‍යාපනය'],
      en: ['10,000+ state schools island-wide', 'Strong gender parity in STEM and medicine'],
    },
  },
  {
    id: 'universities',
    group: 'education',
    title: { si: 'විශ්වවිද්‍යාල පද්ධතිය', en: 'Universities & Research' },
    metricLabel: { si: 'රාජ්‍ය විශ්වවිද්‍යාල', en: 'State universities' },
    metricValue: '17+',
    description: {
      si: 'පේරාදෙණිය, කොළඹ, මොරටුව, ශ්‍රී ජයවර්ධනපුර, කැලණිය, රුහුණු සහ යාපනය වැනි රාජ්‍ය විශ්වවිද්‍යාල ඉංජිනේරු, වෛද්‍ය, විද්‍යා හා කලා ක්ෂේත්‍රවල විද්වතුන් බිහි කරයි.',
      en: 'Seventeen state universities led by Peradeniya, Colombo, Moratuwa, Sri Jayewardenepura, Kelaniya, Ruhuna, and Jaffna cultivate global talent.',
    },
    keyPoints: {
      si: ['මොරටුව ඉංජිනේරු හා තොරතුරු තාක්ෂණ පෙරමුණ', 'සුන්දරම විශ්වවිද්‍යාල භූමියක් වන පේරාදෙණිය'],
      en: ['Moratuwa excels in engineering & software', 'Peradeniya famed for botanical campus heritage'],
    },
  },
  {
    id: 'healthcare',
    group: 'education',
    title: { si: 'සෞඛ්‍ය සේවය', en: 'Healthcare System' },
    metricLabel: { si: 'ආයු අපේක්ෂාව', en: 'Life expectancy' },
    metricValue: '77 yrs',
    description: {
      si: 'සියලු පුරවැසියන්ට නොමිලේ රාජ්‍ය සෞඛ්‍ය සේවාවක් සපයන අතර, සාම්ප්‍රදායික දේශීය හා ආයුර්වේද වෛද්‍ය ක්‍රමයන් ද රෝහල් පද්ධතිය හා එක්ව ක්‍රියා කරයි.',
      en: 'Universal public healthcare achieves strong maternal and life-expectancy outcomes, complemented by centuries-old Ayurveda and Hela Wedakama traditions.',
    },
    keyPoints: {
      si: ['නොමිලේ රාජ්‍ය රෝහල් හා ප්‍රජා සෞඛ්‍ය සේවා', 'ජාත්‍යන්තර ආයුර්වේද සුවතා මධ්‍යස්ථාන'],
      en: ['Universal free state hospital network', 'Renowned wellness & Ayurveda centers'],
    },
  },
  {
    id: 'transportation',
    group: 'infrastructure',
    title: { si: 'ප්‍රවාහන පද්ධතිය', en: 'Transportation' },
    metricLabel: { si: 'දුම්රිය හා අධිවේගී', en: 'Rail & Expressway' },
    metricValue: '1,500+ km Rail',
    description: {
      si: 'ලෝකයේ සුන්දරම කඳුකර දුම්රිය ගමන, නවීන දක්ෂිණ හා මධ්‍යම අධිවේගී මාර්ග, සහ කටුනායක හා මත්තල ජාත්‍යන්තර ගුවන්තොටුපළවල් රට යා කරයි.',
      en: 'Scenic hill-country and coastal rail lines link seamlessly with modern expressways connecting Colombo, Galle, Hambantota, and Katunayake Airport.',
    },
    keyPoints: {
      si: ['මහනුවර – ඇල්ල ජාත්‍යන්තර සංචාරක දුම්රිය', 'ව්‍යාප්ත වන අධිවේගී මාර්ග ජාලය'],
      en: ['Iconic Kandy–Ella panoramic rail line', 'Expressway links to Southern & Airport hubs'],
    },
  },
  {
    id: 'technology',
    group: 'infrastructure',
    title: { si: 'තොරතුරු තාක්ෂණය (IT)', en: 'Technology & Digital Economy' },
    metricLabel: { si: 'තාක්ෂණ අපනයන', en: 'IT/BPM Hub' },
    metricValue: 'Colombo Tech Hub',
    description: {
      si: 'මෘදුකාංග ඉංජිනේරු විද්‍යාව, කෘතිම බුද්ධිය, මූල්‍ය තාක්ෂණය (Fintech) සහ නවෝත්පාදන ව්‍යවසායන් ඔස්සේ ශ්‍රී ලංකාව දකුණු ආසියාවේ ඩිජිටල් මධ්‍යස්ථානයක් බවට පත්වෙමින් පවතී.',
      en: 'A rapidly scaling software, AI, and engineering export sector powered by agile Sri Lankan graduates serving Fortune 500 and startup clients globally.',
    },
    keyPoints: {
      si: ['මෘදුකාංග හා ඉංජිනේරු සේවා අපනයන වර්ධනය', 'දිවයින පුරා ව්‍යාප්ත 4G/5G හා ෆයිබර් ජාල'],
      en: ['Expanding software R&D & startup ecosystems', 'High mobile broadband coverage nationwide'],
    },
  },
  {
    id: 'infrastructure',
    group: 'infrastructure',
    title: { si: 'යටිතල පහසුකම් හා වරාය', en: 'Infrastructure & Ports' },
    metricLabel: { si: 'ජාත්‍යන්තර නාවික', en: 'Maritime Hub' },
    metricValue: 'Colombo & Hambantota',
    description: {
      si: 'ඉන්දියන් සාගරයේ ප්‍රධානතම නැව් මාර්ගයේ පිහිටි කොළඹ වරාය දකුණු ආසියාවේ කාර්යබහුලම ප්‍රති-නැව්ගත කිරීමේ වරාය වේ. පුනර්ජනනීය බලශක්ති ව්‍යාපෘති ද වේගවත්ය.',
      en: 'Positioned along the busiest east-west shipping lane, Colombo Port anchors regional maritime logistics alongside expanding solar, hydro, and wind grids.',
    },
    keyPoints: {
      si: ['කොළඹ ගැඹුරු දියවර වරාය සහ පෝට් සිටි', 'ජල විදුලි, සූර්ය හා සුළං බලශක්ති ඉලක්ක'],
      en: ['Leading South Asian transshipment port', 'Growing hydro, wind & solar power capacity'],
    },
  },
];
