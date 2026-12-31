export interface RoyalEra {
  id: string;
  period: string;
  monarchOrEra: {
    en: string;
    si: string;
  };
  title: {
    en: string;
    si: string;
  };
  summary: {
    en: string;
    si: string;
  };
  architecturalLegacy: {
    en: string;
    si: string;
  };
  image: string;
}

export const ROYAL_ERAS: RoyalEra[] = [
  {
    id: 'vimaladharmasuriya-i',
    period: '1592 – 1604 CE',
    monarchOrEra: {
      en: 'King Vimaladharmasuriya I',
      si: 'පළමුවන විමලධර්මසූරිය රජතුමා',
    },
    title: {
      en: 'Founding of the Kandyan Sanctuary',
      si: 'සෙංකඩගල දළදා මැදුරේ ආරම්භය',
    },
    summary: {
      en: 'After consolidating the Kingdom of Kandy, King Vimaladharmasuriya I brought the Sacred Tooth Relic from Delgamuwa to Senkadagala and constructed the first two-storeyed Tooth Relic temple beside the royal palace.',
      si: 'සෙංකඩගල රාජධානිය ස්ථාවර කිරීමෙන් පසු පළමුවන විමලධර්මසූරිය රජු දෙල්ගමුවේ සිට දන්ත ධාතූන් වහන්සේ මහනුවරට වැඩමවා රාජකීය මාලිගය අසල දෙමහල් දළදා මැදුර ඉදිකළේය.',
    },
    architecturalLegacy: {
      en: 'Established the sacred spatial bond between royal court and relic sanctuary.',
      si: 'රාජ මාලිගය සහ දළදා මැදුර අතර ඓතිහාසික සම්බන්ධතාව ස්ථාපිත කළේය.',
    },
    image: '/src/assets/images/temple_tooth_kandy_panorama.webp',
  },
  {
    id: 'vimaladharmasuriya-ii-narendrasinha',
    period: '1687 – 1739 CE',
    monarchOrEra: {
      en: 'King Vimaladharmasuriya II & King Sri Vira Parakrama Narendra Sinha',
      si: 'දෙවන විමලධර්මසූරිය හා ශ්‍රී වීර පරාක්‍රම නරේන්ද්‍රසිංහ රජවරු',
    },
    title: {
      en: 'Building the Surviving Inner Shrine',
      si: 'වත්මන් ඇතුළු මැදුර ගොඩනැඟීම',
    },
    summary: {
      en: 'King Vimaladharmasuriya II erected a three-storeyed shrine, later rebuilt as a resilient two-storeyed inner sanctuary (Vadahitina Maligawa) by his son Narendra Sinha—forming the core still standing today.',
      si: 'දෙවන විමලධර්මසූරිය රජු තෙමහල් මැදුරක් ඉදිකළ අතර, ඔහුගේ පුත් නරේන්ද්‍රසිංහ රජු වර්තමානයේ පවතින දෙමහල් ඇතුළු මැදුර නිර්මාණය කළේය.',
    },
    architecturalLegacy: {
      en: 'Carved timber doorways, silver-inlaid panels, and Kandyan mural traditions.',
      si: 'දැව කැටයම් දොරටු, රිදී කැටයම් සහ උඩරට බිතුසිතුවම් සම්ප්‍රදාය.',
    },
    image: '/src/assets/images/inner_sanctum_carvings.webp',
  },
  {
    id: 'kirthi-sri-rajasinha',
    period: '1747 – 1782 CE',
    monarchOrEra: {
      en: 'King Kirthi Sri Rajasinha',
      si: 'කීර්ති ශ්‍රී රාජසිංහ රජතුමා',
    },
    title: {
      en: 'Monastic Revival & The Esala Perahera',
      si: 'සසුන් ප්‍රබෝධය සහ ඇසළ පෙරහැර',
    },
    summary: {
      en: 'Under royal patronage, higher Buddhist ordination (Upasampada) was restored in 1753 with monks from Siam, and the Tooth Relic procession was united with the four Devale processions to shape the modern Esala Perahera.',
      si: '1753 දී සියම් දේශයෙන් උපසම්පදාව මෙරටට ගෙන එමින් ශාසනික ප්‍රබෝධයක් ඇති කළ අතර, දළදා පෙරහැර සිව් මහා දේවාල පෙරහැර සමඟ එක් කළේය.',
    },
    architecturalLegacy: {
      en: 'Patronage of monastic libraries, murals, and ceremonial royal processions.',
      si: 'විහාර පුස්තකාල, සිතුවම් කලාව සහ රාජකීය පෙරහැර සම්ප්‍රදාය පෝෂණය කළේය.',
    },
    image: '/src/assets/images/perahera_elephants.webp',
  },
  {
    id: 'sri-wickrama-rajasinha',
    period: '1798 – 1815 CE',
    monarchOrEra: {
      en: 'King Sri Wickrama Rajasinha',
      si: 'ශ්‍රී වික්‍රම රාජසිංහ රජතුමා',
    },
    title: {
      en: 'The Paththirippuwa & Kandy Lake',
      si: 'පත්තිරිප්පුව සහ නුවර වැව නිර්මාණය',
    },
    summary: {
      en: 'Working with master architect Devendra Mulachariya, the final Kandyan king commissioned the iconic octagonal Paththirippuwa pavilion, the Cloud Wall (Walakulu Bamma), the moat, and Kandy Lake.',
      si: 'දේවේන්ද්‍ර මූලාචාරීන්ගේ නිර්මාණ දායකත්වයෙන් අෂ්ටාශ්‍ර පත්තිරිප්පුව, වලාකුළු බැම්ම, දිය අගල සහ කිරි මුහුද (නුවර වැව) ඉදිකරන ලදී.',
    },
    architecturalLegacy: {
      en: 'Defined the enduring lakeside silhouette recognized across the world.',
      si: 'අදටත් ලොව පුරා ප්‍රකට මාලිගා බාහිර පෙනුම නිර්මාණය විය.',
    },
    image: '/src/assets/images/paththirippuwa_closeup_shenalit.webp',
  },
  {
    id: 'colonial-to-modern',
    period: '1815 CE – Present',
    monarchOrEra: {
      en: 'Custodianship & UNESCO Conservation',
      si: 'සාම්ප්‍රදායික භාරකාරත්වය සහ ලෝක උරුම සංරක්ෂණය',
    },
    title: {
      en: 'Enduring Preservation Across Centuries',
      si: 'සියවස් ගණනක් පුරා අඛණ්ඩ සංරක්ෂණය',
    },
    summary: {
      en: 'Following the 1815 Kandyan Convention, guardianship remained anchored in the Mahanayake Theras of Malwatte and Asgiriya Chapters alongside the Diyawadana Nilame, culminating in the 1988 UNESCO World Heritage inscription.',
      si: '1815 උඩරට ගිවිසුමෙන් පසුවද මල්වතු අස්ගිරි මහා නාහිමිවරුන් සහ දියවඩන නිලමේතුමා යටතේ සුරැකුණු මෙම පුදබිම 1988 දී යුනෙස්කෝ ලෝක උරුමයක් විය.',
    },
    architecturalLegacy: {
      en: 'Golden canopy (Ran Viyana) additions and meticulous heritage restoration.',
      si: 'රන් වියන ඉදිකිරීම සහ ඓතිහාසික වාස්තු විද්‍යා සංරක්ෂණය.',
    },
    image: '/src/assets/images/kandy_lake_unesco_panorama.webp',
  },
];
