import type { TranslationDictionary } from './types';

export const en: TranslationDictionary = {
  meta: {
    pageTitle: 'SyamZ Garage® | Car Repair & Auto Services in Sharjah, UAE',
    metaDescription:
      'SyamZ Garage® (Tareeq Al Fakhr Auto Maintenance), Industrial Area 11, Sharjah — car repair, painting, detailing, steam wash, AC & oil change. +971 55 541 6655.',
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
    email: 'syamzgarageuae@gmail.com',
    trnLabel: 'TRN',
    trnNumber: '104839620200003',
    scheduleSummary: 'Open Daily (7 Days) · 8:00 AM – 9:00 PM',
    scheduleDetail: 'Call or WhatsApp to confirm immediate bay availability',
  },
  nav: {
    standard: 'How We Work',
    services: 'Services',
    transformations: 'Before & After',
    faq: 'FAQs',
    location: 'Find Us',
    bookService: 'Book a Visit',
    callWorkshop: '+971 55 541 6655',
    whatsappUs: 'WhatsApp',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
  },
  hero: {
    eyebrow: 'COMPLETE AUTO CARE · INDUSTRIAL AREA 11, SHARJAH',
    headlineTop: 'ONE GARAGE.',
    headlineBottom: 'EVERYTHING YOUR CAR NEEDS.',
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
          label: 'Industrial Area 11 Workshop',
          alt: 'Exterior storefront of SyamZ Garage (Tareeq Al Fakhr Auto Maintenance L.L.C.) in Industrial Area 11, Sharjah',
        },
        mechanical: {
          label: 'Multi-Lift Mechanical Hall',
          alt: 'Multi-bay mechanical workshop hall at SyamZ Garage Sharjah with hydraulic two-post lifts and epoxy floor',
        },
        detailing: {
          label: 'Performance & Finishing Bay',
          alt: 'Widebody Dodge Charger and Ford Mustang inside the SyamZ Garage finishing bay beside the WÜRTH paint booth',
        },
        wash: {
          label: 'Car Wash & Steam Bays',
          alt: 'Technician pressure-washing a raised vehicle on a hydraulic wash lift under the SyamZ Garage Sharjah canopy',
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
    eyebrow: 'BEFORE & AFTER · OUR WORK',
    heading: 'See the difference we deliver',
    subheading:
      'Switch between completed jobs and drag the slider to compare. Sample previews are shown below and will be updated with approved customer projects.',
    beforeLabel: 'BEFORE',
    beforeSublabel: 'Swirl marks & faded paint',
    afterLabel: 'AFTER',
    afterSublabel: 'After our polish',
    dragHint: 'Drag to compare, or use the arrow keys',
    sampleBadge: 'Sample Preview',
    presets: {
      before: 'Before',
      split: 'Half & half',
      after: 'After',
    },
    bookDetailingCta: 'Book a Polish',
    bookSimilarCta: 'Book This Service',
    highlights: [
      'Swirl marks and light scratches polished out',
      'Colour looks deeper in strong sunlight',
      'Sealed to help it stay glossy',
    ],
    pairs: {
      'paint-correction': {
        tabLabel: 'Paint Correction',
        title: 'Multi-Stage Paint Correction & Gloss Seal',
        beforeSublabel: 'Swirl marks & sun haze',
        afterSublabel: 'Deep mirror-gloss finish',
        highlights: [
          'Swirl marks and light scratches polished out',
          'Colour looks deeper in strong UAE sunlight',
          'Sealed to help protect clear-coat gloss',
        ],
      },
      'body-respray': {
        tabLabel: 'Body & Paint',
        title: 'Panel Repair & Oven Colour-Matched Respray',
        beforeSublabel: 'Body panel prep & priming',
        afterSublabel: 'OEM colour-matched finish',
        highlights: [
          'Panel denting and surface alignment before paint',
          'Computerised OEM colour matching to paint code',
          'Dust-controlled booth bake for smooth clear coat',
        ],
      },
      'steam-restoration': {
        tabLabel: 'Steam & Interior',
        title: 'Deep Steam Wash & Cabin Detailing',
        beforeSublabel: 'Dusty trims & engine bay',
        afterSublabel: 'Sanitised cabin & dressed finish',
        highlights: [
          'High-temperature steam cleaning for seats and vents',
          'Safe engine bay degrease and trim dressing',
          'Hand-dried microfibre finish with zero swirl marks',
        ],
      },
    },
  },
  gallery: {
    eyebrow: 'WORKSHOP SHOWCASE',
    heading: 'Photos & videos from the bays',
    subheading:
      'Step inside our Industrial Area 11, Sharjah workshop — real photos of our mechanical lifts, WÜRTH oven paint booth, wash bays, and reception lounge (with number plates concealed for owner privacy), alongside short sample work clips.',
    sampleBadge: 'Sample Preview',
    photoBadge: 'Photo',
    videoBadge: 'Video',
    filters: {
      all: 'All Work',
      photo: 'Photos',
      video: 'Videos',
    },
    playVideoHint: 'Play workshop clip',
    viewPhotoHint: 'Inspect full photo',
    bookSimilarCta: 'Book Similar Work',
    closeLabel: 'Close gallery preview',
    prevLabel: 'Previous item',
    nextLabel: 'Next item',
    items: {
      'work-exterior-facade': {
        title: 'SyamZ Garage® — Industrial Area 11',
        caption:
          'Our multi-bay Sharjah facility opposite the Industrial Area Police Station, with dedicated mechanical, wash, polish, and service lanes.',
      },
      'work-mechanical-hall': {
        title: 'Multi-Lift Mechanical Hall',
        caption:
          'Bright epoxy-floored workshop equipped with multiple two-post hydraulic lifts for SUVs, sedans, and daily servicing.',
      },
      'work-engine-overhaul': {
        title: 'Engine Overhaul & Heavy Mechanical Bay',
        caption:
          'Complete engine removal, inspection, and precision mechanical rebuilds handled in-house by our workshop technicians.',
      },
      'work-paint-booth': {
        title: 'WÜRTH Oven Paint & Spray Booth',
        caption:
          'Dedicated dust-controlled oven spray booth for OEM colour-matched resprays and smooth, baked clear-coat finishes.',
      },
      'work-performance-bay': {
        title: 'Performance & Finishing Bay',
        caption:
          'Clean indoor bay beside our spray booth for widebody muscle cars, coupes, and high-gloss finishing before handover.',
      },
      'work-wash-steam-bay': {
        title: 'Hydraulic Lift Car Wash & Steam Bay',
        caption:
          'Elevated underbody pressure wash, snow-foam exterior wash, and high-temperature steam sanitization under shaded bays.',
      },
      'work-reception-lounge': {
        title: 'Air-Conditioned Customer Reception',
        caption:
          'Comfortable indoor waiting lounge with direct viewing glass into the service bays while your vehicle is inspected.',
      },
      'work-detailing-reel': {
        title: 'Paint Correction & Polish Reel',
        caption: 'Short before-to-after polish preview from our detailing bay.',
      },
      'work-paint-booth-reel': {
        title: 'Spray Booth Refinishing Clip',
        caption: 'Panel prep to oven-baked clear-coat gloss transition.',
      },
    },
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
  faq: {
    eyebrow: 'COMMON QUESTIONS',
    heading: 'Frequently asked questions',
    subheading:
      'Quick answers about our hours, booking requests, estimates, and workshop location in Sharjah.',
    ctaTitle: 'Still have a question?',
    ctaSubtitle:
      'Message or call our reception team directly and we will help you right away.',
    ctaWhatsapp: 'Ask on WhatsApp',
    items: {
      'working-hours': {
        question: 'What are your working days and hours?',
        answer:
          'SyamZ Garage® is open daily, 7 days a week, from 8:00 AM to 9:00 PM. You can call or WhatsApp +971 55 541 6655 before visiting to confirm immediate bay availability.',
      },
      'booking-confirmation': {
        question: 'Is my appointment confirmed immediately when I submit the form?',
        answer:
          'Submitting the form creates an appointment request with a reference code that you send to us via WhatsApp or Email. Your time slot is confirmed once our workshop team replies to verify bay availability.',
      },
      'estimates-pricing': {
        question: 'Will I receive a clear estimate before any work starts?',
        answer:
          'Yes. We inspect or scan your vehicle first and confirm the scope of work and cost with you before starting any repair, painting, or detailing job.',
      },
      'service-duration': {
        question: 'How long does a typical service or repair take?',
        answer:
          'Routine jobs such as oil changes, car wash, steam cleaning, and computer diagnostics are usually completed the same day. Auto painting, bodywork, and major mechanical repairs depend on parts and curing time — we will give you a clear timeframe after inspection.',
      },
      'location-landmarks': {
        question: 'Where is SyamZ Garage® located in Sharjah?',
        answer:
          'We are in Industrial Area 11, Sharjah, U.A.E., directly opposite the Industrial Area Police Station (P.O. Box: 20151). Tap “Get Directions” below or ask us on WhatsApp for our live location pin.',
      },
      'services-offered': {
        question: 'What services do you provide under one roof?',
        answer:
          'We handle mechanical repairs, computer diagnostics, auto electrical and brake servicing, car wash and thermal steam cleaning, auto body repair and oven painting, multi-stage detailing and polishing, and periodic maintenance including oil changes and Car AC servicing.',
      },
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
    followUsHeading: 'Follow Us',
    legalEntityLabel: 'Company',
    taxRegistrationLabel: 'Tax Registration (TRN)',
    privacyNoticeLink: 'Privacy Notice',
    rightsReserved: 'All rights reserved.',
  },
  privacyModal: {
    eyebrow: 'UAE PRIVACY NOTICE',
    heading: 'How SyamZ Garage® handles your information',
    closeLabel: 'Close privacy notice',
    sections: [
      {
        title: '1. Who We Are',
        body: 'This website is operated by Tareeq Al Fakhr Auto Maintenance L.L.C. (SyamZ Garage®), Industrial Area 11, Opp. Industrial Area Police Station, P.O. Box: 20151, Sharjah, U.A.E. (TRN: 104839620200003).',
      },
      {
        title: '2. Appointment & Enquiry Information',
        body: 'When you fill out the booking request form, your vehicle details, preferred date, name, and phone number are formatted on your device so you can send them directly to our team via WhatsApp or Email. We do not store your form submission on a third-party database.',
      },
      {
        title: '3. Workshop Photos, Videos & Number Plates',
        body: 'Real customer vehicle photos and videos are published in our gallery only with customer consent, and vehicle number plates are concealed to protect owner privacy.',
      },
      {
        title: '4. Local Preferences & Analytics',
        body: 'We use your browser’s local storage solely to remember your language (English/Arabic) and display theme (Light/Dark). Where enabled, anonymised Google Analytics 4 (GA4) events measure aggregated page views and contact button clicks.',
      },
      {
        title: '5. Contact for Privacy Requests',
        body: 'To request removal of a vehicle photo or ask questions about your information, email syamzgarageuae@gmail.com or call/WhatsApp +971 55 541 6655.',
      },
    ],
  },
  mobileDock: {
    call: 'Call',
    whatsapp: 'WhatsApp',
    book: 'Book',
  },
  seoPages: {
    homeLabel: 'Home',
    servicesLabel: 'Services',
    includedHeading: 'What’s Included at Our Sharjah Workshop',
    faqHeading: 'Frequently Asked Questions',
    relatedHeading: 'Other Auto Services in Sharjah',
    bookServiceCta: 'Book This Service',
    whatsappCta: 'WhatsApp for a Quote',
    callCta: 'Call +971 55 541 6655',
    backToHomeCta: 'Back to Home',
    viewServicePageCta: 'Full Service Guide',
    visitWorkshopHeading: 'Visit SyamZ Garage® in Sharjah',
    visitWorkshopNote:
      'Industrial Area 11, Opp. Industrial Area Police Station, Sharjah, U.A.E. Open Daily (7 Days) · 8:00 AM – 9:00 PM.',
    notFoundBadge: 'HTTP 404 · PAGE NOT FOUND',
    notFoundHeading: 'We couldn’t find that page.',
    notFoundBody:
      'The link may be outdated or mistyped. Explore our Sharjah auto care services below or contact our workshop directly.',
    notFoundHomeCta: 'Go to Homepage',
    notFoundServicesCta: 'Browse All Services',
  },
};
