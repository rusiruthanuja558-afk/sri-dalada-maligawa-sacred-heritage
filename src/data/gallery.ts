export type GalleryCategory =
  | 'all'
  | 'exterior'
  | 'golden-roof'
  | 'architecture'
  | 'courtyards'
  | 'kandyan-heritage'
  | 'perahera'
  | 'traditional-art'
  | 'landscape';

export interface GalleryCategoryOption {
  id: GalleryCategory;
  label: {
    en: string;
    si: string;
  };
}

export interface GalleryPlate {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  title: {
    en: string;
    si: string;
  };
  caption: {
    en: string;
    si: string;
  };
  credit: {
    en: string;
    si: string;
  };
  license: string;
  commonsUrl: string;
  image: string;
  aspect: 'wide' | 'tall' | 'square';
  focalPosition?: string;
}

export const GALLERY_CATEGORIES: GalleryCategoryOption[] = [
  { id: 'all', label: { en: 'All Photographs', si: 'සියලුම ඡායාරූප' } },
  { id: 'exterior', label: { en: 'Temple Exterior', si: 'බාහිර පෙනුම' } },
  { id: 'golden-roof', label: { en: 'Golden Roof', si: 'රන් වියන' } },
  { id: 'architecture', label: { en: 'Architecture', si: 'වාස්තු විද්‍යාව' } },
  { id: 'courtyards', label: { en: 'Sacred Courtyards', si: 'පූජනීය මළු' } },
  { id: 'kandyan-heritage', label: { en: 'Kandyan Heritage', si: 'උඩරට උරුමය' } },
  { id: 'perahera', label: { en: 'Esala Perahera', si: 'ඇසළ පෙරහැර' } },
  { id: 'traditional-art', label: { en: 'Traditional Art', si: 'සාම්ප්‍රදායික කලා' } },
  { id: 'landscape', label: { en: 'Kandy Landscape', si: 'මහනුවර පරිසරය' } },
];

export const GALLERY_PLATES: GalleryPlate[] = [
  {
    id: 'photo-exterior-panorama',
    category: 'exterior',
    title: {
      en: 'Sri Dalada Maligawa Lakeside Elevation',
      si: 'ශ්‍රී දළදා මාලිගාවේ සම්පූර්ණ බාහිර දසුන',
    },
    caption: {
      en: 'Authentic exterior view of Sri Dalada Maligawa showcasing the white-washed Walakulu Bamma wall, octagonal Paththirippuwa, and golden roof behind.',
      si: 'සුදු වලාකුළු බැම්ම, අෂ්ටාශ්‍ර පත්තිරිප්පුව සහ රන් වියන දැක්වෙන ශ්‍රී දළදා මාලිගාවේ සැබෑ බාහිර ඡායාරූපය.',
    },
    credit: {
      en: 'Photo by Koshy Koshy · Wikimedia Commons',
      si: 'ඡායාරූපය: Koshy Koshy · Wikimedia Commons',
    },
    license: 'CC BY 2.0',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Temple_of_the_Tooth,_Kandy.jpg',
    image: '/src/assets/images/temple_tooth_kandy_panorama.webp',
    aspect: 'wide',
  },
  {
    id: 'photo-golden-roof-courtyard',
    category: 'golden-roof',
    title: {
      en: 'Ran Viyana Above the Inner Shrine',
      si: 'ඇතුළු මැදුරට ඉහළින් දිදුලන රන් වියන',
    },
    caption: {
      en: 'The gilded Ran Viyana canopy gleaming above the Vadahitina Maligawa inner relic pavilion, viewed across the sacred courtyard.',
      si: 'පූජනීය ඇතුළු මළුවේ සිට දිස්වන වැඩහිටින මාලිගයට ඉහළින් පිහිටි රන් වියන.',
    },
    credit: {
      en: 'Photo by Wouter Hagens · Wikimedia Commons',
      si: 'ඡායාරූපය: Wouter Hagens · Wikimedia Commons',
    },
    license: 'CC BY-SA 3.0',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Dalada_Maligawa_Sri_Lanka_C.jpg',
    image: '/src/assets/images/golden_roof_courtyard.webp',
    aspect: 'wide',
  },
  {
    id: 'photo-night-illuminated',
    category: 'exterior',
    title: {
      en: 'Illuminated Sanctuary on Randoli Perahera Night',
      si: 'රාත්‍රී ආලෝකයෙන් බබළන ශ්‍රී දළදා මාලිගාව',
    },
    caption: {
      en: 'The facade, cloud walls, and octagonal pavilion radiant with thousands of festive lights during the final Kandy Esala Randoli Perahera.',
      si: 'ඇසළ මහා රන්දෝලි පෙරහැර රාත්‍රියේදී විදුලි බුබුළු හා පහන් ආලෝකයෙන් දිදුලන මාලිගා පරිශ්‍රය.',
    },
    credit: {
      en: 'Photo by Ravi Prabhath Pattiyakumburage · Wikimedia Commons',
      si: 'ඡායාරූපය: Ravi Prabhath Pattiyakumburage · Wikimedia Commons',
    },
    license: 'CC BY-SA 3.0',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Kandy_Dalada_Maligawa_on_29.08.2015.jpg',
    image: '/src/assets/images/temple_night_illuminated.webp',
    aspect: 'wide',
  },
  {
    id: 'photo-dusk-exterior',
    category: 'exterior',
    title: {
      en: 'Twilight Over the Mahawahalkada & Paththirippuwa',
      si: 'සැඳෑ අහස යට මහාවාහල්කඩ හා පත්තිරිප්පුව',
    },
    caption: {
      en: 'Soft dusk light settling over the Mahawahalkada ceremonial gateway, Walakulu Bamma perimeter, and warm lamp-lit Paththirippuwa galleries.',
      si: 'සන්ධ්‍යා ආලෝකය මැද දිස්වන මහාවාහල්කඩ, වලාකුළු බැම්ම සහ පත්තිරිප්පුව.',
    },
    credit: {
      en: 'Photo by Krishantha Piyanandana · Wikimedia Commons',
      si: 'ඡායාරූපය: Krishantha Piyanandana · Wikimedia Commons',
    },
    license: 'CC BY-SA 4.0',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Relic_Tooth_Temple._Kandy,_Sri_Lanka.jpg',
    image: '/src/assets/images/temple_sunset_dusk.webp',
    aspect: 'square',
  },
  {
    id: 'photo-paththirippuwa-closeup',
    category: 'architecture',
    title: {
      en: 'Octagonal Galleries of the Paththirippuwa',
      si: 'පත්තිරිප්පුවේ අෂ්ටාශ්‍ර ගෘහ නිර්මාණ ශිල්පය',
    },
    caption: {
      en: 'Close-up architectural study of the octagonal Paththirippuwa built under King Sri Wickrama Rajasinha, photographed beside lotus offerings.',
      si: 'ශ්‍රී වික්‍රම රාජසිංහ රජු විසින් ඉදිකරන ලද පත්තිරිප්පුවේ සමීප වාස්තු විද්‍යා දසුන.',
    },
    credit: {
      en: 'Photo by Shenalit · Wikimedia Commons',
      si: 'ඡායාරූපය: Shenalit · Wikimedia Commons',
    },
    license: 'CC BY-SA 4.0',
    commonsUrl:
      'https://commons.wikimedia.org/wiki/File:Sri_Dalada_Maligawa_or_the_Temple_of_the_Sacred_Tooth_Relic_closup.jpg',
    image: '/src/assets/images/paththirippuwa_closeup_shenalit.webp',
    aspect: 'square',
  },
  {
    id: 'photo-moat-reflection',
    category: 'architecture',
    title: {
      en: 'Diyawadana Moat & Cloud Wall Perimeter',
      si: 'දිය අගල සහ වලාකුළු බැම්ම',
    },
    caption: {
      en: 'Tranquil reflection of the stepped white masonry fortifications and octagonal tower across the defensive temple moat.',
      si: 'දිය අගල මත පතිත වන සුදු ප්‍රාකාරයේ සහ පත්තිරිප්පුවේ ඡායාරූපය.',
    },
    credit: {
      en: 'Photo by Sandali.L.Kumarasinghe · Wikimedia Commons',
      si: 'ඡායාරූපය: Sandali.L.Kumarasinghe · Wikimedia Commons',
    },
    license: 'CC BY-SA 4.0',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Dalada_Maaligawa_Sri_Lanka.jpg',
    image: '/src/assets/images/moat_walakulu_bamma_sandali.webp',
    aspect: 'tall',
  },
  {
    id: 'photo-entrance-bridge',
    category: 'architecture',
    title: {
      en: 'Ceremonial Entrance & Golden Roof Vista',
      si: 'ප්‍රධාන පිවිසුම් පාලම සහ රන් වියන',
    },
    caption: {
      en: 'Buddhist flags lining the stone entrance avenue leading directly toward the Paththirippuwa and sunlit golden canopy roof.',
      si: 'බෞද්ධ කොඩිවලින් සරසන ලද ප්‍රධාන පිවිසුම් මාර්ගය ඔස්සේ දිස්වන පත්තිරිප්පුව හා රන් වියන.',
    },
    credit: {
      en: 'Photo by Dan Lundberg · Wikimedia Commons',
      si: 'ඡායාරූපය: Dan Lundberg · Wikimedia Commons',
    },
    license: 'CC BY-SA 2.0',
    commonsUrl:
      'https://commons.wikimedia.org/wiki/File:20160125_Sri_Lanka_3877_Kandy_sRGB_(25649761322).jpg',
    image: '/src/assets/images/temple_entrance_mahawahalkada.webp',
    aspect: 'square',
  },
  {
    id: 'photo-hewisi-courtyard',
    category: 'courtyards',
    title: {
      en: 'Hewisi Mandapaya Drum Hall Courtyard',
      si: 'හේවිසි මණ්ඩප මළුව',
    },
    caption: {
      en: 'Interior colonnade of the Hewisi Mandapaya courtyard featuring carved stone bases, timber pillars, and four-sided Pekada bracket capitals.',
      si: 'ශෛලමය පාදම්, දැව කුළුණු සහ පේකඩ කැටයම් සහිත හේවිසි මණ්ඩප මළුව.',
    },
    credit: {
      en: 'Photo by Balou46 · Wikimedia Commons',
      si: 'ඡායාරූපය: Balou46 · Wikimedia Commons',
    },
    license: 'CC BY-SA 3.0',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:LK-kandy-zahntempel-innen-3.jpg',
    image: '/src/assets/images/hewisi_courtyard.webp',
    aspect: 'square',
  },
  {
    id: 'photo-lotus-devotion',
    category: 'kandyan-heritage',
    title: {
      en: 'Lotus Offerings & Sacred Moat',
      si: 'නෙළුම් මල් පූජාවන් සහ පූජනීය පරිශ්‍රය',
    },
    caption: {
      en: 'Fresh pink and white lotus blossoms held in devotion overlooking the moat and the hillside forest behind the sanctuary.',
      si: 'පූජාව සඳහා රැගෙන ආ නෙළුම් මල් අතරින් දිස්වන දිය අගල සහ පත්තිරිප්පුව.',
    },
    credit: {
      en: 'Photo by Shenalit · Wikimedia Commons',
      si: 'ඡායාරූපය: Shenalit · Wikimedia Commons',
    },
    license: 'CC BY-SA 4.0',
    commonsUrl:
      'https://commons.wikimedia.org/wiki/File:Sri_Dalada_Maligawa_or_the_Temple_of_the_Sacred_Tooth_Relic.jpg',
    image: '/src/assets/images/paththirippuwa_lotus_foreground.webp',
    aspect: 'square',
  },
  {
    id: 'photo-magul-maduwa',
    category: 'kandyan-heritage',
    title: {
      en: 'Magul Maduwa Royal Audience Hall',
      si: 'මඟුල් මඩුව (රාජකීය ප්‍රේක්ෂක ශාලාව)',
    },
    caption: {
      en: 'Historic open-air timber hall with intricately carved Halmilla pillars in the royal palace courtyard adjacent to Sri Dalada Maligawa.',
      si: 'දළදා මාලිගා පරිශ්‍රයේ පිහිටි කැටයම් කළ හල්මිල්ල දැව කුළුණු සහිත ඓතිහාසික මඟුල් මඩුව.',
    },
    credit: {
      en: 'Photo by L Manju · Wikimedia Commons',
      si: 'ඡායාරූපය: L Manju · Wikimedia Commons',
    },
    license: 'CC BY-SA 4.0',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Magul_Maduwa,_Kandy.jpg',
    image: '/src/assets/images/magul_maduwa_kandy.webp',
    aspect: 'wide',
  },
  {
    id: 'photo-esala-elephants',
    category: 'perahera',
    title: {
      en: 'Caparisoned Ceremonial Tuskers at Esala Perahera',
      si: 'මහනුවර ඇසළ පෙරහැරේ සරසන ලද හස්තිරාජයන්',
    },
    caption: {
      en: 'Majestic elephants adorned in illuminated embroidered vestments advancing beneath the golden canopy during the nocturnal Kandy Esala Perahera.',
      si: 'විදුලි ආලෝකයෙන් හා විසිතුරු ඇඳුමින් සැරසී පෙරහැරේ ගමන් ගන්නා හස්තිරාජයන්.',
    },
    credit: {
      en: 'Photo by Daniel Liabeuf · Wikimedia Commons',
      si: 'ඡායාරූපය: Daniel Liabeuf · Wikimedia Commons',
    },
    license: 'CC BY-SA 3.0',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Elephants_of_Kandy_Esala_Perahera.jpg',
    image: '/src/assets/images/perahera_elephants.webp',
    aspect: 'wide',
  },
  {
    id: 'photo-ves-dancers-drummers',
    category: 'perahera',
    title: {
      en: 'Kandyan Ves Dancers & Geta Bera Drummers',
      si: 'උඩරට වෙස් නැටුම් සහ ගැටබෙර වාදකයින්',
    },
    caption: {
      en: 'Traditional Kandyan Ves dancers in silver headdress regalia performing alongside hereditary Geta Bera drummers.',
      si: 'රිදී වෙස් තට්ටු පැළඳි උඩරට නර්තන ශිල්පීන් සහ ගැටබෙර වාදකයින්.',
    },
    credit: {
      en: 'Photo by Jerzy Strzelecki · Wikimedia Commons',
      si: 'ඡායාරූපය: Jerzy Strzelecki · Wikimedia Commons',
    },
    license: 'CC BY 3.0',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Dance-SriLanka5(js).jpg',
    image: '/src/assets/images/perahera_ves_dancers_drummers.webp',
    aspect: 'square',
  },
  {
    id: 'photo-makara-stonework',
    category: 'traditional-art',
    title: {
      en: 'Carved Makara Torana & Guardian Stonework',
      si: 'මකර තොරණ සහ මුරගල් ශෛලමය කැටයම්',
    },
    caption: {
      en: 'Intricate Kandyan relief carvings of mythical Makara arches and guardian figures framing an inner doorway of Sri Dalada Maligawa.',
      si: 'දළදා මාලිගාවේ ඇතුළු දොරටුව අලංකාර කරන මකර තොරණ සහ මුරගල් කැටයම්.',
    },
    credit: {
      en: 'Photo by Idobi · Wikimedia Commons',
      si: 'ඡායාරූපය: Idobi · Wikimedia Commons',
    },
    license: 'CC BY-SA 3.0',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Kandy_0945.jpg',
    image: '/src/assets/images/kandyan_makara_stonework.webp',
    aspect: 'square',
  },
  {
    id: 'photo-entrance-frieze',
    category: 'traditional-art',
    title: {
      en: 'Traditional Lotus Ceiling & Processional Mural',
      si: 'නෙළුම් මල් සිවිලිම සහ පෙරහැර බිතුසිතුවම්',
    },
    caption: {
      en: 'Vaulted ceiling along the temple entrance corridor painted with geometric lotus medallions above a crimson frieze depicting musicians and dancers.',
      si: 'පිවිසුම් මඟෙහි සිවිලිමේ ඇඳි නෙළුම් මල් රටා සහ සාම්ප්‍රදායික පෙරහැර බිතුසිතුවම්.',
    },
    credit: {
      en: 'Photo by Dinkum · Wikimedia Commons',
      si: 'ඡායාරූපය: Dinkum · Wikimedia Commons',
    },
    license: 'CC BY-SA 3.0',
    commonsUrl:
      "https://commons.wikimedia.org/wiki/File:Frise_dans_l'entrée_du_temple_Sri_Dalada_Maligawa.jpg",
    image: '/src/assets/images/kandyan_entrance_frieze.webp',
    aspect: 'square',
  },
  {
    id: 'photo-inner-carvings',
    category: 'traditional-art',
    title: {
      en: 'Inner Sanctum Columns, Ivory & Gilded Details',
      si: 'ඇතුළු මැදුරේ කැටයම් කළ කුළුණු සහ ස්වර්ණමය අලංකරණ',
    },
    caption: {
      en: 'Polychrome painted pillars, ceremonial ivory tusks, and gilded balustrades surrounding the historic inner sanctum chamber.',
      si: 'විචිත්‍රවත් සිතුවම් කළ කුළුණු, ඇත් දළ සහ රන් වැටෙන් සමන්විත ඇතුළු මැදුර.',
    },
    credit: {
      en: 'Photo by Daniel Liabeuf · Wikimedia Commons',
      si: 'ඡායාරූපය: Daniel Liabeuf · Wikimedia Commons',
    },
    license: 'CC BY-SA 3.0',
    commonsUrl:
      'https://commons.wikimedia.org/wiki/File:Inside_the_Temple_of_the_Sacred_Tooth.jpg',
    image: '/src/assets/images/inner_sanctum_carvings.webp',
    aspect: 'square',
  },
  {
    id: 'photo-kandy-unesco-panorama',
    category: 'landscape',
    title: {
      en: 'Sacred City of Kandy & Kandy Lake',
      si: 'මහනුවර පූජනීය නගරය සහ නුවර වැව',
    },
    caption: {
      en: 'Hillside panorama looking across Kandy Lake toward Sri Dalada Maligawa nestled below Udawattakele Sanctuary.',
      si: 'නුවර වැව සහ උඩවත්තකැලේ කඳුවැටිය අතර පිහිටි ශ්‍රී දළදා මාලිගා පරිශ්‍රයේ පුළුල් දසුන.',
    },
    credit: {
      en: 'Photo by Niranjan Ramamurthy · Wikimedia Commons',
      si: 'ඡායාරූපය: Niranjan Ramamurthy · Wikimedia Commons',
    },
    license: 'CC BY-SA 4.0',
    commonsUrl:
      'https://commons.wikimedia.org/wiki/File:Kandy_Lake_and_the_Temple_of_the_Sacred_Tooth_Relic,_Kandy.jpg',
    image: '/src/assets/images/kandy_lake_unesco_panorama.webp',
    aspect: 'wide',
  },
  {
    id: 'photo-evening-sky-veranda',
    category: 'landscape',
    title: {
      en: 'Golden Sunset from the Temple Veranda',
      si: 'මාලිගා සඳලුතලයෙන් දිස්වන සැඳෑ හිරු',
    },
    caption: {
      en: 'Warm sunset light glowing across Kandyan clay roof tiles and silhouettes above Kandy Lake.',
      si: 'මහනුවර උළු වහලවල් සහ නුවර වැවට ඉහළින් දිස්වන සන්ධ්‍යා හිරු රැස්.',
    },
    credit: {
      en: 'Photo by Lalith nawarathna1 · Wikimedia Commons',
      si: 'ඡායාරූපය: Lalith nawarathna1 · Wikimedia Commons',
    },
    license: 'CC BY-SA 4.0',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Evening_sky_at_temple_of_tooth_Kandy.jpg',
    image: '/src/assets/images/temple_evening_sky.webp',
    aspect: 'square',
  },
];
