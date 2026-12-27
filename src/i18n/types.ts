export type Language = 'en' | 'ar';
export type Direction = 'ltr' | 'rtl';

export type ServiceCategory =
  | 'all'
  | 'mechanical'
  | 'wash-detailing'
  | 'body-paint'
  | 'maintenance';

export type PrimaryServiceId =
  | 'mechanical'
  | 'car-wash'
  | 'auto-painting'
  | 'detailing'
  | 'maintenance';

export type SecondaryCapabilityId =
  | 'oil-change'
  | 'steam-wash'
  | 'denting'
  | 'ac-service'
  | 'electrical'
  | 'diagnostics'
  | 'tyres'
  | 'brakes'
  | 'alignment';

export type SelectableServiceId = PrimaryServiceId | SecondaryCapabilityId;

export type TimeSlotId = 'morning' | 'midday' | 'afternoon';

export interface BookingValidationErrors {
  vehicleMake?: string;
  vehicleModel?: string;
  vehicleYear?: string;
  selectedServices?: string;
  preferredDate?: string;
  customerName?: string;
  phone?: string;
}

export type HeroSlideId = 'showroom' | 'mechanical' | 'detailing' | 'wash';

export interface PrimaryServiceTranslation {
  title: string;
  badge: string;
  summary: string;
  storyTitle: string;
  storySubtitle: string;
  storyMetric: string;
  highlights: string[];
}

export interface SecondaryCapabilityTranslation {
  title: string;
  subtitle: string;
}

export interface PillarTranslation {
  number: string;
  title: string;
  description: string;
}

export interface TranslationDictionary {
  meta: {
    pageTitle: string;
    metaDescription: string;
    langSwitchLabel: string;
    themeSwitchToLight: string;
    themeSwitchToDark: string;
    lightModeLabel: string;
    darkModeLabel: string;
    skipToContent: string;
  };
  preloader: {
    bayTag: string;
    telemetryLabel: string;
    skipButton: string;
    replayButton: string;
    openingStatus: string;
  };
  brand: {
    name: string;
    legalName: string;
    legalNameDual: {
      en: string;
      ar: string;
    };
    tagline: string;
    addressLine1: string;
    landmark: string;
    poBox: string;
    phoneDisplayLocal: string;
    phoneDisplayIntl: string;
    email: string;
    trnLabel: string;
    trnNumber: string;
    scheduleSummary: string;
    scheduleDetail: string;
  };
  nav: {
    standard: string;
    services: string;
    transformations: string;
    faq: string;
    location: string;
    bookService: string;
    callWorkshop: string;
    whatsappUs: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    eyebrow: string;
    headlineTop: string;
    headlineBottom: string;
    description: string;
    primaryCta: string;
    whatsappCta: string;
    callCta: string;
    scrollCue: string;
    carousel: {
      regionLabel: string;
      prevSlide: string;
      nextSlide: string;
      goToSlidePrefix: string;
      slides: Record<
        HeroSlideId,
        {
          label: string;
          alt: string;
        }
      >;
    };
    statsPill: {
      location: string;
      facility: string;
      trn: string;
      schedule: string;
    };
  };
  story: {
    eyebrow: string;
    heading: string;
    subheading: string;
    stepOfLabel: string;
    bookBayCta: string;
    scrollHint: string;
  };
  services: {
    eyebrow: string;
    heading: string;
    subheading: string;
    filters: Record<ServiceCategory, string>;
    inspectCta: string;
    selectServiceCta: string;
    selectedServiceCta: string;
    modal: {
      eyebrow: string;
      deliverablesHeading: string;
      bookThisServiceCta: string;
      closeLabel: string;
      whatsappInquiryCta: string;
    };
    primaryItems: Record<PrimaryServiceId, PrimaryServiceTranslation>;
    secondaryEyebrow: string;
    secondaryHeading: string;
    secondarySubheading: string;
    addCapabilityHint: string;
    secondaryItems: Record<SecondaryCapabilityId, SecondaryCapabilityTranslation>;
  };
  comparison: {
    eyebrow: string;
    heading: string;
    subheading: string;
    beforeLabel: string;
    beforeSublabel: string;
    afterLabel: string;
    afterSublabel: string;
    dragHint: string;
    sampleBadge: string;
    presets: {
      before: string;
      split: string;
      after: string;
    };
    bookDetailingCta: string;
    bookSimilarCta: string;
    highlights: [string, string, string];
    pairs: Record<
      'paint-correction' | 'body-respray' | 'steam-restoration',
      {
        tabLabel: string;
        title: string;
        beforeSublabel: string;
        afterSublabel: string;
        highlights: [string, string, string];
      }
    >;
  };
  gallery: {
    eyebrow: string;
    heading: string;
    subheading: string;
    sampleBadge: string;
    photoBadge: string;
    videoBadge: string;
    filters: {
      all: string;
      photo: string;
      video: string;
    };
    playVideoHint: string;
    viewPhotoHint: string;
    bookSimilarCta: string;
    closeLabel: string;
    prevLabel: string;
    nextLabel: string;
    items: Record<
      | 'work-exterior-facade'
      | 'work-mechanical-hall'
      | 'work-engine-overhaul'
      | 'work-paint-booth'
      | 'work-performance-bay'
      | 'work-wash-steam-bay'
      | 'work-reception-lounge'
      | 'work-detailing-reel'
      | 'work-paint-booth-reel',
      {
        title: string;
        caption: string;
      }
    >;
  };
  whyChoose: {
    eyebrow: string;
    heading: string;
    subheading: string;
    pillars: [PillarTranslation, PillarTranslation, PillarTranslation, PillarTranslation];
  };
  booking: {
    eyebrow: string;
    heading: string;
    subheading: string;
    steps: {
      step1: string;
      step2: string;
      nextCta: string;
      backCta: string;
    };
    sideHighlights: [string, string, string];
    directAssistanceTitle: string;
    directAssistanceText: string;
    fields: {
      vehicleSection: string;
      vehicleMake: string;
      vehicleMakePlaceholder: string;
      vehicleModel: string;
      vehicleModelPlaceholder: string;
      vehicleYear: string;
      vehicleYearPlaceholder: string;
      servicesSection: string;
      servicesHint: string;
      primaryGroupLabel: string;
      specializedGroupLabel: string;
      scheduleSection: string;
      preferredDate: string;
      preferredTime: string;
      timeSlots: Record<TimeSlotId, string>;
      contactSection: string;
      customerName: string;
      customerNamePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      notes: string;
      notesPlaceholder: string;
    };
    submitButton: string;
    requestNotice: string;
    dateFormatHint: string;
    selectedCountLabel: string;
    errors: {
      requiredMake: string;
      requiredModel: string;
      invalidYear: string;
      requiredServices: string;
      requiredDate: string;
      requiredName: string;
      invalidPhone: string;
    };
    confirmation: {
      badge: string;
      heading: string;
      message: string;
      referenceLabel: string;
      vehicleLabel: string;
      servicesLabel: string;
      slotLabel: string;
      customerLabel: string;
      whatsappSendCta: string;
      emailSendCta: string;
      resetCta: string;
    };
  };
  faq: {
    eyebrow: string;
    heading: string;
    subheading: string;
    ctaTitle: string;
    ctaSubtitle: string;
    ctaWhatsapp: string;
    items: Record<
      | 'working-hours'
      | 'booking-confirmation'
      | 'estimates-pricing'
      | 'service-duration'
      | 'location-landmarks'
      | 'services-offered',
      {
        question: string;
        answer: string;
      }
    >;
  };
  location: {
    eyebrow: string;
    heading: string;
    subheading: string;
    addressLabel: string;
    landmarkLabel: string;
    postalLabel: string;
    scheduleLabel: string;
    phoneLabel: string;
    emailLabel: string;
    directionsCta: string;
    whatsappLocationCta: string;
    mapTitle: string;
    mapOverlayBadge: string;
    mapLandmarkHint: string;
  };
  footer: {
    description: string;
    quickLinksHeading: string;
    coreServicesHeading: string;
    followUsHeading: string;
    legalEntityLabel: string;
    taxRegistrationLabel: string;
    privacyNoticeLink: string;
    rightsReserved: string;
  };
  privacyModal: {
    eyebrow: string;
    heading: string;
    closeLabel: string;
    sections: Array<{
      title: string;
      body: string;
    }>;
  };
  mobileDock: {
    call: string;
    whatsapp: string;
    book: string;
  };
  seoPages: {
    homeLabel: string;
    servicesLabel: string;
    includedHeading: string;
    faqHeading: string;
    relatedHeading: string;
    bookServiceCta: string;
    whatsappCta: string;
    callCta: string;
    backToHomeCta: string;
    viewServicePageCta: string;
    visitWorkshopHeading: string;
    visitWorkshopNote: string;
    notFoundBadge: string;
    notFoundHeading: string;
    notFoundBody: string;
    notFoundHomeCta: string;
    notFoundServicesCta: string;
  };
}
