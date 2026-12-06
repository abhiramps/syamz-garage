import type { TranslationDictionary } from './types';

export const en: TranslationDictionary = {
  meta: {
    pageTitle: 'SyamZ Garage® | Complete Auto Care — Sharjah Industrial Area 11',
    langSwitchLabel: 'Switch language to Arabic',
    themeSwitchToLight: 'Switch to Light Mode',
    themeSwitchToDark: 'Switch to Dark Mode',
    lightModeLabel: 'Light Mode',
    darkModeLabel: 'Dark Mode',
  },
  preloader: {
    bayTag: 'SHARJAH INDUSTRIAL AREA 11 • MULTI-BAY SHOWROOM',
    telemetryLabel: 'BAY TELEMETRY INITIALIZING',
    skipButton: 'Skip',
    replayButton: 'Replay Intro',
    openingStatus: 'OPENING WORKSHOP BAY',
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
    phoneDisplayLocal: '055 541 6655',
    phoneDisplayIntl: '+971 555 41 66 55',
    email: 'tagarageshj@gmail.com',
    trnLabel: 'TRN',
    trnNumber: '104839620200003',
    scheduleSummary: 'Saturday – Thursday',
    scheduleDetail: 'Call or WhatsApp to confirm immediate bay availability',
  },
  nav: {
    standard: 'The Standard',
    services: 'Services',
    transformations: 'Detailing Results',
    location: 'Location',
    bookService: 'Book Service',
    callWorkshop: '055 541 6655',
    whatsappUs: 'WhatsApp',
    menuOpen: 'Open navigation menu',
    menuClose: 'Close navigation menu',
  },
  hero: {
    eyebrow: 'COMPLETE AUTO CARE • SHARJAH INDUSTRIAL AREA 11',
    headlineTop: 'PRECISION MOTORSPORT',
    headlineBottom: 'COMPLETE AUTO CARE.',
    description:
      'Step into Sharjah’s integrated multi-bay automotive facility—uniting OBD mechanical diagnostics, pressurized oven painting, mirror paint correction, thermal steam washing, and scheduled maintenance opposite Industrial Area Police Station.',
    primaryCta: 'Book an Appointment',
    whatsappCta: 'WhatsApp +971 555 41 66 55',
    callCta: 'Call 055 541 6655',
    scrollCue: 'SCROLL TO EXPLORE',
    carousel: {
      regionLabel: 'Workshop showcase carousel',
      prevSlide: 'Previous workshop photo',
      nextSlide: 'Next workshop photo',
      goToSlidePrefix: 'Show workshop slide',
      slides: {
        showroom: {
          label: 'Multi-Bay Showroom',
          alt: 'SyamZ Garage multi-bay luxury automotive showroom in Sharjah Industrial Area 11',
        },
        mechanical: {
          label: 'Mechanical & Lift Bay',
          alt: 'Technician servicing a vehicle engine beside a hydraulic lift inside a modern automotive repair bay',
        },
        detailing: {
          label: 'Detailing & Protection Bay',
          alt: 'Automotive detailing specialist applying clear paint protection film in a studio workshop bay',
        },
        electrical: {
          label: 'Electrical & Diagnostics',
          alt: 'Workshop technician inspecting an automotive fuse and relay box with an LED inspection light',
        },
      },
    },
    statsPill: {
      location: 'Sharjah Industrial Area 11',
      facility: 'Multi-Bay Facility',
      trn: 'TRN: 104839620200003',
      schedule: 'Sat – Thu Reception',
    },
  },
  story: {
    eyebrow: 'THE SYAMZ STANDARD',
    heading: 'Five Dedicated Divisions. One Seamless Workshop Flow.',
    subheading:
      'Scroll through our five precision bays engineered to take your vehicle from mechanical diagnostics to showroom-grade gloss.',
    stepOfLabel: 'DIVISION',
    bookBayCta: 'Book This Division',
    scrollHint: 'Keep scrolling to cycle through all 5 divisions',
  },
  services: {
    eyebrow: 'VISUAL SERVICE SHOWCASE',
    heading: 'Engineered Across Every Bay',
    subheading:
      'Inspect any primary division for detailed deliverables or select specialized technical stations to pre-fill your appointment request.',
    filters: {
      all: 'All Divisions',
      mechanical: 'Mechanical & Diagnostics',
      'wash-detailing': 'Wash & Detailing',
      'body-paint': 'Painting & Denting',
      maintenance: 'Maintenance & Tyres',
    },
    inspectCta: 'Inspect Bay',
    selectServiceCta: 'Select for Booking',
    selectedServiceCta: 'Added to Request',
    modal: {
      eyebrow: 'WORKSHOP DIVISION SPECIFICATION',
      deliverablesHeading: 'Key Inspection & Service Deliverables',
      bookThisServiceCta: 'Book This Service',
      closeLabel: 'Close service details',
      whatsappInquiryCta: 'Ask on WhatsApp',
    },
    primaryItems: {
      mechanical: {
        title: 'Mechanical Repair',
        badge: 'Engine • Brakes • Diagnostics',
        summary:
          'Full-spectrum powertrain, suspension, braking, electrical, and ECU computer diagnostics executed with transparent pre-work reporting.',
        storyTitle: 'Mechanical Diagnostics',
        storySubtitle:
          'Deep ECU fault scanning, powertrain precision repairs, suspension geometry, and brake system overhauls—diagnosed right the first time.',
        storyMetric: 'OBD-II ECU & Heavy Mechanical Lifts',
        highlights: [
          'Engine, transmission & cooling system repair',
          'Suspension, steering rack & drivetrain overhaul',
          'Brake pads, discs, calipers & ABS servicing',
          'Electrical fault tracing & OBD computer diagnostics',
        ],
      },
      'car-wash': {
        title: 'Car Wash & Steam Wash',
        badge: 'Exterior • Interior • Sanitization',
        summary:
          'pH-balanced snow-foam exterior washing combined with high-temperature cabin, AC duct, and engine bay steam sanitization.',
        storyTitle: 'Steam Wash',
        storySubtitle:
          'High-temperature dry steam lifts embedded grime, sanitizes cabin vents, and refreshes engine bays safely without harsh moisture runoff.',
        storyMetric: 'Thermal Sanitization & Foam Bays',
        highlights: [
          'Safe snow-foam exterior wash & microfibre dry',
          'Deep interior vacuuming & trim dressing',
          'High-pressure cabin & AC vent steam sanitization',
          'Controlled engine bay degreasing & steam clean',
        ],
      },
      'auto-painting': {
        title: 'Auto Painting & Denting',
        badge: 'Body Repair • Color Matching',
        summary:
          'Expert panel beating, precision dent restoration, computerized OEM color matching, and dust-controlled oven booth refinishing.',
        storyTitle: 'Precision Auto Painting',
        storySubtitle:
          'Computerized OEM paint code mixing and controlled clear-coat baking restore factory panel alignment and flawless metallic depth.',
        storyMetric: 'Pressurized Paint Booth & Color Match',
        highlights: [
          'Precision panel denting & chassis alignment',
          'Computerized OEM paint code color matching',
          'Scratch, bumper scuff & full-body refinishing',
          'Durable clear-coat baking & mirror finish levelling',
        ],
      },
      detailing: {
        title: 'Detailing & Polish',
        badge: 'Paint Correction • Interior Care',
        summary:
          'Multi-stage machine paint correction, swirl & haze elimination, ceramic gloss protection, and executive interior leather/fabric care.',
        storyTitle: 'Ceramic Detailing',
        storySubtitle:
          'Multi-stage rotary and dual-action paint correction erases harsh wash swirls and locks in liquid-glass reflections built for the UAE climate.',
        storyMetric: 'Multi-Stage Swirl Removal & UV Shield',
        highlights: [
          'Multi-stage machine polish & swirl mark removal',
          'Paint sealant, wax & UV gloss protection',
          'Leather conditioning, fabric shampoo & stain extraction',
          'Headlight clarity restoration & chrome polishing',
        ],
      },
      maintenance: {
        title: 'Maintenance & Oil Change',
        badge: 'Periodic Service • AC • Alignment',
        summary:
          'Scheduled manufacturer-grade oil & filter changes, UAE-ready AC cooling overhaul, tyre fitting, and laser wheel alignment & balancing.',
        storyTitle: 'Scheduled Maintenance',
        storySubtitle:
          'Preventive synthetic oil servicing, ice-cold AC diagnostics, tyre care, and precision wheel alignment keep every kilometer effortless.',
        storyMetric: 'Synthetic Lube, AC & 3D Alignment',
        highlights: [
          'Engine oil, oil filter, air & cabin filter service',
          'Multi-point safety & fluid level inspection',
          'Auto AC gas recharge, compressor & cooling check',
          'Tyre fitting, balancing & 3D wheel alignment',
        ],
      },
    },
    secondaryEyebrow: 'SPECIALIZED WORKSHOP STATIONS',
    secondaryHeading: 'Nine Dedicated Technical Capabilities',
    secondarySubheading:
      'Tap any technical station to add or remove it directly inside your multi-service booking request.',
    addCapabilityHint: 'Toggle in booking request',
    secondaryItems: {
      'oil-change': {
        title: 'Oil Change',
        subtitle: 'Synthetic grades & genuine filters',
      },
      'steam-wash': {
        title: 'Steam Wash',
        subtitle: 'Deep thermal interior & bay cleaning',
      },
      denting: {
        title: 'Denting',
        subtitle: 'Precision panel & body restoration',
      },
      'ac-service': {
        title: 'AC Service',
        subtitle: 'Leak test, refrigerant & cabin cooling',
      },
      electrical: {
        title: 'Electrical',
        subtitle: 'Battery, alternator, wiring & sensors',
      },
      diagnostics: {
        title: 'Computer Diagnostics',
        subtitle: 'Full ECU & fault-code scanning',
      },
      tyres: {
        title: 'Tyres',
        subtitle: 'Replacement, rotation & pressure care',
      },
      brakes: {
        title: 'Brakes',
        subtitle: 'Pads, rotors, fluid & stopping safety',
      },
      alignment: {
        title: 'Wheel Alignment & Balancing',
        subtitle: 'Precision geometry & vibration control',
      },
    },
  },
  comparison: {
    eyebrow: 'BEFORE & AFTER SHOWCASE',
    heading: 'Paint Correction & Mirror Detailing',
    subheading:
      'Drag the telemetry slider to inspect how multi-stage machine compounding and gloss sealing transform heavily swirled, sun-hazed clear coat into showroom-grade depth.',
    beforeLabel: 'BEFORE',
    beforeSublabel: 'Wash Swirls & Oxidation',
    afterLabel: 'AFTER',
    afterSublabel: 'SyamZ Paint Correction',
    dragHint: 'Drag slider or use arrow keys',
    presets: {
      before: 'Inspect Before',
      split: '50 / 50 Split',
      after: 'Inspect After',
    },
    bookDetailingCta: 'Book Detailing & Paint Correction',
    highlights: [
      'Removes swirl marks, oxidation haze & light clear-coat marring',
      'Restores true optical reflection under harsh UAE sunlight',
      'Finished with UV sealant & hydrophobic gloss protection',
    ],
  },
  whyChoose: {
    eyebrow: 'WHY SYAMZ GARAGE®',
    heading: 'Transparent Diagnostics. Multi-Bay Execution.',
    subheading:
      'Operated under Tareeq Al Fakhr Auto Maintenance L.L.C. in Sharjah Industrial Area 11, built for drivers who demand both technical rigor and showroom presentation.',
    pillars: [
      {
        number: '01',
        title: 'Transparent Written Estimates',
        description:
          'Itemized diagnostic reports and clear cost approval before any wrench turns or paint mixes.',
      },
      {
        number: '02',
        title: 'Specialist Technicians',
        description:
          'Dedicated mechanical, electrical, body/paint, and detailing craftspeople in separate bays.',
      },
      {
        number: '03',
        title: 'Single-Visit Multi-Bay Flow',
        description:
          'Combine scheduled oil servicing, brake repair, steam wash, and polish under one roof.',
      },
      {
        number: '04',
        title: 'Landmark Sharjah Location',
        description:
          'Directly opposite Industrial Area Police Station in Industrial Area 11 for effortless access.',
      },
    ],
  },
  booking: {
    eyebrow: 'RESERVE A WORKSHOP BAY',
    heading: 'Book Your Service or Request an Estimate',
    subheading:
      'Complete two quick steps to generate an instant booking reference and optionally dispatch your structured summary directly via WhatsApp or Email.',
    steps: {
      step1: 'Vehicle & Services',
      step2: 'Schedule & Contact',
      nextCta: 'Continue to Schedule & Contact',
      backCta: 'Back to Vehicle & Services',
    },
    sideHighlights: [
      'Pre-select multiple mechanical, paint, detailing, or maintenance bays in one request.',
      'Transparent on-site inspection and cost confirmation upon vehicle reception.',
      'Direct arrival opposite Industrial Area Police Station, Sharjah.',
    ],
    directAssistanceTitle: 'Need Immediate Reception Support?',
    directAssistanceText:
      'Call or WhatsApp +971 555 41 66 55 for same-day bay availability or recovery drop-off guidance.',
    fields: {
      vehicleSection: 'Vehicle Specification',
      vehicleMake: 'Vehicle Make',
      vehicleMakePlaceholder: 'e.g. Toyota, Nissan, Porsche, BMW',
      vehicleModel: 'Model',
      vehicleModelPlaceholder: 'e.g. Land Cruiser, Patrol, 911, X5',
      vehicleYear: 'Model Year',
      vehicleYearPlaceholder: '2024',
      servicesSection: 'Selected Divisions & Stations',
      servicesHint: 'Tap to combine any primary pillars or specialized workshop bays',
      primaryGroupLabel: 'Primary Workshop Divisions',
      specializedGroupLabel: 'Specialized Technical Stations',
      scheduleSection: 'Preferred Date & Arrival Window',
      preferredDate: 'Preferred Date',
      preferredTime: 'Arrival Window',
      timeSlots: {
        morning: 'Morning (8:30 AM – 12:00 PM)',
        midday: 'Midday (12:00 PM – 4:00 PM)',
        afternoon: 'Afternoon / Evening (4:00 PM – 8:30 PM)',
      },
      contactSection: 'Driver Contact Details',
      customerName: 'Full Name',
      customerNamePlaceholder: 'Enter your full name',
      phone: 'Mobile / WhatsApp Number',
      phonePlaceholder: '+971 5X XXX XXXX',
      notes: 'Additional Notes or Symptoms (Optional)',
      notesPlaceholder: 'Describe warning lights, noises, body panels, or detailing goals...',
    },
    submitButton: 'Generate Booking Confirmation',
    selectedCountLabel: 'selected',
    errors: {
      requiredMake: 'Please enter the vehicle make.',
      requiredModel: 'Please enter the vehicle model.',
      invalidYear: 'Enter a valid 4-digit year (1980–2028).',
      requiredServices: 'Please select at least one service.',
      requiredDate: 'Please select a preferred date.',
      requiredName: 'Please enter your name.',
      invalidPhone: 'Please enter a valid contact phone number.',
    },
    confirmation: {
      badge: 'BAY REQUEST READY • SYAMZ GARAGE®',
      heading: 'Booking Summary Prepared',
      message:
        'Your request reference is ready below. Send it directly via WhatsApp for the fastest bay allocation from our Sharjah Industrial Area 11 reception team.',
      referenceLabel: 'Request Reference',
      vehicleLabel: 'Vehicle',
      servicesLabel: 'Selected Services',
      slotLabel: 'Preferred Schedule',
      customerLabel: 'Customer Contact',
      whatsappSendCta: 'Send Summary via WhatsApp',
      emailSendCta: 'Send via Email',
      resetCta: 'Book Another Vehicle',
    },
  },
  location: {
    eyebrow: 'LOCATION & OFFICIAL CREDENTIALS',
    heading: 'Industrial Area 11, Sharjah',
    subheading:
      'Find us directly opposite the Industrial Area Police Station—easily reachable from Sharjah, Dubai, and Ajman.',
    addressLabel: 'Workshop Address',
    landmarkLabel: 'Key Landmark',
    postalLabel: 'Postal Address',
    scheduleLabel: 'Operating Days',
    phoneLabel: 'Phone & WhatsApp',
    emailLabel: 'Official Email',
    directionsCta: 'Open Directions in Google Maps',
    whatsappLocationCta: 'Request Pin on WhatsApp',
    mapTitle: 'SyamZ Garage Location — Industrial Area 11, Sharjah (Opp. Industrial Area Police Station)',
    mapOverlayBadge: 'Industrial Area 11 • Sharjah',
    mapLandmarkHint: 'Directly Opposite Industrial Area Police Station',
  },
  footer: {
    description:
      'Cinematic multi-bay automotive repair, oven painting, mirror paint correction, steam wash, and scheduled maintenance in Industrial Area 11, Sharjah, U.A.E.',
    quickLinksHeading: 'Navigation',
    coreServicesHeading: 'Workshop Divisions',
    legalEntityLabel: 'Licensed Legal Entity',
    taxRegistrationLabel: 'UAE Federal Tax Authority (TRN)',
    rightsReserved: 'All rights reserved.',
  },
  mobileDock: {
    call: 'Call',
    whatsapp: 'WhatsApp',
    book: 'Book Bay',
  },
};
