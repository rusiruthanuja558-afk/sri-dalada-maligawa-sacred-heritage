export interface ArchitectureHotspot {
  id: string;
  number: string;
  x: number;
  y: number;
  name: {
    en: string;
    si: string;
  };
  category: {
    en: string;
    si: string;
  };
  significance: {
    en: string;
    si: string;
  };
  description: {
    en: string;
    si: string;
  };
  credit: string;
  image: string;
}

export const ARCHITECTURE_HOTSPOTS: ArchitectureHotspot[] = [
  {
    id: 'paththirippuwa',
    number: '01',
    x: 56,
    y: 47,
    name: {
      en: 'Paththirippuwa (Octagonal Pavilion)',
      si: 'පත්තිරිප්පුව (අෂ්ටාශ්‍ර මණ්ඩපය)',
    },
    category: {
      en: 'Royal Pavilion · Early 19th Century',
      si: 'රාජකීය මණ්ඩපය · 19 වන සියවස මුල',
    },
    significance: {
      en: 'Commissioned by King Sri Wickrama Rajasinha and designed by master craftsman Devendra Mulachariya as a royal gallery overlooking the temple courtyard and esplanade.',
      si: 'ශ්‍රී වික්‍රම රාජසිංහ රජු විසින් දේවේන්ද්‍ර මූලාචාරීන් ලවා ඉදිකරන ලද මෙය රජු මහජනතාව ඇමතූ සහ පෙරහැර නැරඹූ මණ්ඩපයයි.',
    },
    description: {
      en: 'Its distinctive octagonal timber-framed silhouette with stepped balconies and double-pitched Kandyan roofs became the emblem of Kandy. Today its upper chamber safeguards historic palm-leaf manuscripts (Puskola Poth).',
      si: 'අෂ්ටාශ්‍ර හැඩය, දැව සඳලුතල සහ දෙපියන් වහල මහනුවර අනන්‍යතාව බවට පත්ව ඇත. අද එහි පෞරාණික පුස්කොළ පොත් සුරක්ෂිතව තැන්පත් කර තිබේ.',
    },
    credit: 'Shenalit · Wikimedia Commons (CC BY-SA 4.0)',
    image: '/src/assets/images/paththirippuwa_closeup_shenalit.webp',
  },
  {
    id: 'golden-roof',
    number: '02',
    x: 43,
    y: 25,
    name: {
      en: 'Ran Viyana (The Golden Roof)',
      si: 'රන් වියන (ස්වර්ණමය වහල)',
    },
    category: {
      en: 'Sanctuary Crown · Traditional Kandyan Form',
      si: 'පූජනීය වහල · උඩරට සම්ප්‍රදාය',
    },
    significance: {
      en: 'Protective gilded canopy overarching the two-storeyed Vadahitina Maligawa shrine where the Sacred Tooth Relic is enshrined.',
      si: 'පූජනීය දන්ත ධාතූන් වහන්සේ වැඩ සිටින දෙමහල් වැඩහිටින මාලිගයට ඉහළින් ආරක්ෂාව හා ගෞරවය පිණිස ඉදිකරන ලද රන් ආලේපිත වියනයි.',
    },
    description: {
      en: 'Constructed in classic double-pitched Kandyan temple geometry and crowned with a row of brass finials (Koth Kerella), the golden roof catches highland sunlight across the courtyard and Kandy Lake.',
      si: 'සම්ප්‍රදායික උඩරට දෙපියන් වහල රටාවට අනුව නිමවා පිත්තල කොත් කැරලි වලින් අලංකාර කර ඇති මෙය මළුව හා නුවර වැව දෙසින් දිස්වන සුවිශේෂී අංගයකි.',
    },
    credit: 'Wouter Hagens · Wikimedia Commons (CC BY-SA 3.0)',
    image: '/src/assets/images/golden_roof_courtyard.webp',
  },
  {
    id: 'moat-cloud-wall',
    number: '03',
    x: 68,
    y: 66,
    name: {
      en: 'Diyawadana Moat & Walakulu Bamma',
      si: 'දිය අගල සහ වලාකුළු බැම්ම',
    },
    category: {
      en: 'Perimeter Masonry · Late Kandyan Period',
      si: 'ප්‍රාකාර නිර්මාණය · උඩරට අවසන් යුගය',
    },
    significance: {
      en: 'Formed a ceremonial and defensive perimeter around the palace-temple complex, linking the sanctuary visually with Kandy Lake.',
      si: 'මාලිගා පරිශ්‍රයේ ආරක්ෂාව සහ අලංකාරය සඳහා නිර්මාණය කළ අතර නුවර වැව සමඟ දෘශ්‍යමය සම්බන්ධතාවක් ගොඩනඟයි.',
    },
    description: {
      en: 'The white-washed Cloud Wall (Walakulu Bamma) features sculpted stepped merlons pierced with triangular oil-lamp niches that glow softly during evening pujas and Poya nights.',
      si: 'සුදු හුණු ආලේපිත වලාකුළු බැම්මේ පහන් දැල්වීම සඳහා ත්‍රිකෝණාකාර කුහර සකසා ඇති අතර පොහොය රාත්‍රීන්හිදී එය ඉතා දර්ශනීය වේ.',
    },
    credit: 'Sandali.L.Kumarasinghe · Wikimedia Commons (CC BY-SA 4.0)',
    image: '/src/assets/images/moat_walakulu_bamma_sandali.webp',
  },
  {
    id: 'mahawahalkada',
    number: '04',
    x: 12,
    y: 49,
    name: {
      en: 'Mahawahalkada Ceremonial Entrance',
      si: 'මහාවාහල්කඩ ප්‍රධාන පිවිසුම',
    },
    category: {
      en: 'Ceremonial Gateway & Stone Bridge',
      si: 'ප්‍රධාන දොරටුව සහ ශෛලමය පාලම',
    },
    significance: {
      en: 'The monumental stone bridge and stepped gateway guiding devotees across the moat into the sacred precincts.',
      si: 'දිය අගල හරහා පූජනීය මළුව වෙත බැතිමතුන් පිවිසෙන ප්‍රධාන ශෛලමය පාලම හා දොරටුවයි.',
    },
    description: {
      en: 'Flanked by carved stone balustrades and approached along a tree-lined avenue, the Mahawahalkada marks the serene transition from civic Kandy into sacred temple grounds.',
      si: 'ශෛලමය කොරවක්ගල් සහ ගජසිංහ කැටයම් වලින් සමන්විත මෙම පිවිසුම ලෞකික පරිසරයේ සිට පූජනීය මළුව වෙත ප්‍රවේශ වන ස්ථානයයි.',
    },
    credit: 'Dan Lundberg · Wikimedia Commons (CC BY-SA 2.0)',
    image: '/src/assets/images/temple_entrance_mahawahalkada.webp',
  },
  {
    id: 'kandyan-carvings',
    number: '05',
    x: 34,
    y: 46,
    name: {
      en: 'Kandyan Carvings, Courtyard & Joinery',
      si: 'උඩරට කැටයම්, මළුව සහ දැව කර්මාන්තය',
    },
    category: {
      en: 'Woodwork, Murals & Carved Stonework',
      si: 'දැව කර්මාන්තය, බිතුසිතුවම් සහ ශෛලමය කැටයම්',
    },
    significance: {
      en: 'Preserves centuries-old Sri Lankan hardwood Pekada capitals, Makara Torana stone arches, painted lotus friezes, and gilded inner sanctum portals.',
      si: 'පෞරාණික ශ්‍රී ලාංකේය පේකඩ දැව කැටයම්, මකර තොරණ, නෙළුම් මල් සිත්තම් සහ ඇතුළු මැදුරේ කලා ශිල්ප විදහා දක්වයි.',
    },
    description: {
      en: 'Across the Hewisi Mandapaya courtyard and upper galleries, master craftsmen carved lotus medallions, Liya Vela floral vines, and mythical guardians into wood and stone.',
      si: 'හේවිසි මණ්ඩප මළුව සහ උඩුමහල් ගැලරි පුරා නෙළුම් මල්, ලියවැල් මෝස්තර සහ මකර තොරණ කැටයම් අලංකාරව නිමවා ඇත.',
    },
    credit: 'Daniel Liabeuf · Wikimedia Commons (CC BY-SA 3.0)',
    image: '/src/assets/images/inner_sanctum_carvings.webp',
  },
];
