import type { Language } from '../utils/heritageLogic';

export interface TranslationContent {
  meta: {
    studioPresents: string;
    studioFooterCredit: string;
    independentDisclaimer: string;
    artworkNote: string;
  };
  nav: {
    brand: string;
    home: string;
    sacredRelic: string;
    journey: string;
    history: string;
    architecture: string;
    traditions: string;
    perahera: string;
    gallery: string;
    visit: string;
    unesco: string;
    menuLabel: string;
    closeMenu: string;
  };
  intro: {
    presents: string;
    title: string;
    subtitle: string;
    skip: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    scrollPrompt: string;
    slides: Array<{
      plate: string;
      caption: string;
      image: string;
    }>;
  };
  ch01: {
    chapter: string;
    title: string;
    sinhalaTitle: string;
    lead: string;
    paragraphs: string[];
    distinctionNote: string;
    pillars: Array<{
      index: string;
      label: string;
      summary: string;
    }>;
    timelineMilestones: Array<{
      era: string;
      heading: string;
      detail: string;
    }>;
  };
  ch02: {
    chapter: string;
    title: string;
    subtitle: string;
    lead: string;
    chronicleLabel: string;
    traditionLabel: string;
    stops: Array<{
      id: string;
      name: string;
      region: string;
      period: string;
      summary: string;
      sourceType: 'tradition' | 'chronicle';
      x: number;
      y: number;
    }>;
  };
  ch03: {
    chapter: string;
    title: string;
    sinhalaTitle: string;
    lead: string;
    scrollHint: string;
  };
  ch04: {
    chapter: string;
    title: string;
    sinhalaTitle: string;
    lead: string;
    hotspotInstruction: string;
    significanceLabel: string;
    closePanel: string;
  };
  ch05: {
    chapter: string;
    title: string;
    sinhalaTitle: string;
    lead: string;
    cards: Array<{
      title: string;
      kicker: string;
      description: string;
    }>;
    scheduleNotice: string;
  };
  ch06: {
    chapter: string;
    title: string;
    sinhalaTitle: string;
    lead: string;
    panels: Array<{
      index: string;
      title: string;
      detail: string;
      image: string;
    }>;
  };
  ch07: {
    chapter: string;
    title: string;
    subtitle: string;
    lead: string;
    allCategories: string;
    previous: string;
    next: string;
    close: string;
    creditPrefix: string;
    slideLeft: string;
    slideRight: string;
    viewOriginal: string;
    creditsTitle: string;
    creditsLead: string;
  };
  ch08: {
    chapter: string;
    title: string;
    sinhalaTitle: string;
    lead: string;
    locationLabel: string;
    locationValue: string;
    coordinatesLabel: string;
    directionsCta: string;
    officialPortalCta: string;
    officialNotice: string;
    etiquetteTitle: string;
    etiquetteItems: Array<{
      title: string;
      detail: string;
    }>;
  };
  ch09: {
    chapter: string;
    title: string;
    subtitle: string;
    lead: string;
    inscriptionYear: string;
    criteriaLabel: string;
    unescoCta: string;
    pillars: Array<{
      title: string;
      detail: string;
    }>;
  };
  closing: {
    title: string;
    subtitle: string;
    sinhalaSubtitle: string;
    exploreAgain: string;
    backToTop: string;
  };
  footer: {
    tagline: string;
    sectionsTitle: string;
    resourcesTitle: string;
    officialTempleLink: string;
    unescoListingLink: string;
    creditsNote: string;
    languageLabel: string;
    developedBy: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  en: {
    meta: {
      studioPresents: 'RIXORA STUDIO PRESENTS',
      studioFooterCredit: 'Designed & Developed by RIXORA STUDIO',
      independentDisclaimer:
        'An independent digital heritage curation by RIXORA STUDIO. Not an official website of Sri Dalada Maligawa or UNESCO.',
      artworkNote:
        'All photographs on this site are authentic Creative Commons licensed images of Sri Dalada Maligawa and Kandy sourced from Wikimedia Commons.',
    },
    nav: {
      brand: 'Sri Dalada Maligawa',
      home: 'Home',
      sacredRelic: 'Sacred Relic',
      journey: 'Journey',
      history: 'History',
      architecture: 'Architecture',
      traditions: 'Traditions',
      perahera: 'Esala Perahera',
      gallery: 'Gallery',
      visit: 'Visit',
      unesco: 'UNESCO',
      menuLabel: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    intro: {
      presents: 'RIXORA STUDIO PRESENTS',
      title: 'SRI DALADA MALIGAWA',
      subtitle: 'Senkadagala · The Sacred Temple of the Tooth Relic',
      skip: 'Skip Intro',
    },
    hero: {
      eyebrow: 'Kandy, Sri Lanka · Digital Heritage Monograph',
      title: 'SRI DALADA MALIGAWA',
      subtitle: 'The Sacred Tooth Relic',
      description: 'A Timeless Legacy of Faith, Royalty and Sri Lankan Heritage.',
      primaryCta: 'Explore the Sacred Legacy',
      secondaryCta: 'Discover the History',
      scrollPrompt: 'Scroll to begin the chronicle',
      slides: [
        {
          plate: 'Plate I · Temple Panorama',
          caption: 'Sri Dalada Maligawa, Paththirippuwa & Walakulu Bamma · Photo: Koshy Koshy (CC BY 2.0)',
          image: '/src/assets/images/temple_tooth_kandy_panorama.webp',
        },
        {
          plate: 'Plate II · The Golden Roof',
          caption: 'Ran Viyana rising above the sacred inner courtyard · Photo: Wouter Hagens (CC BY-SA 3.0)',
          image: '/src/assets/images/golden_roof_courtyard.webp',
        },
        {
          plate: 'Plate III · Exterior at Dusk',
          caption: 'Mahawahalkada gateway & pavilion in evening light · Photo: Krishantha Piyanandana (CC BY-SA 4.0)',
          image: '/src/assets/images/temple_sunset_dusk.webp',
        },
        {
          plate: 'Plate IV · Illuminated at Night',
          caption: 'Sri Dalada Maligawa illuminated during Esala Randoli Perahera · Photo: Ravi Prabhath Pattiyakumburage (CC BY-SA 3.0)',
          image: '/src/assets/images/temple_night_illuminated.webp',
        },
      ],
    },
    ch01: {
      chapter: 'Chapter 01 · Sacred Foundation',
      title: 'THE SACRED RELIC',
      sinhalaTitle: 'පූජනීය දන්ත ධාතූන් වහන්සේ',
      lead:
        'For more than sixteen centuries on the island of Sri Lanka, the Sacred Left Canine Tooth Relic of the Gautama Buddha has stood at the spiritual and cultural heart of Buddhist civilization.',
      paragraphs: [
        'In Theravada Buddhist veneration, the Sacred Tooth Relic (Vama Danta Dhatu) is revered as a living emblem of the Buddha’s enlightenment and compassion. Within the inner sanctuary of Sri Dalada Maligawa, the relic remains sealed in nested golden caskets, honoured through unbroken daily observances rather than public display.',
        'Across ancient Sinhalese chronicles, stewardship of the Sacred Relic carried profound constitutional meaning. From Anuradhapura and Polonnaruwa to the mountain stronghold of Senkadagala (Kandy), sovereigns built dedicated relic temples directly beside their royal palaces—signifying that legitimate rule rested upon guardianship of the Dhamma.',
      ],
      distinctionNote:
        'Curatorial Note: Historical chronicle records (Dathavamsa, Culavamsa, and stone inscriptions) trace the relic’s political and architectural history in Sri Lanka from the 4th century CE onward, whereas devotional narratives of its pre-Lankan preservation belong to cherished Buddhist tradition.',
      pillars: [
        {
          index: 'I',
          label: 'Spiritual Veneration',
          summary: 'A focal point of Theravada devotion, offering serene continuity across generations.',
        },
        {
          index: 'II',
          label: 'Royal Custodianship',
          summary: 'Traditionally linked with Sri Lankan kingship and the protection of Buddhist learning.',
        },
        {
          index: 'III',
          label: 'Living Sanctuary',
          summary: 'Preserved under the joint care of the Malwatte and Asgiriya Chapters and the Diyawadana Nilame.',
        },
      ],
      timelineMilestones: [
        {
          era: 'c. 5th–4th Century BCE',
          heading: 'Buddhist Tradition of Preservation',
          detail: 'Traditional accounts hold that the Left Canine Relic was entrusted to Khema Thera and preserved in Kalinga.',
        },
        {
          era: '4th Century CE',
          heading: 'Arrival in Sri Lanka',
          detail: 'Chronicles record the relic reaching the Anuradhapura Kingdom during the reign of King Kithsirimevan.',
        },
        {
          era: '5th–15th Century CE',
          heading: 'Guardianship Across Kingdoms',
          detail: 'Accompanied the royal courts of Polonnaruwa, Dambadeniya, Yapahuwa, Kurunegala, Gampola, and Kotte.',
        },
        {
          era: '1592 CE – Present',
          heading: 'Sanctuary in Senkadagala',
          detail: 'Enshrined in Kandy by King Vimaladharmasuriya I, where Sri Dalada Maligawa remains its permanent home.',
        },
      ],
    },
    ch02: {
      chapter: 'Chapter 02 · Maritime Passage',
      title: 'THE JOURNEY TO SRI LANKA',
      subtitle: 'From Ancient Kalinga to the Hills of Senkadagala',
      lead:
        'Follow the documented chronicle route across the Bay of Bengal and through Sri Lanka’s historic capitals.',
      chronicleLabel: 'Chronicle Record',
      traditionLabel: 'Traditional Account',
      stops: [
        {
          id: 'dantapura',
          name: 'Dantapura (Kalinga)',
          region: 'Eastern India',
          period: 'Early Preservation Era',
          summary:
            'In the Pali chronicle Dathavamsa, King Guhasiva of Kalinga safeguarded the relic in Dantapura before conflict prompted its secret dispatch south by sea.',
          sourceType: 'tradition',
          x: 34,
          y: 26,
        },
        {
          id: 'lankapattana',
          name: 'Lankapattana',
          region: 'North-Eastern Coast, Sri Lanka',
          period: '4th Century CE',
          summary:
            'Traditional accounts recount Prince Dantha and Princess Hemamala landing on Sri Lanka’s eastern shore disguised as ascetics (exact harbour location remains debated among historians).',
          sourceType: 'tradition',
          x: 27,
          y: 66,
        },
        {
          id: 'anuradhapura',
          name: 'Anuradhapura',
          region: 'North Central Province',
          period: 'Reign of King Kithsirimevan (c. 4th Century CE)',
          summary:
            'Received with royal ceremony by King Kithsirimevan, who enshrined the relic in the Dharmacakra edifice and instituted public veneration.',
          sourceType: 'chronicle',
          x: 25,
          y: 72,
        },
        {
          id: 'polonnaruwa',
          name: 'Polonnaruwa & Medieval Capitals',
          region: 'Central & North-Western Plains',
          period: '11th – 15th Century CE',
          summary:
            'Enshrined in the Atadage and Hatadage temples of Polonnaruwa before moving through Dambadeniya, Yapahuwa, Gampola, and Kotte as capitals shifted.',
          sourceType: 'chronicle',
          x: 28,
          y: 76,
        },
        {
          id: 'kandy',
          name: 'Senkadagala (Kandy)',
          region: 'Central Highlands',
          period: '1592 CE – Present',
          summary:
            'Brought to the mountain capital by King Vimaladharmasuriya I, establishing the enduring sanctuary overlooking Kandy Lake.',
          sourceType: 'chronicle',
          x: 26,
          y: 81,
        },
      ],
    },
    ch03: {
      chapter: 'Chapter 03 · Royal Chronicle',
      title: 'THE KINGDOM OF KANDY',
      sinhalaTitle: 'සෙංකඩගල රාජධානිය',
      lead:
        'Spanning more than four centuries of mountain sovereignty, Kandyan monarchs transformed a fortified royal court into the spiritual sanctuary we witness today.',
      scrollHint: 'Scroll through the royal eras',
    },
    ch04: {
      chapter: 'Chapter 04 · Architectural Monograph',
      title: 'ARCHITECTURE OF THE SACRED TEMPLE',
      sinhalaTitle: 'දළදා මාලිගාවේ වාස්තු විද්‍යාව',
      lead:
        'Kandyan architectural mastery unites timber joinery, white lime masonry, carved stone thresholds, and gilded finials into a serene lakeside sanctuary.',
      hotspotInstruction: 'Select any numbered architectural marker on the elevation study to examine its heritage details.',
      significanceLabel: 'Historical & Architectural Significance',
      closePanel: 'Close detail panel',
    },
    ch05: {
      chapter: 'Chapter 05 · Living Heritage',
      title: 'LIVING SACRED TRADITIONS',
      sinhalaTitle: 'පූජනීය සම්ප්‍රදායන්',
      lead:
        'Sri Dalada Maligawa is not a silent monument of stone alone; it is an unbroken living sanctuary sustained by daily reverence, music, and community devotion.',
      cards: [
        {
          title: 'Daily Thevava Observances',
          kicker: 'Morning, Midday & Evening',
          description:
            'Traditional ceremonial offerings of lotus and jasmine blossoms, incense, and lamp-light are conducted thrice daily by monastic custodians in accordance with centuries-old temple customs.',
        },
        {
          title: 'Hewisi Ceremonial Drumming',
          kicker: 'Sacred Acoustic Heritage',
          description:
            'In the Hewisi Mandapaya courtyard, hereditary temple drummers and horn players perform rhythmic offerings using Dawul, Thammattama, and Horanawa instruments.',
        },
        {
          title: 'Full-Moon Poya & Community Life',
          kicker: 'Poya Observances',
          description:
            'On every Poya day, thousands of white-clad devotees gather in calm contemplation, sustaining Sri Lanka’s living Buddhist heritage.',
        },
      ],
      scheduleNotice:
        'Visitor Notice: Exact daily Thevava and sanctuary viewing hours vary seasonally. Please consult the official temple website prior to your visit.',
    },
    ch06: {
      chapter: 'Chapter 06 · Cultural Pageantry',
      title: 'KANDY ESALA PERAHERA',
      sinhalaTitle: 'මහනුවර ඇසළ පෙරහැර',
      lead:
        'Each year during the lunar month of Esala, the streets of Kandy illuminate with firelight, traditional Kandyan dance, drumming ensembles, and ceremonial elephants honouring the Sacred Tooth Relic.',
      panels: [
        {
          index: '01',
          title: 'Fire Performers & Nocturnal Torchlight',
          detail:
            'Traditional fire spinners and Pandam torchbearers illuminate the night streets of Kandy before the sacred casket procession.',
          image: '/src/assets/images/perahera_fire_procession.webp',
        },
        {
          index: '02',
          title: 'Kandyan Ves Dancers & Geta Bera Drummers',
          detail:
            'Accompanied by Geta Bera drums, classically trained Ves dancers perform centuries-old choreography in silver headgear and woven regalia.',
          image: '/src/assets/images/perahera_ves_dancers_drummers.webp',
        },
        {
          index: '03',
          title: 'Illuminated Sanctuary on Perahera Night',
          detail:
            'Sri Dalada Maligawa glows with thousands of festive lights as the Dalada Maligawa and four Devale processions unite along the temple streets.',
          image: '/src/assets/images/temple_night_illuminated.webp',
        },
      ],
    },
    ch07: {
      chapter: 'Chapter 07 · Curated Collection',
      title: 'PHOTOGRAPHIC HERITAGE GALLERY',
      subtitle: 'Authentic Temple Architecture, Courtyards, Traditional Art & Esala Perahera',
      lead:
        'Explore genuine Wikimedia Commons photographs capturing the Golden Roof (Ran Viyana), Paththirippuwa, ceremonial entrances, moat, Kandyan stonework, Esala Perahera, and Kandy Lake.',
      allCategories: 'All Photographs',
      previous: 'Previous photograph',
      next: 'Next photograph',
      close: 'Close lightbox',
      creditPrefix: 'Attribution',
      slideLeft: 'Scroll gallery left',
      slideRight: 'Scroll gallery right',
      viewOriginal: 'Wikimedia Commons Source',
      creditsTitle: 'Photography Credits & Licensing',
      creditsLead:
        'Every photograph featured on this site is stored locally in WebP format and attributed to its original Wikimedia Commons photographer under Creative Commons licensing.',
    },
    ch08: {
      chapter: 'Chapter 08 · Visitor Guidance',
      title: 'PLAN YOUR VISIT',
      sinhalaTitle: 'ඔබගේ සංචාරය සැලසුම් කරන්න',
      lead:
        'Prepare for a calm, respectful visit to Sri Dalada Maligawa in the heart of Kandy.',
      locationLabel: 'Sacred Precinct Address',
      locationValue: 'Sri Dalada Veediya, Kandy 20000, Central Province, Sri Lanka',
      coordinatesLabel: 'Coordinates · 7.2936° N, 80.6413° E',
      directionsCta: 'Get Directions on Google Maps',
      officialPortalCta: 'Visit Official Temple Website',
      officialNotice:
        'Important: Opening hours, ticket policies, and Thevava viewing schedules are maintained solely by the temple administration. Always verify current timings on sridaladamaligawa.lk before travelling.',
      etiquetteTitle: 'Sacred Precinct Etiquette & Accessibility',
      etiquetteItems: [
        {
          title: 'Respectful Dress Code',
          detail:
            'Both shoulders and knees must be fully covered (white or subdued attire is customary). Hats and sunglasses are removed inside the precinct.',
        },
        {
          title: 'Footwear & Calm Demeanour',
          detail:
            'Shoes and sandals are left at the designated outer footwear counters before entering the sacred courtyard. Speak softly and silence mobile devices.',
        },
        {
          title: 'Photography Rules',
          detail:
            'Exterior courtyard photography is generally permitted without tripods or flash; follow posted signage inside inner shrines and never photograph devotees intrusively.',
        },
        {
          title: 'Accessibility',
          detail:
            'Ground-level courtyard routes and step-free assistance points are available via the main visitor entrance; enquire with temple security staff upon arrival.',
        },
      ],
    },
    ch09: {
      chapter: 'Chapter 09 · Global Preservation',
      title: 'A WORLD HERITAGE LEGACY',
      subtitle: 'The Sacred City of Kandy · Inscribed 1988',
      lead:
        'Recognized by UNESCO as a masterpiece of living Buddhist urbanism, Kandy preserves royal palaces, monastic chapters, and Sri Dalada Maligawa as an enduring inheritance for humanity.',
      inscriptionYear: 'UNESCO Inscription · 1988',
      criteriaLabel: 'World Heritage Criteria (iv) & (vi)',
      unescoCta: 'View Official UNESCO Listing',
      pillars: [
        {
          title: 'Architectural Integrity',
          detail:
            'Preserves the historic synthesis of royal palace, relic shrine, ceremonial lake, and surrounding monastic complexes (Malwatte and Asgiriya).',
        },
        {
          title: 'Living Cultural Continuity',
          detail:
            'Recognized not merely as an archaeological ruin, but as an active spiritual capital where traditions thrive centuries after the Kandyan era.',
        },
        {
          title: 'Conservation for Future Generations',
          detail:
            'Ongoing stewardship balances delicate timber, mural, and stonework conservation with welcoming millions of pilgrims and scholars.',
        },
      ],
    },
    closing: {
      title: 'SRI DALADA MALIGAWA',
      subtitle: 'A Sacred Legacy Through Time',
      sinhalaSubtitle: 'යුග ගණනක් පුරා විහිදෙන පූජනීය උරුමය',
      exploreAgain: 'Explore Again',
      backToTop: 'Back to Top',
    },
    footer: {
      tagline: 'The Sacred Temple of the Tooth Relic · Kandy, Sri Lanka',
      sectionsTitle: 'Heritage Chapters',
      resourcesTitle: 'Official References',
      officialTempleLink: 'Official Sri Dalada Maligawa Portal',
      unescoListingLink: 'UNESCO Sacred City of Kandy',
      creditsNote:
        'Photographs are authentic Creative Commons licensed works from Wikimedia Commons photographers.',
      languageLabel: 'Language',
      developedBy: 'DESIGNED & DEVELOPED BY RIXORA STUDIO',
    },
  },
  si: {
    meta: {
      studioPresents: 'RIXORA STUDIO ඉදිරිපත් කිරීමකි',
      studioFooterCredit: 'නිර්මාණය සහ සංවර්ධනය RIXORA STUDIO',
      independentDisclaimer:
        'මෙය RIXORA STUDIO විසින් නිර්මාණය කරන ලද ස්වාධීන ඩිජිටල් උරුම ව්‍යාපෘතියකි. ශ්‍රී දළදා මාලිගාවේ හෝ යුනෙස්කෝ ආයතනයේ නිල වෙබ් අඩවිය නොවේ.',
      artworkNote:
        'මෙහි ඇතුළත් සියලුම ඡායාරූප Wikimedia Commons හි Creative Commons බලපත්‍ර යටතේ ප්‍රකාශිත ශ්‍රී දළදා මාලිගාවේ සැබෑ ඡායාරූප වේ.',
    },
    nav: {
      brand: 'ශ්‍රී දළදා මාලිගාව',
      home: 'මුල් පිටුව',
      sacredRelic: 'දන්ත ධාතූන් වහන්සේ',
      journey: 'වැඩමවීම',
      history: 'රාජ්‍ය ඉතිහාසය',
      architecture: 'වාස්තු විද්‍යාව',
      traditions: 'සම්ප්‍රදායන්',
      perahera: 'ඇසළ පෙරහැර',
      gallery: 'ගැලරිය',
      visit: 'සංචාරය',
      unesco: 'යුනෙස්කෝ උරුමය',
      menuLabel: 'ප්‍රධාන මෙනුව විවෘත කරන්න',
      closeMenu: 'ප්‍රධාන මෙනුව වසන්න',
    },
    intro: {
      presents: 'RIXORA STUDIO PRESENTS',
      title: 'ශ්‍රී දළදා මාලිගාව',
      subtitle: 'සෙංකඩගල පුරවරයේ අසිරිමත් දළදා මැදුර',
      skip: 'හැඳින්වීම මඟහරින්න',
    },
    hero: {
      eyebrow: 'මහනුවර, ශ්‍රී ලංකාව · ඩිජිටල් උරුම සටහන',
      title: 'ශ්‍රී දළදා මාලිගාව',
      subtitle: 'සෙංකඩගල පුරවරයේ අසිරිමත් දළදා මැදුර',
      description: 'ශ්‍රද්ධාව, රාජකීයත්වය සහ ශ්‍රී ලාංකේය උරුමයේ අමරණීය ප්‍රතිමූර්තිය.',
      primaryCta: 'පූජනීය උරුමය ගවේෂණය කරන්න',
      secondaryCta: 'ඉතිහාසය සොයා යන්න',
      scrollPrompt: 'ඉතිහාස කතාව ආරම්භ කිරීමට පහළට යන්න',
      slides: [
        {
          plate: 'I · මාලිගා පරිශ්‍රයේ පුළුල් දසුන',
          caption: 'පත්තිරිප්පුව සහ වලාකුළු බැම්ම · ඡායාරූපය: Koshy Koshy (CC BY 2.0)',
          image: '/src/assets/images/temple_tooth_kandy_panorama.webp',
        },
        {
          plate: 'II · ස්වර්ණමය රන් වියන',
          caption: 'ඇතුළු මැදුරට ඉහළින් දිදුලන රන් වියන · ඡායාරූපය: Wouter Hagens (CC BY-SA 3.0)',
          image: '/src/assets/images/golden_roof_courtyard.webp',
        },
        {
          plate: 'III · සැඳෑ අහස යට දළදා මැදුර',
          caption: 'මහාවාහල්කඩ හා පත්තිරිප්පුව · ඡායාරූපය: Krishantha Piyanandana (CC BY-SA 4.0)',
          image: '/src/assets/images/temple_sunset_dusk.webp',
        },
        {
          plate: 'IV · රාත්‍රී ආලෝකයෙන් බබළන මැදුර',
          caption: 'ඇසළ පෙරහැර රාත්‍රියේ ආලෝකමත් දසුන · ඡායාරූපය: Ravi Prabhath Pattiyakumburage (CC BY-SA 3.0)',
          image: '/src/assets/images/temple_night_illuminated.webp',
        },
      ],
    },
    ch01: {
      chapter: '01 වන පරිච්ඡේදය · පූජනීය පදනම',
      title: 'පූජනීය දන්ත ධාතූන් වහන්සේ',
      sinhalaTitle: 'THE SACRED TOOTH RELIC',
      lead:
        'ශතවර්ෂ දහසයකට අධික කාලයක් පුරා ගෞතම බුදුරජාණන් වහන්සේගේ වාම දන්ත ධාතූන් වහන්සේ ශ්‍රී ලාංකේය බෞද්ධ ශිෂ්ටාචාරයේ ආධ්‍යාත්මික කේන්ද්‍රස්ථානය ලෙස වැඩ සිටිති.',
      paragraphs: [
        'ථේරවාදී බෞද්ධ ජනතාවගේ ඉමහත් ගෞරවාදරයට පාත්‍ර වූ පූජනීය වාම දන්ත ධාතූන් වහන්සේ සම්බුද්ධත්වයේ ජීවමාන සංකේතයක් ලෙස සැලකේ. ශ්‍රී දළදා මාලිගාවේ ඇතුළු මැදුර තුළ රන් කරඬු කිහිපයක් තුළ සුරක්ෂිතව තැන්පත් කර ඇති උන්වහන්සේට නොකඩවා දිනපතා තේවාවන් පවත්වනු ලැබේ.',
        'පෞරාණික ලංකා ඉතිහාසය තුළ දළදා වහන්සේගේ භාරකාරත්වය රාජ්‍යත්වයේ සංකේතය විය. අනුරාධපුරය, පොළොන්නරුව සහ සෙංකඩගල ඇතුළු සෑම රාජධානියකම රජවරුන් තම මාලිගය අසලම දළදා මැදුර ඉදිකළේ ධර්මයේ ආරක්ෂාව මත රාජ්‍ය පාලනය රඳා පවතින බව පෙන්වීමටය.',
      ],
      distinctionNote:
        'සටහන: 4 වන සියවසේ සිට ශ්‍රී ලංකාවේ දළදා ඉතිහාසය දාඨාවංශය, චූලවංශය සහ ශිලා ලේඛන මඟින් තහවුරු වන අතර, පූර්ව ලාංකේය පුරාවෘත්ත ගෞරවනීය බෞද්ධ සම්ප්‍රදායන් මත පදනම් වේ.',
      pillars: [
        {
          index: 'I',
          label: 'ආධ්‍යාත්මික වන්දනාව',
          summary: 'පරම්පරා ගණනාවක් පුරා ථේරවාදී බෞද්ධ ශ්‍රද්ධාවේ මූලස්ථානය ලෙස පවතී.',
        },
        {
          index: 'II',
          label: 'රාජකීය භාරකාරත්වය',
          summary: 'ශ්‍රී ලාංකේය රාජ්‍ය උරුමය සහ ශාසනික ආරක්ෂාව සමඟ බැඳී පවතී.',
        },
        {
          index: 'III',
          label: 'ජීවමාන පූජා භූමිය',
          summary: 'මල්වතු හා අස්ගිරි මහා නාහිමිවරුන් සහ දියවඩන නිලමේතුමාගේ භාරකාරත්වයෙන් සුරැකේ.',
        },
      ],
      timelineMilestones: [
        {
          era: 'ක්‍රි.පූ. 5–4 සියවස් පමණ',
          heading: 'කාලිංග දේශයේ සුරැකුම',
          detail: 'ඛේම මහරහතන් වහන්සේ විසින් කාලිංග රාජ්‍යයට වැඩමවා සුරක්ෂිත කළ බව බෞද්ධ සම්ප්‍රදායේ සඳහන් වේ.',
        },
        {
          era: 'ක්‍රි.ව. 4 වන සියවස',
          heading: 'ශ්‍රී ලංකාවට වැඩමවීම',
          detail: 'කිත්සිරිමෙවන් රජ දවස අනුරාධපුර රාජධානියට දන්ත ධාතූන් වහන්සේ වැඩමවූ බව වංශකතාවල දැක්වේ.',
        },
        {
          era: 'ක්‍රි.ව. 5–15 සියවස්',
          heading: 'රාජධානි පුරා ගමන් මඟ',
          detail: 'පොළොන්නරුව, දඹදෙණිය, යාපහුව, කුරුණෑගල, ගම්පොළ සහ කෝට්ටේ යුගවල රාජකීය ආරක්ෂාව යටතේ වැඩ සිටියහ.',
        },
        {
          era: 'ක්‍රි.ව. 1592 – වර්තමානය',
          heading: 'සෙංකඩගල පුරවරය',
          detail: 'පළමුවන විමලධර්මසූරිය රජතුමා විසින් මහනුවරට වැඩමවා ස්ථිර දළදා මැදුර ඉදිකරන ලදී.',
        },
      ],
    },
    ch02: {
      chapter: '02 වන පරිච්ඡේදය · සාගර තරණය',
      title: 'ශ්‍රී ලංකාවට වැඩමවීම',
      subtitle: 'පැරණි කාලිංගයේ සිට සෙංකඩගල කඳුකරය දක්වා',
      lead:
        'බෙංගාල බොක්ක හරහා ලංකාවේ පැරණි රාජධානි ඔස්සේ දන්ත ධාතූන් වහන්සේ වැඩමවූ ඓතිහාසික ගමන් මඟ ගවේෂණය කරන්න.',
      chronicleLabel: 'වංශකතා වාර්තාව',
      traditionLabel: 'සාම්ප්‍රදායික පුවත',
      stops: [
        {
          id: 'dantapura',
          name: 'දන්තපුරය (කාලිංගය)',
          region: 'නැගෙනහිර ඉන්දියාව',
          period: 'ආරම්භක යුගය',
          summary:
            'දාඨාවංශයට අනුව ගුහසීව රජු දන්තපුරයේ දළදා වහන්සේ රැකගත් අතර, යුද ගැටුම් හේතුවෙන් ආරක්ෂිතව දකුණු දෙසට යැවීමට තීරණය විය.',
          sourceType: 'tradition',
          x: 34,
          y: 26,
        },
        {
          id: 'lankapattana',
          name: 'ලංකාපට්ටන',
          region: 'ඊසානදිග වෙරළ, ශ්‍රී ලංකාව',
          period: 'ක්‍රි.ව. 4 වන සියවස',
          summary:
            'හේමමාලා කුමරිය හා දන්ත කුමරු තාපස වෙස් ගෙන මෙරට නැගෙනහිර වෙරළට ගොඩබැසි බව සම්ප්‍රදායේ සඳහන් වේ (නිශ්චිත වරාය පිළිබඳ විද්වත් මත කිහිපයක් පවතී).',
          sourceType: 'tradition',
          x: 27,
          y: 66,
        },
        {
          id: 'anuradhapura',
          name: 'අනුරාධපුරය',
          region: 'උතුරු මැද පළාත',
          period: 'කිත්සිරිමෙවන් රජ දවස',
          summary:
            'කිත්සිරිමෙවන් රජතුමා මහත් ගෞරවයෙන් පිළිගෙන ධම්මචක්ක ගෙය තුළ තැන්පත් කර මහජන වන්දනාව ආරම්භ කළේය.',
          sourceType: 'chronicle',
          x: 25,
          y: 72,
        },
        {
          id: 'polonnaruwa',
          name: 'පොළොන්නරුව හා මධ්‍යතන යුගය',
          region: 'මධ්‍යම හා වයඹ තැන්න',
          period: 'ක්‍රි.ව. 11–15 සියවස්',
          summary:
            'පොළොන්නරුවේ අටදාගෙය හා හැටදාගෙය තුළ තැන්පත්ව පැවති අතර, පසුව දඹදෙණිය, යාපහුව, ගම්පොළ සහ කෝට්ටේ රාජධානි කරා වැඩමවන ලදී.',
          sourceType: 'chronicle',
          x: 28,
          y: 76,
        },
        {
          id: 'kandy',
          name: 'සෙංකඩගල (මහනුවර)',
          region: 'මධ්‍යම කඳුකරය',
          period: 'ක්‍රි.ව. 1592 – වර්තමානය',
          summary:
            'පළමුවන විමලධර්මසූරිය රජු විසින් මහනුවරට වැඩමවීමත් සමඟ නුවර වැව අභියස ස්ථිර පූජනීය මන්දිරය බිහි විය.',
          sourceType: 'chronicle',
          x: 26,
          y: 81,
        },
      ],
    },
    ch03: {
      chapter: '03 වන පරිච්ඡේදය · රාජකීය වංශකතාව',
      title: 'සෙංකඩගල රාජධානිය',
      sinhalaTitle: 'THE KINGDOM OF KANDY',
      lead:
        'සියවස් හතරකට වැඩි කාලයක් පුරා උඩරට රජවරුන් විසින් සෙංකඩගල රාජකීය මාලිගා පරිශ්‍රය අසිරිමත් පූජනීය උරුමයක් බවට පත් කරන ලදී.',
      scrollHint: 'රාජකීය යුග හරහා ඉදිරියට යන්න',
    },
    ch04: {
      chapter: '04 වන පරිච්ඡේදය · වාස්තු විද්‍යා අධ්‍යයනය',
      title: 'දළදා මාලිගාවේ වාස්තු විද්‍යාව',
      sinhalaTitle: 'ARCHITECTURE OF THE SACRED TEMPLE',
      lead:
        'උඩරට දැව කැටයම්, හුණු බදාම ගෘහ නිර්මාණ ශිල්පය, සඳකඩපහණ සහ රන් වියන එක්වී සාමකාමී ශුද්ධ භූමියක් නිර්මාණය කරයි.',
      hotspotInstruction: 'විස්තර පිරික්සීම සඳහා වාස්තු විද්‍යා සිතියමේ ඇති අංකිත සලකුණු මත ක්ලික් කරන්න.',
      significanceLabel: 'ඓතිහාසික හා වාස්තු විද්‍යාත්මක වැදගත්කම',
      closePanel: 'විස්තර කවුළුව වසන්න',
    },
    ch05: {
      chapter: '05 වන පරිච්ඡේදය · ජීවමාන උරුමය',
      title: 'පූජනීය සම්ප්‍රදායන්',
      sinhalaTitle: 'LIVING SACRED TRADITIONS',
      lead:
        'ශ්‍රී දළදා මාලිගාව යනු ගල් හා දැව ස්මාරකයක් පමණක් නොව, දිනපතා පැවැත්වෙන ගෞරවනීය පූජා චාරිත්‍ර මඟින් ජීවමානව පවතින ශුද්ධ භූමියකි.',
      cards: [
        {
          title: 'දෛනික තේවා චාරිත්‍ර',
          kicker: 'අලුයම, දහවල් සහ සන්ධ්‍යා',
          description:
            'සියවස් ගණනක් පැරණි සම්ප්‍රදායන්ට අනුකූලව නෙළුම් හා සමන් පිච්ච මල්, සුවඳ දුම් සහ පහන් ආලෝකයෙන් දිනකට තෙවරක් තේවාවන් පවත්වනු ලැබේ.',
        },
        {
          title: 'හේවිසි නාද පූජාව',
          kicker: 'ශබ්ද පූජා උරුමය',
          description:
            'හේවිසි මණ්ඩපයේදී පාරම්පරික කලාකරුවන් විසින් දවුල්, තම්මැට්ටම් සහ හොරණෑ වාදනයෙන් ගෞරවනීය ශබ්ද පූජාව පවත්වනු ලැබේ.',
        },
        {
          title: 'පොහොය දින හා බෞද්ධ ජීවිතය',
          kicker: 'පුර පසළොස්වක උරුමය',
          description:
            'සෑම පොහොය දිනකම සුදු වතින් සැරසුණු දහස් සංඛ්‍යාත බැතිමතුන් ශාන්ත සිතින් ධර්ම ශ්‍රවණය හා වන්දනාවේ නිරත වෙති.',
        },
      ],
      scheduleNotice:
        'විශේෂ දැනුම්දීම: දෛනික තේවා වේලාවන් හා වන්දනා කාලසටහන් සඳහා කරුණාකර පැමිණීමට පෙර ශ්‍රී දළදා මාලිගාවේ නිල වෙබ් අඩවිය පරීක්ෂා කරන්න.',
    },
    ch06: {
      chapter: '06 වන පරිච්ඡේදය · සංස්කෘතික මංගල්‍යය',
      title: 'මහනුවර ඇසළ පෙරහැර',
      sinhalaTitle: 'KANDY ESALA PERAHERA',
      lead:
        'සෑම වසරකම ඇසළ මාසයේදී පන්දම් ආලෝකය, උඩරට වෙස් නැටුම්, බෙර වාදන සහ අලංකාර ඇතුන්ගෙන් මහනුවර වීදි උත්සවශ්‍රීයෙන් බබළයි.',
      panels: [
        {
          index: '01',
          title: 'ගිනි බෝල හා රාත්‍රී පන්දම් ආලෝකය',
          detail:
            'සාම්ප්‍රදායික ගිනි බෝල ශිල්පීන් සහ පන්දම් ආලෝකයෙන් මහනුවර රාත්‍රී වීදි බබළයි.',
          image: '/src/assets/images/perahera_fire_procession.webp',
        },
        {
          index: '02',
          title: 'උඩරට වෙස් නැටුම් හා ගැටබෙර වාදන',
          detail:
            'ගැටබෙර තාලයට අනුව රිදී වෙස් තට්ටු පැළඳි ශිල්පීන් සාම්ප්‍රදායික නර්තන ඉදිරිපත් කරති.',
          image: '/src/assets/images/perahera_ves_dancers_drummers.webp',
        },
        {
          index: '03',
          title: 'පෙරහැර රාත්‍රියේ ආලෝකමත් මාලිගාව',
          detail:
            'දළදා මාලිගාව සහ සිව් මහා දේවාල පෙරහැර වීදි සංචාරය කරන අතරතුර මාලිගාව විදුලි ආලෝකයෙන් දිදුලයි.',
          image: '/src/assets/images/temple_night_illuminated.webp',
        },
      ],
    },
    ch07: {
      chapter: '07 වන පරිච්ඡේදය · ඡායාරූප එකතුව',
      title: 'සැබෑ උරුම ඡායාරූප ගැලරිය',
      subtitle: 'රන් වියන, පත්තිරිප්පුව, මළුව, උඩරට කැටයම් සහ ඇසළ පෙරහැර',
      lead:
        'ශ්‍රී දළදා මාලිගාවේ සැබෑ බාහිර පෙනුම, රන් වියන, කැටයම්, ඇසළ පෙරහැර සහ මහනුවර පරිසරය නිරූපිත බලපත්‍රලත් ඡායාරූප නරඹන්න.',
      allCategories: 'සියලුම ඡායාරූප',
      previous: 'පෙර ඡායාරූපය',
      next: 'මීළඟ ඡායාරූපය',
      close: 'ගැලරිය වසන්න',
      creditPrefix: 'ඡායාරූප හිමිකම',
      slideLeft: 'වමට යන්න',
      slideRight: 'දකුණට යන්න',
      viewOriginal: 'Wikimedia Commons මූලාශ්‍රය',
      creditsTitle: 'ඡායාරූප හිමිකම් සහ බලපත්‍ර තොරතුරු',
      creditsLead:
        'මෙම වෙබ් අඩවියේ භාවිත කර ඇති සියලුම ඡායාරූප Wikimedia Commons වෙතින් Creative Commons බලපත්‍ර යටතේ ලබාගත් සැබෑ ඡායාරූප වේ.',
    },
    ch08: {
      chapter: '08 වන පරිච්ඡේදය · සංචාරක මඟපෙන්වීම',
      title: 'ඔබගේ සංචාරය සැලසුම් කරන්න',
      sinhalaTitle: 'PLAN YOUR VISIT',
      lead:
        'මහනුවර නගර මධ්‍යයේ පිහිටි ශ්‍රී දළදා මාලිගාව වෙත ගෞරවනීයව පැමිණීමට අවශ්‍ය මූලික තොරතුරු.',
      locationLabel: 'පූජනීය පරිශ්‍රයේ ලිපිනය',
      locationValue: 'ශ්‍රී දළදා වීදිය, මහනුවර 20000, මධ්‍යම පළාත, ශ්‍රී ලංකාව',
      coordinatesLabel: 'ඛණ්ඩාංක · 7.2936° N, 80.6413° E',
      directionsCta: 'Google Maps මඟින් මඟ සොයන්න',
      officialPortalCta: 'නිල වෙබ් අඩවියට පිවිසෙන්න',
      officialNotice:
        'වැදගත්: විවෘත කරන වේලාවන්, ප්‍රවේශපත්‍ර තොරතුරු සහ තේවා කාලසටහන් මාලිගා පරිපාලනය විසින් පමණක් ප්‍රකාශයට පත් කෙරේ. සංචාරයට පෙර sridaladamaligawa.lk වෙබ් අඩවිය පරීක්ෂා කරන්න.',
      etiquetteTitle: 'පූජනීය පරිශ්‍රයේ සංචාරක චාරිත්‍ර සහ පහසුකම්',
      etiquetteItems: [
        {
          title: 'ගෞරවනීය ඇඳුම් පැළඳුම්',
          detail:
            'උරහිස් සහ දණහිස් ආවරණය වන සුදු හෝ චාම් ඇඳුමින් සැරසී පැමිණිය යුතුය. හිස්වැසුම් හා අව් කණ්ණාඩි ඉවත් කළ යුතුය.',
        },
        {
          title: 'පාවහන් හා නිහඬතාව',
          detail:
            'පූජනීය මළුවට ඇතුළු වීමට පෙර පාවහන් නියමිත ස්ථානවල තැබිය යුතු අතර, ජංගම දුරකථන නිහඬ කර ගෞරවනීයව හැසිරිය යුතුය.',
        },
        {
          title: 'ඡායාරූප ගැනීමේ නීති',
          detail:
            'බාහිර මළුවේ ඡායාරූප ගැනීමේදී ෆ්ලෑෂ් හෝ ට්‍රයිපොඩ් භාවිතයෙන් වළකින්න. ඇතුළු මැදුරේ නීති රීති අනුගමනය කරන්න.',
        },
        {
          title: 'ප්‍රවේශ පහසුකම්',
          detail:
            'ප්‍රධාන පිවිසුම අසල බිම් මහලේ ගමන් මාර්ග සහ සහාය සේවා පවතින අතර, පැමිණි පසු ආරක්ෂක නිලධාරීන්ගෙන් විමසිය හැකිය.',
        },
      ],
    },
    ch09: {
      chapter: '09 වන පරිච්ඡේදය · ලෝක උරුමය',
      title: 'ලෝක උරුම ප්‍රතිමූර්තිය',
      subtitle: 'මහනුවර පූජනීය නගරය · 1988 යුනෙස්කෝ ලැයිස්තුගත කිරීම',
      lead:
        'ජීවමාන බෞද්ධ නගර නිර්මාණකරණයේ විශිෂ්ටත්වය උදෙසා යුනෙස්කෝ සංවිධානය විසින් මහනුවර පූජනීය නගරය ලෝක උරුමයක් ලෙස නම් කර ඇත.',
      inscriptionYear: 'යුනෙස්කෝ නාමකරණය · 1988',
      criteriaLabel: 'ලෝක උරුම නිර්ණායක (iv) සහ (vi)',
      unescoCta: 'නිල UNESCO වෙබ් පිටුව බලන්න',
      pillars: [
        {
          title: 'වාස්තු විද්‍යාත්මක ඒකාබද්ධතාව',
          detail:
            'රාජකීය මාලිගය, දළදා මැදුර, නුවර වැව සහ මල්වතු අස්ගිරි මහා විහාර පද්ධතියේ ඓතිහාසික සම්බන්ධතාව සුරැකේ.',
        },
        {
          title: 'අඛණ්ඩ සංස්කෘතික ජීවය',
          detail:
            'හුදු පුරාවිද්‍යා නටබුන් ස්ථානයක් නොව, සියවස් ගණනක් පුරා නොනැසී පවතින ජීවමාන ආධ්‍යාත්මික නගරයකි.',
        },
        {
          title: 'අනාගත පරපුර උදෙසා සංරක්ෂණය',
          detail:
            'පැරණි දැව, බිතුසිතුවම් හා ශෛලමය කැටයම් සංරක්ෂණය කරමින් ලක්ෂ සංඛ්‍යාත වන්දනාකරුවන්ට පහසුකම් සලසයි.',
        },
      ],
    },
    closing: {
      title: 'ශ්‍රී දළදා මාලිගාව',
      subtitle: 'යුග ගණනක් පුරා විහිදෙන පූජනීය උරුමය',
      sinhalaSubtitle: 'A Sacred Legacy Through Time',
      exploreAgain: 'නැවත ගවේෂණය කරන්න',
      backToTop: 'ඉහළට යන්න',
    },
    footer: {
      tagline: 'පූජනීය දන්ත ධාතු මන්දිරය · මහනුවර, ශ්‍රී ලංකාව',
      sectionsTitle: 'උරුම පරිච්ඡේද',
      resourcesTitle: 'නිල මූලාශ්‍ර',
      officialTempleLink: 'ශ්‍රී දළදා මාලිගාවේ නිල වෙබ් අඩවිය',
      unescoListingLink: 'යුනෙස්කෝ මහනුවර ලෝක උරුම පිටුව',
      creditsNote:
        'සියලුම ඡායාරූප Wikimedia Commons හි මුල් ඡායාරූප ශිල්පීන්ගේ Creative Commons බලපත්‍ර යටතේ භාවිත කෙරේ.',
      languageLabel: 'භාෂාව',
      developedBy: 'DESIGNED & DEVELOPED BY RIXORA STUDIO',
    },
  },
};
