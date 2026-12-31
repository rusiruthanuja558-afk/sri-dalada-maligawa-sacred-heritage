export interface ImageCreditEntry {
  id: string;
  image: string;
  subject: {
    en: string;
    si: string;
  };
  photographer: string;
  license: string;
  licenseUrl: string;
  commonsFileTitle: string;
  commonsUrl: string;
}

export const IMAGE_CREDITS: ImageCreditEntry[] = [
  {
    id: 'temple_tooth_kandy_panorama',
    image: '/src/assets/images/temple_tooth_kandy_panorama.webp',
    subject: {
      en: 'Sri Dalada Maligawa Exterior & Cloud Wall Panorama',
      si: 'ශ්‍රී දළදා මාලිගාවේ බාහිර පෙනුම හා වලාකුළු බැම්ම',
    },
    photographer: 'Koshy Koshy',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    commonsFileTitle: 'File:Temple of the Tooth, Kandy.jpg',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Temple_of_the_Tooth,_Kandy.jpg',
  },
  {
    id: 'golden_roof_courtyard',
    image: '/src/assets/images/golden_roof_courtyard.webp',
    subject: {
      en: 'Ran Viyana (Golden Roof) Above the Inner Sanctuary Courtyard',
      si: 'ඇතුළු මැදුරට ඉහළින් දිදුලන රන් වියන',
    },
    photographer: 'Wouter Hagens',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    commonsFileTitle: 'File:Dalada Maligawa Sri Lanka C.jpg',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Dalada_Maligawa_Sri_Lanka_C.jpg',
  },
  {
    id: 'temple_sunset_dusk',
    image: '/src/assets/images/temple_sunset_dusk.webp',
    subject: {
      en: 'Sri Dalada Maligawa Exterior at Dusk & Mahawahalkada',
      si: 'සැඳෑ අහස යට ශ්‍රී දළදා මාලිගාව',
    },
    photographer: 'Krishantha Piyanandana',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    commonsFileTitle: 'File:Relic Tooth Temple. Kandy, Sri Lanka.jpg',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Relic_Tooth_Temple._Kandy,_Sri_Lanka.jpg',
  },
  {
    id: 'temple_night_illuminated',
    image: '/src/assets/images/temple_night_illuminated.webp',
    subject: {
      en: 'Sri Dalada Maligawa Illuminated at Night (Esala Randoli Perahera)',
      si: 'රාත්‍රී ආලෝකයෙන් බබළන ශ්‍රී දළදා මාලිගාව',
    },
    photographer: 'Ravi Prabhath Pattiyakumburage',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    commonsFileTitle: 'File:Kandy Dalada Maligawa on 29.08.2015.jpg',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Kandy_Dalada_Maligawa_on_29.08.2015.jpg',
  },
  {
    id: 'temple_evening_sky',
    image: '/src/assets/images/temple_evening_sky.webp',
    subject: {
      en: 'Sunset Glow Seen from Sri Dalada Maligawa Timber Eaves',
      si: 'මාලිගා පරිශ්‍රයේ සිට දිස්වන සැඳෑ හිරු බැස යාම',
    },
    photographer: 'Lalith nawarathna1',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    commonsFileTitle: 'File:Evening sky at temple of tooth Kandy.jpg',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Evening_sky_at_temple_of_tooth_Kandy.jpg',
  },
  {
    id: 'paththirippuwa_lotus_foreground',
    image: '/src/assets/images/paththirippuwa_lotus_foreground.webp',
    subject: {
      en: 'Lotus Offerings Overlooking the Moat & Paththirippuwa',
      si: 'නෙළුම් මල් පූජාවන් හා දිය අගල අසල පත්තිරිප්පුව',
    },
    photographer: 'Shenalit',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    commonsFileTitle: 'File:Sri Dalada Maligawa or the Temple of the Sacred Tooth Relic.jpg',
    commonsUrl:
      'https://commons.wikimedia.org/wiki/File:Sri_Dalada_Maligawa_or_the_Temple_of_the_Sacred_Tooth_Relic.jpg',
  },
  {
    id: 'paththirippuwa_closeup_shenalit',
    image: '/src/assets/images/paththirippuwa_closeup_shenalit.webp',
    subject: {
      en: 'Paththirippuwa Octagonal Gallery Architectural Close-up',
      si: 'පත්තිරිප්පුව අෂ්ටාශ්‍ර මණ්ඩපයේ සමීප දසුන',
    },
    photographer: 'Shenalit',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    commonsFileTitle: 'File:Sri Dalada Maligawa or the Temple of the Sacred Tooth Relic closup.jpg',
    commonsUrl:
      'https://commons.wikimedia.org/wiki/File:Sri_Dalada_Maligawa_or_the_Temple_of_the_Sacred_Tooth_Relic_closup.jpg',
  },
  {
    id: 'moat_walakulu_bamma_sandali',
    image: '/src/assets/images/moat_walakulu_bamma_sandali.webp',
    subject: {
      en: 'Diyawadana Moat & Stepped Walakulu Bamma Wall',
      si: 'දිය අගල සහ වලාකුළු බැම්ම',
    },
    photographer: 'Sandali.L.Kumarasinghe',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    commonsFileTitle: 'File:Dalada Maaligawa Sri Lanka.jpg',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Dalada_Maaligawa_Sri_Lanka.jpg',
  },
  {
    id: 'paththirippuwa_architecture_main',
    image: '/src/assets/images/paththirippuwa_architecture_main.webp',
    subject: {
      en: 'Full Exterior Architectural Profile of Sri Dalada Maligawa',
      si: 'ශ්‍රී දළදා මාලිගාවේ සම්පූර්ණ බාහිර වාස්තු විද්‍යා පෙනුම',
    },
    photographer: 'Bergentroll',
    license: 'CC0 1.0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    commonsFileTitle: 'File:Sri Dalada Maligawa 2567.jpg',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Sri_Dalada_Maligawa_2567.jpg',
  },
  {
    id: 'temple_entrance_mahawahalkada',
    image: '/src/assets/images/temple_entrance_mahawahalkada.webp',
    subject: {
      en: 'Ceremonial Entrance Bridge & Golden Canopy Vista',
      si: 'ප්‍රධාන පිවිසුම් මඟ, පත්තිරිප්පුව සහ රන් වියන',
    },
    photographer: 'Dan Lundberg',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
    commonsFileTitle: 'File:20160125 Sri Lanka 3877 Kandy sRGB (25649761322).jpg',
    commonsUrl:
      'https://commons.wikimedia.org/wiki/File:20160125_Sri_Lanka_3877_Kandy_sRGB_(25649761322).jpg',
  },
  {
    id: 'inner_sanctum_carvings',
    image: '/src/assets/images/inner_sanctum_carvings.webp',
    subject: {
      en: 'Carved Inner Shrine Columns, Tusks & Gilded Sanctuary Entrance',
      si: 'ඇතුළු මැදුරේ කැටයම් කළ කුළුණු සහ ස්වර්ණමය දොරටුව',
    },
    photographer: 'Daniel Liabeuf',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    commonsFileTitle: 'File:Inside the Temple of the Sacred Tooth.jpg',
    commonsUrl:
      'https://commons.wikimedia.org/wiki/File:Inside_the_Temple_of_the_Sacred_Tooth.jpg',
  },
  {
    id: 'hewisi_courtyard',
    image: '/src/assets/images/hewisi_courtyard.webp',
    subject: {
      en: 'Hewisi Mandapaya Courtyard & Carved Pekada Timber Capitals',
      si: 'හේවිසි මණ්ඩප මළුව සහ පේකඩ දැව කැටයම්',
    },
    photographer: 'Balou46',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    commonsFileTitle: 'File:LK-kandy-zahntempel-innen-3.jpg',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:LK-kandy-zahntempel-innen-3.jpg',
  },
  {
    id: 'kandyan_makara_stonework',
    image: '/src/assets/images/kandyan_makara_stonework.webp',
    subject: {
      en: 'Carved Makara Torana Stone Threshold & Guardian Reliefs',
      si: 'මකර තොරණ ශෛලමය දොරටුව සහ මුරගල් කැටයම්',
    },
    photographer: 'Idobi',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    commonsFileTitle: 'File:Kandy 0945.jpg',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Kandy_0945.jpg',
  },
  {
    id: 'kandyan_entrance_frieze',
    image: '/src/assets/images/kandyan_entrance_frieze.webp',
    subject: {
      en: 'Ambarawa Entrance Lotus Ceiling & Processional Mural Frieze',
      si: 'අම්බරාව පිවිසුමේ නෙළුම් මල් සිවිලිම සහ පෙරහැර බිතුසිතුවම්',
    },
    photographer: 'Dinkum',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    commonsFileTitle: "File:Frise dans l'entrée du temple Sri Dalada Maligawa.jpg",
    commonsUrl:
      "https://commons.wikimedia.org/wiki/File:Frise_dans_l'entrée_du_temple_Sri_Dalada_Maligawa.jpg",
  },
  {
    id: 'magul_maduwa_kandy',
    image: '/src/assets/images/magul_maduwa_kandy.webp',
    subject: {
      en: 'Magul Maduwa (Royal Audience Hall) in the Temple Precinct',
      si: 'මඟුල් මඩුව (රාජකීය ප්‍රේක්ෂක ශාලාව)',
    },
    photographer: 'L Manju',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    commonsFileTitle: 'File:Magul Maduwa, Kandy.jpg',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Magul_Maduwa,_Kandy.jpg',
  },
  {
    id: 'perahera_elephants',
    image: '/src/assets/images/perahera_elephants.webp',
    subject: {
      en: 'Illuminated Ceremonial Tuskers at the Kandy Esala Perahera',
      si: 'මහනුවර ඇසළ පෙරහැරේ අලංකාර කළ හස්තිරාජයන්',
    },
    photographer: 'Daniel Liabeuf',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    commonsFileTitle: 'File:Elephants of Kandy Esala Perahera.jpg',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Elephants_of_Kandy_Esala_Perahera.jpg',
  },
  {
    id: 'perahera_ves_dancers_drummers',
    image: '/src/assets/images/perahera_ves_dancers_drummers.webp',
    subject: {
      en: 'Traditional Kandyan Ves Dancers & Geta Bera Drummers',
      si: 'උඩරට වෙස් නැටුම් ශිල්පීන් සහ ගැටබෙර වාදකයින්',
    },
    photographer: 'Jerzy Strzelecki',
    license: 'CC BY 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/3.0',
    commonsFileTitle: 'File:Dance-SriLanka5(js).jpg',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Dance-SriLanka5(js).jpg',
  },
  {
    id: 'perahera_fire_procession',
    image: '/src/assets/images/perahera_fire_procession.webp',
    subject: {
      en: 'Nocturnal Fire Performers at the Kandy Esala Perahera',
      si: 'මහනුවර ඇසළ පෙරහැරේ රාත්‍රී ගිනි බෝල නර්තනය',
    },
    photographer: 'Sachin Kaveesha Fernando',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    commonsFileTitle: 'File:Fire spirals was captured at Kandy Esala Perahera in Sri Lanka.jpg',
    commonsUrl:
      'https://commons.wikimedia.org/wiki/File:Fire_spirals_was_captured_at_Kandy_Esala_Perahera_in_Sri_Lanka.jpg',
  },
  {
    id: 'kandy_lake_unesco_panorama',
    image: '/src/assets/images/kandy_lake_unesco_panorama.webp',
    subject: {
      en: 'Sacred City of Kandy, Kandy Lake & Sri Dalada Maligawa Panorama',
      si: 'මහනුවර පූජනීය නගරය සහ නුවර වැව අභියස දළදා මැදුර',
    },
    photographer: 'Niranjan Ramamurthy',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    commonsFileTitle: 'File:Kandy Lake and the Temple of the Sacred Tooth Relic, Kandy.jpg',
    commonsUrl:
      'https://commons.wikimedia.org/wiki/File:Kandy_Lake_and_the_Temple_of_the_Sacred_Tooth_Relic,_Kandy.jpg',
  },
];
