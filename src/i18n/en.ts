import type { TranslationDictionary } from './types';

export const en: TranslationDictionary = {
  meta: {
    pageTitle: 'SyamZ Garage® | Car Repair & Auto Services in Sharjah, UAE',
    metaDescription:
      'SyamZ Garage® (Tareeq Al Fakhr Auto Maintenance L.L.C. | طريق الفخر لصيانة السيارات ذ.م.م) — car repair, painting, detailing, car wash and servicing in one workshop. Industrial Area 11, Sharjah, UAE. Call or WhatsApp +971 55 541 6655.',
    langSwitchLabel: 'Switch language to Arabic',
    themeSwitchToLight: 'Switch to Light Mode',
    themeSwitchToDark: 'Switch to Dark Mode',
    lightModeLabel: 'Light Mode',
    darkModeLabel: 'Dark Mode',
    skipToContent: 'Skip to main content',
  },
  preloader: {
    bayTag: 'SHARJAH · INDUSTRIAL AREA 11',
    telemetryLabel: 'GETTING THE GARAGE READY',
    skipButton: 'Skip',
    replayButton: 'Replay Intro',
    openingStatus: 'OPENING THE SHUTTER',
  },
  brand: {
    name: 'SyamZ Garage®',
    legalName: 'Tareeq Al Fakhr Auto Maintenance L.L.C.',
    legalNameDual: {
      en: 'Tareeq Al Fakhr Auto Maintenance L.L.C.',
      ar: 'طريق الفخر لصيانة السيارات ذ.م.م',
    },
    tagline: 'Complete Auto Care',
    addressLine1: 'Industrial Area 11, Sharjah, U.A.E.',
    landmark: 'Opp. Industrial Area Police Station',
    poBox: 'P.O. Box: 20151, Sharjah - U.A.E.',
    phoneDisplayLocal: '+971 55 541 6655',
    phoneDisplayIntl: '+971 55 541 6655',
    email: 'tagarageshj@gmail.com',
    trnLabel: 'TRN',
    trnNumber: '104839620200003',
    scheduleSummary: 'Open Daily (7 Days) · 8:00 AM – 9:00 PM',
    scheduleDetail: 'Call or WhatsApp to confirm immediate bay availability',
  },
  nav: {
    standard: 'How We Work',
    services: 'Services',
    transformations: 'Before & After',
    location: 'Find Us',
    bookService: 'Book a Visit',
    callWorkshop: '+971 55 541 6655',
    whatsappUs: 'WhatsApp',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
  },
  hero: {
    eyebrow: 'COMPLETE AUTO CARE · INDUSTRIAL AREA 11, SHARJAH',
    headlineTop: 'Complete Automotive Care',
    headlineBottom: 'in Sharjah',
    description:
      'Repairs, painting, polishing, washing and servicing, all in one place. Tell us what’s wrong, get a clear price before we start, and drive away happy. We’re opposite the Industrial Area Police Station.',
    primaryCta: 'Book a Visit',
    whatsappCta: 'WhatsApp +971 55 541 6655',
    callCta: 'Call +971 55 541 6655',
    scrollCue: 'SCROLL DOWN',
    carousel: {
      regionLabel: 'Photos of our workshop',
      prevSlide: 'Previous photo',
      nextSlide: 'Next photo',
      goToSlidePrefix: 'Show photo',
      slides: {
        showroom: {
          label: 'Our Workshop',
          alt: 'Sports cars parked on the tiled floor of a bright garage',
        },
        mechanical: {
          label: 'Mechanical Work',
          alt: 'A mechanic checks the engine of a car raised on a lift',
        },
        detailing: {
          label: 'Detailing',
          alt: 'A detailer applies a protective film to a car’s body panel',
        },
        electrical: {
          label: 'Electrical Checks',
          alt: 'Hands testing the fuse and relay box under a car’s bonnet',
        },
      },
    },
    statsPill: {
      location: 'Industrial Area 11, Sharjah',
      facility: 'Mechanics, Paint & Detailing',
      trn: 'TRN: 104839620200003',
      schedule: 'Open Daily · 8 AM – 9 PM',
    },
  },
  story: {
    eyebrow: 'HOW WE WORK',
    heading: 'From the first diagnosis to the final polish, under one roof.',
    subheading:
      'Five teams, one workshop. Here’s what happens to your car, step by step.',
    stepOfLabel: 'STEP',
    bookBayCta: 'Book This Service',
    scrollHint: 'Keep scrolling to see all 5 steps',
  },
  services: {
    eyebrow: 'OUR SERVICES',
    heading: 'Whatever your car needs',
    subheading:
      'Tap a service to see what’s included. Add the ones you need and we’ll put them in your booking.',
    filters: {
      all: 'All Services',
      mechanical: 'Repairs',
      'wash-detailing': 'Wash & Detailing',
      'body-paint': 'Paint & Dents',
      // maintenance: 'Servicing & Tyres', // Temporarily updated while Tyres & Alignment are coming soon
      maintenance: 'Servicing & AC',
    },
    inspectCta: 'See Details',
    selectServiceCta: 'Add to Booking',
    selectedServiceCta: 'Added',
    modal: {
      eyebrow: 'SERVICE DETAILS',
      deliverablesHeading: 'What’s included',
      bookThisServiceCta: 'Book This Service',
      closeLabel: 'Close details',
      whatsappInquiryCta: 'Ask on WhatsApp',
    },
    primaryItems: {
      mechanical: {
        title: 'Mechanical Repairs',
        badge: 'Engine • Brakes • Diagnostics',
        summary:
          'Engine, brakes, suspension and electrical faults, found and fixed properly.',
        storyTitle: 'Find the problem first',
        storySubtitle:
          'We scan, test and inspect before we touch a single part, so you only pay for what your car actually needs.',
        storyMetric: 'Scan first, repair second',
        highlights: [
          'Engine, gearbox and cooling system repairs',
          'Suspension, steering and drivetrain work',
          'Brakes: pads, discs and ABS checks',
          'Computer scan and electrical fault finding',
        ],
      },
      'car-wash': {
        title: 'Car Wash & Steam Cleaning',
        badge: 'Outside • Inside • Steam Clean',
        summary:
          'A proper wash outside, and a steam clean inside that gets the dirt out for good.',
        storyTitle: 'A proper clean',
        storySubtitle:
          'Steam and foam get into the places a quick wash misses: seats, vents, even the engine bay.',
        storyMetric: 'Foam wash and steam clean',
        highlights: [
          'Foam wash outside, dried by hand with microfibre',
          'Full interior vacuum and trim dressing',
          'Steam clean for the cabin and AC vents',
          'Careful engine bay degrease and steam clean',
        ],
      },
      'auto-painting': {
        title: 'Auto Body Repair & Painting',
        badge: 'Body Repair • Colour Matching',
        summary:
          'Dents pulled out, panels repaired and sprayed in a colour that matches yours.',
        storyTitle: 'Paint that matches',
        storySubtitle:
          'We match your car’s exact colour, fix the dents, and spray in a clean booth so the damage looks like it never happened.',
        storyMetric: 'Colour match and spray booth',
        highlights: [
          'Dent repair and panel straightening',
          'Colour matched to your car’s paint code',
          'Scratches, bumper scuffs and full respray',
          'Baked-on clear coat for a smooth, glossy finish',
        ],
      },
      detailing: {
        title: 'Car Detailing & Polishing',
        badge: 'Paint Polish • Interior Care',
        summary:
          'Machine polishing to remove swirl marks, plus protection that keeps the shine.',
        storyTitle: 'Shine that lasts',
        storySubtitle:
          'We polish out the swirl marks and protect the paint against the Sharjah sun.',
        storyMetric: 'Polish and paint protection',
        highlights: [
          'Machine polish to remove swirl marks',
          'Sealant, wax and UV protection',
          'Leather care, seat shampoo and stain removal',
          'Headlight restoration and chrome polishing',
        ],
      },
      maintenance: {
        title: 'Periodic Maintenance & Oil Change',
        // badge: 'Regular Service • AC • Alignment',
        badge: 'Regular Service • Oil • AC',
        // summary: 'Oil changes, filters, AC, tyres and wheel alignment to keep you running smoothly.',
        summary:
          'Oil changes, filters, fluid checks and AC servicing to keep you running smoothly.',
        storyTitle: 'Keep it running',
        // storySubtitle: 'Oil, filters, AC, tyres and alignment, so the little things never turn into big bills.',
        storySubtitle:
          'Oil, filters, fluids and AC checks, so the little things never turn into big bills.',
        // storyMetric: 'Oil, AC, tyres and alignment',
        storyMetric: 'Oil, filters, fluids and AC',
        highlights: [
          'Engine oil, oil filter, air and cabin filters',
          'Safety check and fluid top-up',
          'AC gas refill, compressor and cooling check',
          // Temporarily disabled — coming soon:
          // 'Tyre fitting, balancing and wheel alignment',
        ],
      },
    },
    secondaryEyebrow: 'MORE WE DO',
    // secondaryHeading: 'Nine jobs we do every day',
    secondaryHeading: 'Jobs we do every day',
    secondarySubheading: 'Tap any job to add it to your booking.',
    addCapabilityHint: 'Tap to add to your booking',
    secondaryItems: {
      'oil-change': {
        title: 'Oil Change',
        subtitle: 'Good quality oil and genuine filters',
      },
      'steam-wash': {
        title: 'Steam Wash',
        subtitle: 'Deep clean for seats, vents and engine bay',
      },
      denting: {
        title: 'Denting',
        subtitle: 'Dents and body damage repaired',
      },
      'ac-service': {
        title: 'Car AC Service & Repair',
        subtitle: 'Leak check, gas refill, colder cabin',
      },
      electrical: {
        title: 'Auto Electrical',
        subtitle: 'Battery, alternator, wiring and sensors',
      },
      diagnostics: {
        title: 'Computer Diagnostics',
        subtitle: 'Find out why that warning light is on',
      },
      tyres: {
        title: 'Tyre Services',
        subtitle: 'New tyres, rotation and pressure checks',
      },
      brakes: {
        title: 'Brake Service & Repair',
        subtitle: 'Pads, discs and brake fluid',
      },
      alignment: {
        title: '3D Wheel Alignment & Balancing',
        subtitle: 'Fixes steering pull and shaky wheels',
      },
    },
  },
  comparison: {
    eyebrow: 'BEFORE & AFTER',
    heading: 'Bring dull paint back to life',
    subheading:
      'Drag the slider to see the difference. Same car, same paint: swirl marks and sun haze on one side, deep shine on the other.',
    beforeLabel: 'BEFORE',
    beforeSublabel: 'Swirl marks & faded paint',
    afterLabel: 'AFTER',
    afterSublabel: 'After our polish',
    dragHint: 'Drag to compare, or use the arrow keys',
    presets: {
      before: 'Before',
      split: 'Half & half',
      after: 'After',
    },
    bookDetailingCta: 'Book a Polish',
    highlights: [
      'Swirl marks and light scratches polished out',
      'Colour looks deeper in strong sunlight',
      'Sealed to help it stay glossy',
    ],
  },
  whyChoose: {
    eyebrow: 'WHY SYAMZ GARAGE®',
    heading: 'Why people bring their cars here',
    subheading:
      'We’re run by Tareeq Al Fakhr Auto Maintenance L.L.C. in Industrial Area 11, Sharjah. Our aim is simple: tell you the truth and do the job properly.',
    pillars: [
      {
        number: '01',
        title: 'You know the price first',
        description:
          'We tell you what’s wrong and what it will cost. Nothing starts until you say yes.',
      },
      {
        number: '02',
        title: 'The right person for the job',
        description:
          'Mechanics, electricians, painters and detailers each work in their own area.',
      },
      {
        number: '03',
        title: 'Do it all in one visit',
        description:
          'Oil change, brakes, a wash and a polish? Book them together.',
      },
      {
        number: '04',
        title: 'Easy to find',
        description:
          'Opposite the Industrial Area Police Station, Industrial Area 11.',
      },
    ],
  },
  booking: {
    eyebrow: 'BOOK A VISIT',
    heading: 'Tell us about your car',
    subheading:
      'Two quick steps. We’ll give you a reference number you can send us on WhatsApp or email.',
    steps: {
      step1: 'Your car',
      step2: 'Date & contact',
      nextCta: 'Next',
      backCta: 'Back',
    },
    sideHighlights: [
      'Pick as many services as you like.',
      'We check your car and confirm the price when you arrive.',
      'Opposite the Industrial Area Police Station, Sharjah.',
    ],
    directAssistanceTitle: 'In a hurry?',
    directAssistanceText:
      'Call or WhatsApp +971 55 541 6655 and we’ll tell you what we can fit in today.',
    fields: {
      vehicleSection: 'Your car',
      vehicleMake: 'Make',
      vehicleMakePlaceholder: 'e.g. Toyota, Nissan, Porsche, BMW',
      vehicleModel: 'Model',
      vehicleModelPlaceholder: 'e.g. Land Cruiser, Patrol, 911, X5',
      vehicleYear: 'Year',
      vehicleYearPlaceholder: '2024',
      servicesSection: 'Services you need',
      servicesHint: 'Tap to pick one or more',
      primaryGroupLabel: 'Main services',
      specializedGroupLabel: 'More jobs',
      scheduleSection: 'When suits you?',
      preferredDate: 'Preferred date',
      preferredTime: 'Time of day',
      timeSlots: {
        morning: 'Morning',
        midday: 'Midday',
        afternoon: 'Afternoon / Evening',
      },
      contactSection: 'Your details',
      customerName: 'Name',
      customerNamePlaceholder: 'Your name',
      phone: 'Mobile or WhatsApp number',
      phonePlaceholder: '+971 5X XXX XXXX',
      notes: 'Anything we should know? (optional)',
      notesPlaceholder: 'A warning light, a strange noise, a scratch to fix…',
    },
    submitButton: 'Send Appointment Request',
    requestNotice:
      'Appointment request only — your slot is confirmed once our workshop team replies via WhatsApp or phone.',
    dateFormatHint: 'UAE time (GMT+4)',
    selectedCountLabel: 'selected',
    errors: {
      requiredMake: 'What make is your car?',
      requiredModel: 'What model is it?',
      invalidYear: 'Please enter the year as 4 digits, e.g. 2019.',
      requiredServices: 'Please pick at least one service.',
      requiredDate: 'Please choose a date.',
      requiredName: 'Please tell us your name.',
      invalidPhone: 'That phone number doesn’t look right. Please check it.',
    },
    confirmation: {
      badge: 'APPOINTMENT REQUEST · SYAMZ GARAGE®',
      heading: 'Request ready — confirm with our team',
      message:
        'This is an appointment request, not a confirmed slot yet. Send your reference on WhatsApp or Email and our team will confirm bay availability.',
      referenceLabel: 'Reference',
      vehicleLabel: 'Car',
      servicesLabel: 'Services',
      slotLabel: 'When',
      customerLabel: 'Contact',
      whatsappSendCta: 'Send on WhatsApp',
      emailSendCta: 'Send by Email',
      resetCta: 'Book Another Car',
    },
  },
  location: {
    eyebrow: 'FIND US',
    heading: 'Industrial Area 11, Sharjah',
    subheading:
      'We’re opposite the Industrial Area Police Station. Call or WhatsApp us if you need help finding the way.',
    addressLabel: 'Address',
    landmarkLabel: 'Landmark',
    postalLabel: 'Postal address',
    scheduleLabel: 'Open',
    phoneLabel: 'Phone & WhatsApp',
    emailLabel: 'Email',
    directionsCta: 'Get Directions',
    whatsappLocationCta: 'Ask for the Location on WhatsApp',
    mapTitle: 'SyamZ Garage Location — Industrial Area 11, Sharjah (Opp. Industrial Area Police Station)',
    mapOverlayBadge: 'Industrial Area 11 • Sharjah',
    mapLandmarkHint: 'Opposite Industrial Area Police Station',
  },
  footer: {
    description:
      'Car repair, painting, polishing, car wash and servicing in Industrial Area 11, Sharjah, U.A.E.',
    quickLinksHeading: 'Quick Links',
    coreServicesHeading: 'Our Services',
    legalEntityLabel: 'Company',
    taxRegistrationLabel: 'Tax Registration (TRN)',
    rightsReserved: 'All rights reserved.',
  },
  mobileDock: {
    call: 'Call',
    whatsapp: 'WhatsApp',
    book: 'Book',
  },
};
