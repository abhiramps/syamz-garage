import type { Language, SelectableServiceId } from '../i18n/types';

export const SITE_ORIGIN = 'https://www.syamzgarage.com';

export interface ServicePageFaq {
  question: string;
  answer: string;
}

export interface ServicePageLocalizedCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  shortTitle: string;
  intro: string;
  inclusions: string[];
  faqs: ServicePageFaq[];
  whatsappPrefill: string;
}

export interface ServicePageRouteConfig {
  slug: string;
  path: string;
  serviceId: SelectableServiceId;
  image: string;
  relatedSlugs: string[];
  copy: Record<Language, ServicePageLocalizedCopy>;
}

export const SERVICE_PAGE_ROUTES: ServicePageRouteConfig[] = [
  {
    slug: 'mechanical-repairs-sharjah',
    path: '/services/mechanical-repairs-sharjah',
    serviceId: 'mechanical',
    image: '/images/workshop/workshop-engine-overhaul.webp',
    relatedSlugs: [
      'auto-electrical-computer-diagnostics-sharjah',
      'brake-service-repair-sharjah',
      'periodic-maintenance-oil-change-sharjah',
    ],
    copy: {
      en: {
        metaTitle: 'Mechanical Car Repairs in Sharjah | SyamZ Garage®',
        metaDescription:
          'Engine, suspension, gearbox, cooling & mechanical car repairs in Industrial Area 11, Sharjah. Clear estimate before work starts. Call +971 55 541 6655.',
        eyebrow: 'MECHANICAL WORKSHOP · INDUSTRIAL AREA 11, SHARJAH',
        h1: 'Mechanical Car Repairs in Sharjah',
        shortTitle: 'Mechanical Repairs',
        intro:
          'From engine diagnostics and overheating fixes to suspension rebuilds and drivetrain work, our mechanical bays in Industrial Area 11, Sharjah (opposite the Industrial Area Police Station) diagnose the root cause first and share a clear estimate before any repair begins.',
        inclusions: [
          'Engine repair, timing components, belts, and cooling system servicing',
          'Suspension, shock absorbers, steering rack, and underbody repairs',
          'Gearbox, clutch, mountings, and fluid leak troubleshooting',
          'Full OBD computer diagnostics and road-test verification',
          'Clear scope and cost confirmation prior to starting work',
        ],
        faqs: [
          {
            question: 'Do you inspect the car and share an estimate before repairing it?',
            answer:
              'Yes. We run a physical and diagnostic inspection first and confirm the exact scope of work and cost with you before starting any mechanical repair.',
          },
          {
            question: 'Where is your mechanical workshop located in Sharjah?',
            answer:
              'SyamZ Garage® (Tareeq Al Fakhr Auto Maintenance L.L.C.) is in Industrial Area 11, Sharjah, U.A.E., directly opposite the Industrial Area Police Station.',
          },
        ],
        whatsappPrefill:
          'Hello SyamZ Garage®, I would like to enquire about Mechanical Car Repairs in Sharjah.',
      },
      ar: {
        metaTitle: 'إصلاح ميكانيكا السيارات في الشارقة | سيامز مرآب',
        metaDescription:
          'إصلاح المحرك والتعليق وناقل الحركة ونظام التبريد في المنطقة الصناعية 11 بالشارقة. عرض سعر واضح قبل بدء العمل. اتصل على +971 55 541 6655.',
        eyebrow: 'ورشة الميكانيكا · المنطقة الصناعية 11، الشارقة',
        h1: 'إصلاح ميكانيكا السيارات في الشارقة',
        shortTitle: 'الإصلاحات الميكانيكية',
        intro:
          'من فحص المحرك وحل مشاكل الحرارة إلى إصلاح نظام التعليق وناقل الحركة، يقوم فريق الميكانيكا لدينا في المنطقة الصناعية 11 بالشارقة (مقابل مركز شرطة المنطقة الصناعية) بتشخيص السبب الجذري أولاً وتقديم تقدير واضح قبل بدء أي عمل.',
        inclusions: [
          'إصلاح المحرك والسيور ونظام التبريد والرديتر',
          'إصلاح نظام التعليق والمساعدات والتوجيه وأسفل السيارة',
          'فحص وإصلاح ناقل الحركة والكراسي وتسريبات السوائل',
          'فحص كمبيوتر OBD شامل وتجربة قيادة للتأكد من الإصلاح',
          'تأكيد نطاق العمل والتكلفة بوضوح قبل بدء الإصلاح',
        ],
        faqs: [
          {
            question: 'هل يتم فحص السيارة وتقديم عرض سعر قبل الإصلاح؟',
            answer:
              'نعم، نقوم بالفحص الميكانيكي وفحص الكمبيوتر أولاً ونؤكد معك نطاق العمل والتكلفة قبل البدء في أي إصلاح.',
          },
          {
            question: 'أين تقع ورشة الميكانيكا في الشارقة؟',
            answer:
              'نقع في المنطقة الصناعية 11 بالشارقة، إ.ع.م، مقابل مركز شرطة المنطقة الصناعية مباشرة.',
          },
        ],
        whatsappPrefill:
          'مرحباً سيامز مرآب، أرغب بالاستفسار عن خدمة الإصلاحات الميكانيكية في الشارقة.',
      },
    },
  },
  {
    slug: 'car-wash-steam-cleaning-sharjah',
    path: '/services/car-wash-steam-cleaning-sharjah',
    serviceId: 'car-wash',
    image: '/images/workshop/workshop-wash-steam-bay.webp',
    relatedSlugs: [
      'car-detailing-polishing-sharjah',
      'auto-body-repair-painting-sharjah',
      'periodic-maintenance-oil-change-sharjah',
    ],
    copy: {
      en: {
        metaTitle: 'Car Wash & Steam Cleaning in Sharjah | SyamZ Garage®',
        metaDescription:
          'Snow-foam exterior wash, interior deep cleaning & thermal steam sanitization in Industrial Area 11, Sharjah. Open daily 8 AM–9 PM. Call +971 55 541 6655.',
        eyebrow: 'WASH & STEAM BAY · INDUSTRIAL AREA 11, SHARJAH',
        h1: 'Car Wash & Steam Cleaning in Sharjah',
        shortTitle: 'Car Wash & Steam Cleaning',
        intro:
          'Keep your vehicle spotless inside and out with pH-neutral snow-foam exterior washing, wheel and arch cleaning, and high-temperature thermal steam sanitization designed for UAE dust and heat.',
        inclusions: [
          'Scratch-safe pH-neutral snow-foam wash and microfiber drying',
          'High-temperature thermal steam sanitization for cabin, vents, and seats',
          'Interior vacuuming, dashboard conditioning, and glass cleaning',
          'Alloy wheel, brake-dust, and underbody rinse cleaning',
          'Same-day turnaround 7 days a week (8:00 AM – 9:00 PM)',
        ],
        faqs: [
          {
            question: 'How does thermal steam cleaning help car interiors in Sharjah?',
            answer:
              'High-temperature steam lifts embedded dust, lifts stubborn stains, and sanitizes AC vents, fabrics, and touchpoints without harsh chemical residue.',
          },
          {
            question: 'Can I book a car wash or steam clean the same day?',
            answer:
              'Yes. We are open daily from 8:00 AM to 9:00 PM — call or WhatsApp +971 55 541 6655 to confirm immediate bay availability.',
          },
        ],
        whatsappPrefill:
          'Hello SyamZ Garage®, I would like to book Car Wash & Steam Cleaning in Sharjah.',
      },
      ar: {
        metaTitle: 'غسيل السيارات والتنظيف بالبخار في الشارقة | سيامز مرآب',
        metaDescription:
          'غسيل رغوي خارجي وتنظيف داخلي عميق وتعقيم حراري بالبخار في المنطقة الصناعية 11 بالشارقة. مفتوح يومياً 8 صباحاً–9 مساءً. +971 55 541 6655.',
        eyebrow: 'قسم الغسيل والبخار · المنطقة الصناعية 11، الشارقة',
        h1: 'غسيل السيارات والتنظيف بالبخار في الشارقة',
        shortTitle: 'غسيل السيارات والتنظيف بالبخار',
        intro:
          'حافظ على نظافة سيارتك من الداخل والخارج عبر الغسيل الرغوي الآمن على الطلاء، وتنظيف الجنوط، والتعقيم الحراري بالبخار المصمم للتعامل مع الغبار وحرارة الأجواء في الإمارات.',
        inclusions: [
          'غسيل رغوي متوازن الحموضة وتجفيف بأقمشة مايكروفايبر ناعمة',
          'تعقيم حراري بالبخار للمقصورة وفتحات التكييف والمقاعد',
          'تنظيف داخلي شامل بالمكنسة وتلميع التابلوه والزجاج',
          'تنظيف الجنوط وإزالة أتربة الفرامل وشطف أسفل السيارة',
          'إنجاز في نفس اليوم طوال أيام الأسبوع (8:00 صباحاً – 9:00 مساءً)',
        ],
        faqs: [
          {
            question: 'ما فائدة التنظيف بالبخار لمقصورة السيارة؟',
            answer:
              'يزيل البخار الحراري الغبار العالق والبقع ويعقم فتحات التكييف والمقاعد دون ترك بقايا كيميائية مزعجة.',
          },
          {
            question: 'هل يمكن حجز الغسيل أو البخار في نفس اليوم؟',
            answer:
              'نعم، نعمل يومياً من 8:00 صباحاً حتى 9:00 مساءً. تواصل معنا عبر الاتصال أو واتساب على +971 55 541 6655 لتأكيد توفر القسم فوراً.',
          },
        ],
        whatsappPrefill:
          'مرحباً سيامز مرآب، أرغب بحجز خدمة غسيل السيارات والتنظيف بالبخار في الشارقة.',
      },
    },
  },
  {
    slug: 'auto-body-repair-painting-sharjah',
    path: '/services/auto-body-repair-painting-sharjah',
    serviceId: 'auto-painting',
    image: '/images/workshop/workshop-paint-booth.webp',
    relatedSlugs: [
      'car-detailing-polishing-sharjah',
      'car-wash-steam-cleaning-sharjah',
      'mechanical-repairs-sharjah',
    ],
    copy: {
      en: {
        metaTitle: 'Auto Body Repair & Car Painting in Sharjah | SyamZ Garage®',
        metaDescription:
          'Panel beating, dent removal, computerized OEM color matching & oven car painting in Industrial Area 11, Sharjah. Request a quote: +971 55 541 6655.',
        eyebrow: 'BODY & PAINT BOOTH · INDUSTRIAL AREA 11, SHARJAH',
        h1: 'Auto Body Repair & Car Painting in Sharjah',
        shortTitle: 'Auto Body Repair & Painting',
        intro:
          'Restore factory body lines and paint depth with precision dent removal, panel alignment, computerized OEM color matching, and dust-controlled oven paint curing at our Sharjah workshop.',
        inclusions: [
          'Panel beating, bumper repair, and precision dent removal',
          'Computerized OEM paint code & color matching',
          'Spot touch-ups, panel resprays, and full-body oven refinishing',
          'High-gloss UV-resistant clear coat built for UAE sun',
          'Final wet-sand, polish, and panel-gap inspection before handover',
        ],
        faqs: [
          {
            question: 'How do you match my car’s factory paint color?',
            answer:
              'We use your vehicle’s OEM paint code together with computerized color-matching formulas and test spray-outs to ensure seamless blending with adjacent panels.',
          },
          {
            question: 'How long does bumper or panel painting take?',
            answer:
              'Small bumper or single-panel jobs are typically completed within 1–2 days including prep and oven curing. Full resprays depend on bodywork scope and are quoted clearly after inspection.',
          },
        ],
        whatsappPrefill:
          'Hello SyamZ Garage®, I would like an estimate for Auto Body Repair & Car Painting in Sharjah.',
      },
      ar: {
        metaTitle: 'سمكرة وصبغ السيارات في الشارقة | سيامز مرآب',
        metaDescription:
          'إزالة الصدمات والسمكرة ومطابقة الألوان بالكمبيوتر وصبغ السيارات بالفرن في المنطقة الصناعية 11 بالشارقة. اطلب عرض سعر: +971 55 541 6655.',
        eyebrow: 'قسم السمكرة والصبغ · المنطقة الصناعية 11، الشارقة',
        h1: 'سمكرة وصبغ السيارات في الشارقة',
        shortTitle: 'سمكرة وإصلاح الهيكل والصبغ',
        intro:
          'استعد مظهر سيارتك المصنعي عبر السمكرة الدقيقة، وإزالة الانبعاجات، ومطابقة ألوان المصنع بالكمبيوتر، والصبغ داخل فرن مخصص في ورشتنا بالشارقة.',
        inclusions: [
          'سمكرة الهيكل وإصلاح الصدامات وإزالة الانبعاجات بدقة',
          'مطابقة ألوان المصنع بالكمبيوتر وفق كود اللون الأصلي',
          'صبغ موضعي أو صبغ قطع محددة أو صبغ كامل بالفرن',
          'طبقة حماية لامعة مقاومة للأشعة فوق البنفسجية وحرارة الشمس',
          'تلميع نهائي وفحص دقيق لجودة الطلاء قبل التسليم',
        ],
        faqs: [
          {
            question: 'كيف تضمنون مطابقة لون الطلاء الأصلي للسيارة؟',
            answer:
              'نستخدم كود اللون الأصلي من المصنع مع نظام مطابقة الألوان بالكمبيوتر لضمان تناسق تام مع بقية أجزاء الهيكل.',
          },
          {
            question: 'كم يستغرق صبغ صدام أو قطعة واحدة؟',
            answer:
              'عادة ما يستغرق صبغ قطعة أو صدام من يوم إلى يومين شاملاً التجهيز والتجفيف بالفرن، ونوضح المدة الدقيقة بعد المعاينة.',
          },
        ],
        whatsappPrefill:
          'مرحباً سيامز مرآب، أرغب بطلب عرض سعر لخدمة سمكرة وصبغ السيارات في الشارقة.',
      },
    },
  },
  {
    slug: 'car-detailing-polishing-sharjah',
    path: '/services/car-detailing-polishing-sharjah',
    serviceId: 'detailing',
    image: '/images/workshop/workshop-performance-bay.webp',
    relatedSlugs: [
      'car-wash-steam-cleaning-sharjah',
      'auto-body-repair-painting-sharjah',
      'periodic-maintenance-oil-change-sharjah',
    ],
    copy: {
      en: {
        metaTitle: 'Car Detailing & Polishing in Sharjah | SyamZ Garage®',
        metaDescription:
          'Multi-stage paint correction, swirl removal, headlight restoration & ceramic gloss protection in Industrial Area 11, Sharjah. Call +971 55 541 6655.',
        eyebrow: 'DETAILING STUDIO · INDUSTRIAL AREA 11, SHARJAH',
        h1: 'Car Detailing & Polishing in Sharjah',
        shortTitle: 'Car Detailing & Polishing',
        intro:
          'Eliminate swirl marks, sand haze, and oxidation with multi-stage machine paint correction, deep interior detailing, and durable UV/ceramic gloss protection tailored for UAE roads.',
        inclusions: [
          'Multi-stage machine compounding and finishing polish for mirror clarity',
          'Swirl-mark, light scratch, and sun-oxidation correction',
          'UV sealant and ceramic gloss protection layers',
          'Headlight clarity restoration and exterior trim rejuvenation',
          'Full interior leather conditioning and fabric deep detailing',
        ],
        faqs: [
          {
            question: 'Can polishing remove car wash swirl marks and dull paint?',
            answer:
              'Yes. Multi-stage machine paint correction safely levels micro-scratches, swirl marks, and sun oxidation to restore deep gloss.',
          },
          {
            question: 'How long does full car detailing and polishing take?',
            answer:
              'Depending on vehicle size and paint condition, full exterior correction and interior detailing typically takes 1 day. We confirm exact timing upon inspection.',
          },
        ],
        whatsappPrefill:
          'Hello SyamZ Garage®, I would like to enquire about Car Detailing & Polishing in Sharjah.',
      },
      ar: {
        metaTitle: 'تلميع وتفصيل السيارات في الشارقة | سيامز مرآب',
        metaDescription:
          'تصحيح الطلاء متعدد المراحل وإزالة الخدوش السطحية وحماية السيراميك واللمعان في المنطقة الصناعية 11 بالشارقة. اتصل على +971 55 541 6655.',
        eyebrow: 'استوديو التلميع والتفصيل · المنطقة الصناعية 11، الشارقة',
        h1: 'تلميع وتفصيل السيارات في الشارقة',
        shortTitle: 'تلميع وتفصيل السيارات',
        intro:
          'تخلص من دوائر الغسيل والبهتان والأكسدة عبر تصحيح الطلاء متعدد المراحل والتلميع الاحترافي وحماية السيراميك المقاومة لأشعة الشمس في الإمارات.',
        inclusions: [
          'تصحيح وتلميع الطلاء متعدد المراحل لاستعادة اللمعان العميق',
          'إزالة آثار الدوائر والخدوش السطحية وأكسدة الشمس',
          'طبقات حماية ضد الأشعة فوق البنفسجية ولمعان السيراميك',
          'تلميع وتجديد المصابيح الأمامية والأجزاء البلاستيكية الخارجية',
          'تنظيف وترطيب الجلد وتفصيل المقصورة الداخلية بالكامل',
        ],
        faqs: [
          {
            question: 'هل يزيل التلميع آثار دوائر الغسيل وبهتان الطلاء؟',
            answer:
              'نعم، يعمل تصحيح الطلاء متعدد المراحل على إزالة الخدوش السطحية ودوائر الغسيل واستعادة نقاء ولمعان الطلاء.',
          },
          {
            question: 'كم يستغرق التلميع والتفصيل الكامل للسيارة؟',
            answer:
              'يستغرق عادةً يوماً واحداً حسب حجم السيارة وحالة الطلاء، ونؤكد لك المدة الدقيقة بعد الفحص.',
          },
        ],
        whatsappPrefill:
          'مرحباً سيامز مرآب، أرغب بالاستفسار عن خدمة تلميع وتفصيل السيارات في الشارقة.',
      },
    },
  },
  {
    slug: 'periodic-maintenance-oil-change-sharjah',
    path: '/services/periodic-maintenance-oil-change-sharjah',
    serviceId: 'maintenance',
    image: '/images/workshop/workshop-mechanical-hall.webp',
    relatedSlugs: [
      'car-ac-service-repair-sharjah',
      'brake-service-repair-sharjah',
      'mechanical-repairs-sharjah',
    ],
    copy: {
      en: {
        metaTitle: 'Periodic Car Maintenance & Oil Change in Sharjah | SyamZ Garage®',
        metaDescription:
          'Synthetic engine oil change, genuine filters, fluid top-ups & multi-point preventive car servicing in Industrial Area 11, Sharjah. Call +971 55 541 6655.',
        eyebrow: 'SERVICING & OIL BAY · INDUSTRIAL AREA 11, SHARJAH',
        h1: 'Periodic Car Maintenance & Oil Change in Sharjah',
        shortTitle: 'Periodic Maintenance & Oil Change',
        intro:
          'Stay ahead of costly breakdowns with manufacturer-grade synthetic oil changes, oil/air/cabin filter replacements, fluid checks, and thorough multi-point preventive inspections.',
        inclusions: [
          'Full synthetic engine oil change matched to manufacturer viscosity specs',
          'Engine oil filter, air filter, and AC cabin filter replacement',
          'Coolant, brake fluid, power steering, and transmission fluid inspection',
          'Battery health, belts, hoses, wipers, and underbody safety check',
          'Fast same-day servicing open 7 days a week in Sharjah',
        ],
        faqs: [
          {
            question: 'How often should I change engine oil in UAE driving conditions?',
            answer:
              'With full synthetic oil, most vehicles require servicing every 10,000 km or 6 months — whichever comes first — due to high ambient temperatures and stop-start traffic.',
          },
          {
            question: 'How long does a standard oil change and service take?',
            answer:
              'Routine oil, filter, and multi-point inspection services are typically completed the same day, often within 45–90 minutes depending on bay queue.',
          },
        ],
        whatsappPrefill:
          'Hello SyamZ Garage®, I would like to book a Periodic Maintenance & Oil Change in Sharjah.',
      },
      ar: {
        metaTitle: 'الصيانة الدورية وتغيير زيت السيارة في الشارقة | سيامز مرآب',
        metaDescription:
          'تغيير زيت المحرك التخليقي والفلاتر وفحص السوائل والصيانة الوقائية الشاملة في المنطقة الصناعية 11 بالشارقة. اتصل على +971 55 541 6655.',
        eyebrow: 'قسم الصيانة الدورية والزيت · المنطقة الصناعية 11، الشارقة',
        h1: 'الصيانة الدورية وتغيير زيت السيارة في الشارقة',
        shortTitle: 'الصيانة الدورية وتغيير الزيت',
        intro:
          'تجنب الأعطال المكلفة مع خدمة تغيير الزيت التخليقي المطابق لمواصفات المصنع، وتبديل الفلاتر، وفحص السوائل، والفحص الوقائي متعدد النقاط في ورشتنا بالشارقة.',
        inclusions: [
          'تغيير زيت المحرك التخليقي بالكامل وفق اللزوجة الموصى بها',
          'تبديل فلتر الزيت وفلتر الهواء وفلتر مكيف المقصورة',
          'فحص سائل التبريد وزيت الفرامل وزيت المقود وناقل الحركة',
          'فحص حالة البطارية والسيور والخراطيم وسلامة أسفل السيارة',
          'إنجاز سريع في نفس اليوم طوال أيام الأسبوع في الشارقة',
        ],
        faqs: [
          {
            question: 'كل كم كيلومتر يُنصح بتغيير زيت المحرك في الإمارات؟',
            answer:
              'مع الزيت التخليقي الكامل يُنصح عادةً بالصيانة كل 10,000 كم أو كل 6 أشهر أيهما أقرب نظراً لارتفاع درجات الحرارة.',
          },
          {
            question: 'كم يستغرق تغيير الزيت والفحص الدوري؟',
            answer:
              'يُنجز تغيير الزيت والفلاتر والفحص متعدد النقاط في نفس اليوم وعادة خلال 45 إلى 90 دقيقة.',
          },
        ],
        whatsappPrefill:
          'مرحباً سيامز مرآب، أرغب بحجز خدمة الصيانة الدورية وتغيير الزيت في الشارقة.',
      },
    },
  },
  {
    slug: 'car-ac-service-repair-sharjah',
    path: '/services/car-ac-service-repair-sharjah',
    serviceId: 'ac-service',
    image: '/images/workshop/workshop-mechanical-hall.webp',
    relatedSlugs: [
      'periodic-maintenance-oil-change-sharjah',
      'auto-electrical-computer-diagnostics-sharjah',
      'mechanical-repairs-sharjah',
    ],
    copy: {
      en: {
        metaTitle: 'Car AC Service & Repair in Sharjah | SyamZ Garage®',
        metaDescription:
          'Car AC gas refill, leak detection, compressor, condenser & evaporator repair in Industrial Area 11, Sharjah. Beat the UAE heat — call +971 55 541 6655.',
        eyebrow: 'CAR AC SPECIALISTS · INDUSTRIAL AREA 11, SHARJAH',
        h1: 'Car AC Service & Repair in Sharjah',
        shortTitle: 'Car AC Service & Repair',
        intro:
          'Weak cooling or warm air in Sharjah traffic? Our AC technicians perform pressure leak testing, refrigerant recovery and recharge, compressor and condenser repairs, and cabin filter replacement.',
        inclusions: [
          'AC system pressure test and UV/electronic refrigerant leak detection',
          'Precision refrigerant recovery, vacuuming, and gas refill',
          'AC compressor, condenser, evaporator, and expansion valve repair',
          'Cabin AC filter replacement and cooling vent temperature verification',
          'Clear diagnostic quote before replacing any AC component',
        ],
        faqs: [
          {
            question: 'Why is my car AC blowing warm air even after a gas top-up?',
            answer:
              'Recurring warm air usually indicates a refrigerant leak, weak compressor, blocked condenser, or faulty cooling fan. We pressure-test the system first so you do not waste money on repeated refills.',
          },
          {
            question: 'Can you check and refill my car AC the same day?',
            answer:
              'Yes. Standard AC inspections, leak checks, and refrigerant refills are normally completed the same day.',
          },
        ],
        whatsappPrefill:
          'Hello SyamZ Garage®, I would like to book Car AC Service & Repair in Sharjah.',
      },
      ar: {
        metaTitle: 'صيانة وإصلاح مكيف السيارة في الشارقة | سيامز مرآب',
        metaDescription:
          'تعبئة غاز المكيف وفحص التسريب وإصلاح الكمبروسر والكوندنسر والثلاجة في المنطقة الصناعية 11 بالشارقة. اتصل على +971 55 541 6655.',
        eyebrow: 'خدمة تكييف السيارات · المنطقة الصناعية 11، الشارقة',
        h1: 'صيانة وإصلاح مكيف السيارة في الشارقة',
        shortTitle: 'صيانة وإصلاح مكيف السيارة',
        intro:
          'هل تعاني من ضعف التبريد في حرارة الشارقة؟ يقوم فنيو التكييف لدينا بفحص ضغط وتسريب الغاز، وإعادة تعبئة الفريون بدقة، وإصلاح الكمبروسر والمبرد وتبديل فلتر المكيف.',
        inclusions: [
          'فحص ضغط نظام التكييف واكتشاف تسريبات الغاز بدقة',
          'سحب وتفريغ الهواء وإعادة تعبئة غاز المكيف وفق المواصفات',
          'فحص وإصلاح الكمبروسر والكوندنسر وثلاجة المكيف والصمامات',
          'تبديل فلتر المكيف وقياس برودة الهواء عند الفتحات',
          'تقدير واضح للتكلفة قبل استبدال أي قطعة',
        ],
        faqs: [
          {
            question: 'لماذا يضعف تبريد المكيف بعد فترة قصيرة من تعبئة الغاز؟',
            answer:
              'عادةً ما يدل ذلك على تسريب في النظام أو ضعف الكمبروسر أو اتساخ الكوندنسر. نفحص النظام بالضغط أولاً لعلاج السبب الجذري.',
          },
          {
            question: 'هل تتوفر خدمة فحص وتعبئة غاز المكيف في نفس اليوم؟',
            answer:
              'نعم، يتم إنجاز فحص المكيف والتأكد من التسريب وتعبئة الغاز في نفس اليوم.',
          },
        ],
        whatsappPrefill:
          'مرحباً سيامز مرآب، أرغب بحجز خدمة صيانة وإصلاح مكيف السيارة في الشارقة.',
      },
    },
  },
  {
    slug: 'auto-electrical-computer-diagnostics-sharjah',
    path: '/services/auto-electrical-computer-diagnostics-sharjah',
    serviceId: 'electrical',
    image: '/images/showroom/hero-workshop-electrical.webp',
    relatedSlugs: [
      'mechanical-repairs-sharjah',
      'car-ac-service-repair-sharjah',
      'brake-service-repair-sharjah',
    ],
    copy: {
      en: {
        metaTitle: 'Auto Electrical & Computer Diagnostics in Sharjah | SyamZ Garage®',
        metaDescription:
          'OBD computer scanning, check-engine light diagnosis, battery, alternator, starter & wiring fault repair in Industrial Area 11, Sharjah. +971 55 541 6655.',
        eyebrow: 'ELECTRICAL & OBD BAY · INDUSTRIAL AREA 11, SHARJAH',
        h1: 'Auto Electrical & Computer Diagnostics in Sharjah',
        shortTitle: 'Auto Electrical & Diagnostics',
        intro:
          'Dashboard warning lights, starting trouble, or electrical gremlins? We combine multi-system OBD computer scanning with hands-on circuit testing to pinpoint faults accurately without guesswork.',
        inclusions: [
          'Full-vehicle OBD-II computer diagnostics and live sensor data analysis',
          'Check-engine, ABS, airbag, and traction warning light troubleshooting',
          'Battery testing, alternator charging system, and starter motor repair',
          'Wiring harness, fuse/relay box, lighting, and sensor replacements',
          'Post-repair fault-code verification and system reset',
        ],
        faqs: [
          {
            question: 'My check-engine light is on — can you scan it today?',
            answer:
              'Yes. We offer same-day computer diagnostics in Industrial Area 11, Sharjah, and explain the fault codes and recommended repair clearly.',
          },
          {
            question: 'Do you repair alternators, starters, and battery drain issues?',
            answer:
              'Yes. Our auto electricians test battery load, alternator output, parasitic drain, and starter circuits to resolve electrical faults reliably.',
          },
        ],
        whatsappPrefill:
          'Hello SyamZ Garage®, I would like to book Auto Electrical & Computer Diagnostics in Sharjah.',
      },
      ar: {
        metaTitle: 'كهرباء السيارات وفحص الكمبيوتر في الشارقة | سيامز مرآب',
        metaDescription:
          'فحص كمبيوتر OBD، تشخيص لمبة المحرك، إصلاح البطارية والدينمو والسلف والأسلاك الكهربائية في المنطقة الصناعية 11 بالشارقة. +971 55 541 6655.',
        eyebrow: 'قسم الكهرباء وفحص الكمبيوتر · المنطقة الصناعية 11، الشارقة',
        h1: 'كهرباء السيارات وفحص الكمبيوتر في الشارقة',
        shortTitle: 'كهرباء السيارات وفحص الكمبيوتر',
        intro:
          'هل ظهرت علامة تحذير في الطبلون أو مشكلة في التشغيل أو الكهرباء؟ نجمع بين فحص الكمبيوتر الشامل واختبار الدوائر الكهربائية لتحديد العطل بدقة دون تخمين.',
        inclusions: [
          'فحص كمبيوتر شامل لجميع الأنظمة وقراءة بيانات الحساسات',
          'تشخيص لمبة المحرك وABS والوسائد الهوائية وأنظمة الثبات',
          'فحص البطارية وإصلاح الدينمو والسلف ونظام الشحن',
          'إصلاح الضفيرة وعلبة الفيوزات والإضاءة واستبدال الحساسات',
          'إعادة فحص الأكواد والتأكد من اختفاء العطل بعد الإصلاح',
        ],
        faqs: [
          {
            question: 'ظهرت لمبة المحرك في سيارتي — هل يمكن فحصها اليوم؟',
            answer:
              'نعم، نوفر فحص الكمبيوتر في نفس اليوم في المنطقة الصناعية 11 بالشارقة مع شرح واضح لأكواد الأعطال والحل المناسب.',
          },
          {
            question: 'هل تصلحون مشاكل الدينمو والسلف وتهريب البطارية؟',
            answer:
              'نعم، يقوم فنيو الكهرباء لدينا بفحص البطارية والشحن وتهريب الكهرباء والسلف لمعالجة المشكلة من جذورها.',
          },
        ],
        whatsappPrefill:
          'مرحباً سيامز مرآب، أرغب بحجز خدمة كهرباء السيارات وفحص الكمبيوتر في الشارقة.',
      },
    },
  },
  {
    slug: 'brake-service-repair-sharjah',
    path: '/services/brake-service-repair-sharjah',
    serviceId: 'brakes',
    image: '/images/workshop/workshop-entrance-bays.webp',
    relatedSlugs: [
      'mechanical-repairs-sharjah',
      'periodic-maintenance-oil-change-sharjah',
      'auto-electrical-computer-diagnostics-sharjah',
    ],
    copy: {
      en: {
        metaTitle: 'Car Brake Service & Repair in Sharjah | SyamZ Garage®',
        metaDescription:
          'Brake pad & disc replacement, rotor skimming, caliper repair, ABS diagnostics & brake fluid flush in Industrial Area 11, Sharjah. Call +971 55 541 6655.',
        eyebrow: 'BRAKE SAFETY BAY · INDUSTRIAL AREA 11, SHARJAH',
        h1: 'Car Brake Service & Repair in Sharjah',
        shortTitle: 'Brake Service & Repair',
        intro:
          'Squealing brakes, pedal vibration, or longer stopping distances? Our Sharjah workshop inspects pads, discs, calipers, hoses, and ABS sensors to restore confident, quiet braking.',
        inclusions: [
          'Front and rear brake pad replacement with OEM-grade components',
          'Brake disc/rotor inspection, skimming, or replacement',
          'Brake caliper servicing, guide-pin lubrication, and seal repair',
          'ABS warning light diagnostics and wheel speed sensor replacement',
          'Brake fluid flush, bleeding, and stopping-performance test',
        ],
        faqs: [
          {
            question: 'What are the signs my car needs immediate brake service?',
            answer:
              'Squealing or grinding noises, steering wheel vibration when braking, a soft/spongy pedal, or a dashboard brake/ABS warning light all warrant immediate inspection.',
          },
          {
            question: 'Can brake pads and discs be replaced the same day?',
            answer:
              'Yes. Most brake pad, disc, and fluid services are completed the same day at our Industrial Area 11, Sharjah workshop.',
          },
        ],
        whatsappPrefill:
          'Hello SyamZ Garage®, I would like to book Car Brake Service & Repair in Sharjah.',
      },
      ar: {
        metaTitle: 'صيانة وإصلاح فرامل السيارات في الشارقة | سيامز مرآب',
        metaDescription:
          'تغيير فحمات وهوبات الفرامل، خرط الديسكات، صيانة الكاليبر وفحص ABS وتبديل زيت الفرامل في المنطقة الصناعية 11 بالشارقة. +971 55 541 6655.',
        eyebrow: 'قسم صيانة الفرامل · المنطقة الصناعية 11، الشارقة',
        h1: 'صيانة وإصلاح فرامل السيارات في الشارقة',
        shortTitle: 'صيانة وإصلاح الفرامل',
        intro:
          'هل تسمع صوت صفير أو تشعر برجة عند الضغط على الفرامل؟ يقوم فريقنا في الشارقة بفحص الفحمات والهوبات والكاليبر وحساسات ABS لاستعادة أداء فرملة آمن وهادئ.',
        inclusions: [
          'تغيير فحمات الفرامل الأمامية والخلفية بقطع عالية الجودة',
          'فحص وخرط أو استبدال هوبات (ديسكات) الفرامل',
          'صيانة الكاليبر وتشحيم البنوز ومعالجة التسريبات',
          'فحص لمبة ABS واستبدال حساسات سرعة العجلات',
          'تبديل زيت الفرامل وتفريغ الهواء وتجربة الأداء على الطريق',
        ],
        faqs: [
          {
            question: 'ما العلامات التي تستدعي فحص الفرامل فوراً؟',
            answer:
              'سماع صوت صفير أو احتكاك، أو وجود رجة في المقود عند الفرملة، أو ليونة الدواسة، أو إضاءة لمبة الفرامل أو ABS في الطبلون.',
          },
          {
            question: 'هل يتم تغيير الفحمات والهوبات في نفس اليوم؟',
            answer:
              'نعم، يتم إنجاز معظم خدمات الفحمات والهوبات وزيت الفرامل في نفس اليوم في ورشتنا بالمنطقة الصناعية 11 بالشارقة.',
          },
        ],
        whatsappPrefill:
          'مرحباً سيامز مرآب، أرغب بحجز خدمة صيانة وإصلاح الفرامل في الشارقة.',
      },
    },
  },
];

/* Temporarily disabled — coming soon:
  {
    slug: 'tyre-services-3d-wheel-alignment-sharjah',
    path: '/services/tyre-services-3d-wheel-alignment-sharjah',
    serviceId: 'tyres',
    image: '/images/showroom/story-maintenance.webp',
    ...
  }
*/

export const PRIVACY_POLICY_PATH = '/privacy-policy';
export const ARABIC_PREFIX = '/ar';

export function isArabicPath(pathname: string): boolean {
  return pathname === ARABIC_PREFIX || pathname.startsWith(`${ARABIC_PREFIX}/`);
}

export function stripLocalePrefix(pathname: string): string {
  if (!pathname || pathname === '/' || pathname === ARABIC_PREFIX || pathname === `${ARABIC_PREFIX}/`) {
    return '/';
  }
  const stripped = pathname.startsWith(`${ARABIC_PREFIX}/`)
    ? pathname.slice(ARABIC_PREFIX.length)
    : pathname;
  return stripped.length > 1 && stripped.endsWith('/')
    ? stripped.slice(0, -1)
    : stripped;
}

export function localizePath(rawPath: string, language: Language): string {
  const hashIndex = rawPath.indexOf('#');
  const pathPart = hashIndex >= 0 ? rawPath.slice(0, hashIndex) : rawPath;
  const hashPart = hashIndex >= 0 ? rawPath.slice(hashIndex) : '';
  const basePath = stripLocalePrefix(pathPart || '/');

  if (language === 'ar') {
    const arPath = basePath === '/' ? ARABIC_PREFIX : `${ARABIC_PREFIX}${basePath}`;
    return `${arPath}${hashPart}`;
  }
  return `${basePath}${hashPart}`;
}

export const ENGLISH_INDEXABLE_PATHS: string[] = [
  '/',
  ...SERVICE_PAGE_ROUTES.map((route) => route.path),
  PRIVACY_POLICY_PATH,
];

export const ARABIC_INDEXABLE_PATHS: string[] = ENGLISH_INDEXABLE_PATHS.map((p) =>
  localizePath(p, 'ar'),
);

export const ALL_INDEXABLE_PATHS: string[] = [
  ...ENGLISH_INDEXABLE_PATHS,
  ...ARABIC_INDEXABLE_PATHS,
];

export function getServiceRouteBySlug(
  slug: string | undefined,
): ServicePageRouteConfig | undefined {
  if (!slug) return undefined;
  return SERVICE_PAGE_ROUTES.find((route) => route.slug === slug);
}

const SERVICE_ID_TO_ROUTE_MAP: Partial<
  Record<SelectableServiceId, ServicePageRouteConfig>
> = {
  mechanical: SERVICE_PAGE_ROUTES[0],
  'car-wash': SERVICE_PAGE_ROUTES[1],
  'steam-wash': SERVICE_PAGE_ROUTES[1],
  'auto-painting': SERVICE_PAGE_ROUTES[2],
  denting: SERVICE_PAGE_ROUTES[2],
  detailing: SERVICE_PAGE_ROUTES[3],
  maintenance: SERVICE_PAGE_ROUTES[4],
  'oil-change': SERVICE_PAGE_ROUTES[4],
  'ac-service': SERVICE_PAGE_ROUTES[5],
  electrical: SERVICE_PAGE_ROUTES[6],
  diagnostics: SERVICE_PAGE_ROUTES[6],
  brakes: SERVICE_PAGE_ROUTES[7],
};

export function getServiceRouteByServiceId(
  id: SelectableServiceId,
): ServicePageRouteConfig | undefined {
  return SERVICE_ID_TO_ROUTE_MAP[id];
}
