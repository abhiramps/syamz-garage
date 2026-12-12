import { AnimatePresence, motion } from 'framer-motion';
import { useRef, useState, type FormEvent } from 'react';
import {
  CONTACT_CONSTANTS,
  PRIMARY_SERVICES,
  SECONDARY_CAPABILITIES,
} from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';
import type {
  BookingValidationErrors,
  PrimaryServiceId,
  SecondaryCapabilityId,
  SelectableServiceId,
  TimeSlotId,
} from '../i18n/types';
import {
  ArrowIcon,
  CheckIcon,
  MailIcon,
  PhoneIcon,
  ShieldCheckIcon,
  WhatsAppIcon,
} from './ServiceIcons';
import { useSmoothScroll } from './SmoothScrollProvider';
import { trackEvent } from '../utils/analytics';

interface GlassBookingSectionProps {
  selectedServices: SelectableServiceId[];
  onToggleService: (id: SelectableServiceId) => void;
  onSetServices: (ids: SelectableServiceId[]) => void;
}

interface SubmittedSnapshot {
  referenceCode: string;
  vehicleMake: string;
  vehicleModel: string;
  vehicleYear: string;
  selectedServices: SelectableServiceId[];
  preferredDate: string;
  preferredTime: TimeSlotId;
  customerName: string;
  phone: string;
  notes: string;
}

function getTodayIsoDate(): string {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Dubai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const y = parts.find((p) => p.type === 'year')?.value ?? '2026';
  const m = parts.find((p) => p.type === 'month')?.value ?? '01';
  const d = parts.find((p) => p.type === 'day')?.value ?? '01';
  return `${y}-${m}-${d}`;
}

function formatDisplayDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return isoDate;
  return `${match[3]}/${match[2]}/${match[1]}`;
}

function isPrimaryId(id: SelectableServiceId): id is PrimaryServiceId {
  return PRIMARY_SERVICES.some((s) => s.id === id);
}

export function GlassBookingSection({
  selectedServices,
  onToggleService,
  onSetServices,
}: GlassBookingSectionProps) {
  const { t, language, isRTL } = useLanguage();
  const { scrollToTarget } = useSmoothScroll();
  const cardRef = useRef<HTMLDivElement>(null);
  const [minDate] = useState(getTodayIsoDate);
  const [step, setStep] = useState<1 | 2>(1);

  const [vehicleMake, setVehicleMake] = useState('');
  const [vehicleModel, setVehicleModel] = useState('');
  const [vehicleYear, setVehicleYear] = useState('');
  const [preferredDate, setPreferredDate] = useState(getTodayIsoDate);
  const [preferredTime, setPreferredTime] = useState<TimeSlotId>('morning');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('+971 ');
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedSnapshot | null>(null);

  const getServiceLabel = (id: SelectableServiceId): string => {
    if (isPrimaryId(id)) {
      return t.services.primaryItems[id].title;
    }
    return t.services.secondaryItems[id as SecondaryCapabilityId].title;
  };

  const validateStep1 = (): BookingValidationErrors => {
    const next: BookingValidationErrors = {};
    if (!vehicleMake.trim()) next.vehicleMake = t.booking.errors.requiredMake;
    if (!vehicleModel.trim()) next.vehicleModel = t.booking.errors.requiredModel;
    const yr = Number(vehicleYear.trim());
    if (!vehicleYear.trim() || Number.isNaN(yr) || yr < 1980 || yr > 2028) {
      next.vehicleYear = t.booking.errors.invalidYear;
    }
    if (selectedServices.length === 0) {
      next.selectedServices = t.booking.errors.requiredServices;
    }
    return next;
  };

  const validateStep2 = (): BookingValidationErrors => {
    const next: BookingValidationErrors = {};
    if (!preferredDate) next.preferredDate = t.booking.errors.requiredDate;
    if (!customerName.trim()) next.customerName = t.booking.errors.requiredName;
    const digits = phone.replace(/\D/g, '');
    const localDigits = digits.startsWith('971') ? digits.slice(3) : digits;
    if (localDigits.length < 7) next.phone = t.booking.errors.invalidPhone;
    return next;
  };

  const handleNextStep = () => {
    const step1Errors = validateStep1();
    if (Object.keys(step1Errors).length > 0) {
      setErrors(step1Errors);
      return;
    }
    setErrors({});
    setStep(2);
    if (cardRef.current && window.innerWidth < 1024) {
      scrollToTarget(cardRef.current);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (step === 1) {
      handleNextStep();
      return;
    }
    const step1Errors = validateStep1();
    const step2Errors = validateStep2();
    if (Object.keys(step1Errors).length > 0) {
      setErrors({ ...step1Errors, ...step2Errors });
      setStep(1);
      return;
    }
    if (Object.keys(step2Errors).length > 0) {
      setErrors(step2Errors);
      return;
    }
    setErrors({});
    trackEvent('booking_request_submit', {
      location: 'booking_form',
      language,
      service_count: selectedServices.length,
    });
    const stamp = String(Date.now()).slice(-4);
    setSubmitted({
      referenceCode: `SYZ-${stamp}`,
      vehicleMake: vehicleMake.trim(),
      vehicleModel: vehicleModel.trim(),
      vehicleYear: vehicleYear.trim(),
      selectedServices: [...selectedServices],
      preferredDate,
      preferredTime,
      customerName: customerName.trim(),
      phone: phone.trim(),
      notes: notes.trim(),
    });
    if (cardRef.current && window.innerWidth < 1024) {
      scrollToTarget(cardRef.current);
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setStep(1);
    setVehicleMake('');
    setVehicleModel('');
    setVehicleYear('');
    onSetServices(['mechanical']);
    setNotes('');
    setErrors({});
  };

  const buildDispatchSummary = (snap: SubmittedSnapshot): string => {
    const serviceNames = snap.selectedServices.map(getServiceLabel).join(', ');
    const timeLabel = t.booking.fields.timeSlots[snap.preferredTime];
    const formattedDate = formatDisplayDate(snap.preferredDate);

    if (language === 'ar') {
      return [
        `*طلب موعد صيانة / تسعيرة (بانتظار التأكيد) — سيامز مرآب (SyamZ Garage®)*`,
        `رقم المرجع: ${snap.referenceCode}`,
        `المركبة: ${snap.vehicleMake} ${snap.vehicleModel} (${snap.vehicleYear})`,
        `الخدمات المطلوبة: ${serviceNames}`,
        `التاريخ المفضل: ${formattedDate} | ${timeLabel}`,
        `الاسم: ${snap.customerName}`,
        `الهاتف: ${snap.phone}`,
        snap.notes ? `ملاحظات: ${snap.notes}` : '',
      ]
        .filter(Boolean)
        .join('\n');
    }

    return [
      `*Appointment Request (Pending Confirmation) — SyamZ Garage®*`,
      `Ref: ${snap.referenceCode}`,
      `Vehicle: ${snap.vehicleYear} ${snap.vehicleMake} ${snap.vehicleModel}`,
      `Services: ${serviceNames}`,
      `Preferred Slot: ${formattedDate} • ${timeLabel}`,
      `Customer: ${snap.customerName}`,
      `Phone: ${snap.phone}`,
      snap.notes ? `Notes: ${snap.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const timeSlotIds: TimeSlotId[] = ['morning', 'midday', 'afternoon'];
  const slideOffset = isRTL ? -24 : 24;

  return (
    <section
      id="booking"
      className="relative overflow-hidden bg-white text-[#0B0C0E] dark:bg-[#0B0D12] dark:text-white py-12 sm:py-24 border-t border-slate-200 dark:border-white/10 transition-colors duration-300"
    >
      <div className="pointer-events-none absolute inset-0 bg-motorsport-grid opacity-45 dark:opacity-35" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 end-0 h-[420px] w-[560px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(225,29,42,0.08)_0%,transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(225,29,42,0.12)_0%,transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-8 items-start">
          {/* Start Column Top: Heading & Highlights */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1 text-start">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#E11D2A]">
              <span className="h-[2px] w-6 bg-[#E11D2A]" />
              <span>{t.booking.eyebrow}</span>
            </div>
            <h2 className="mt-2.5 sm:mt-3 text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0B0C0E] dark:text-white">
              {t.booking.heading}
            </h2>
            <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {t.booking.subheading}
            </p>

            <ul className="mt-4 sm:mt-6 space-y-2.5 sm:space-y-3.5">
              {t.booking.sideHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E11D2A]/12 dark:bg-[#E11D2A]/20 text-[#E11D2A]">
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* End Column: Glassmorphic Animated Multi-Step Booking Card (Appears immediately after heading on mobile) */}
          <div ref={cardRef} className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2">
            <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200 bg-[#F8F9FA] shadow-[0_20px_50px_rgba(15,23,42,0.08)] dark:border-white/15 dark:bg-[#12161F]/95 dark:shadow-[0_28px_80px_rgba(0,0,0,0.65)] p-4 sm:p-8 text-start">
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#E11D2A] via-[#FF5B66] to-transparent rtl:bg-gradient-to-l" />

              {submitted ? (
                <motion.div
                  key="booking-confirmed"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-600/30 bg-emerald-500/12 text-emerald-800 dark:border-emerald-500/35 dark:bg-emerald-500/15 dark:text-emerald-300 px-3.5 py-1 text-xs font-extrabold">
                    <CheckIcon className="h-3.5 w-3.5" />
                    <span>{t.booking.confirmation.badge}</span>
                  </div>

                  <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold text-[#0B0C0E] dark:text-white">
                    {t.booking.confirmation.heading}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {t.booking.confirmation.message}
                  </p>

                  <dl className="mt-6 divide-y divide-slate-200 dark:divide-white/10 rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-black/45 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
                      <dt className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {t.booking.confirmation.referenceLabel}
                      </dt>
                      <dd
                        dir="ltr"
                        className="rounded-md bg-[#E11D2A] px-3 py-1 text-xs font-extrabold tracking-wider text-white tabular-nums"
                      >
                        {submitted.referenceCode}
                      </dd>
                    </div>

                    <div className="py-3">
                      <dt className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {t.booking.confirmation.vehicleLabel}
                      </dt>
                      <dd className="mt-1 text-sm sm:text-base font-bold text-[#0B0C0E] dark:text-white">
                        {submitted.vehicleMake} {submitted.vehicleModel} (
                        <span dir="ltr" className="tabular-nums">
                          {submitted.vehicleYear}
                        </span>
                        )
                      </dd>
                    </div>

                    <div className="py-3">
                      <dt className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {t.booking.confirmation.servicesLabel}
                      </dt>
                      <dd className="mt-2 flex flex-wrap gap-1.5">
                        {submitted.selectedServices.map((id) => (
                          <span
                            key={id}
                            className="inline-flex items-center rounded-full border border-[#E11D2A]/30 bg-[#E11D2A]/10 text-[#B91C1C] dark:border-[#E11D2A]/40 dark:bg-[#E11D2A]/15 dark:text-white px-3 py-1 text-xs font-bold"
                          >
                            {getServiceLabel(id)}
                          </span>
                        ))}
                      </dd>
                    </div>

                    <div className="py-3">
                      <dt className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {t.booking.confirmation.slotLabel}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
                        <span dir="ltr" className="tabular-nums">
                          {formatDisplayDate(submitted.preferredDate)}
                        </span>{' '}
                        • {t.booking.fields.timeSlots[submitted.preferredTime]}
                      </dd>
                    </div>

                    <div className="pt-3">
                      <dt className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {t.booking.confirmation.customerLabel}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
                        {submitted.customerName} •{' '}
                        <span dir="ltr" className="tabular-nums">
                          {submitted.phone}
                        </span>
                      </dd>
                      {submitted.notes && (
                        <dd className="mt-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 p-3 text-xs">
                          {submitted.notes}
                        </dd>
                      )}
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <a
                      href={`${CONTACT_CONSTANTS.whatsappBaseUrl}?text=${encodeURIComponent(
                        buildDispatchSummary(submitted),
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() =>
                        trackEvent('booking_dispatch_whatsapp', {
                          location: 'booking_confirmation',
                          language,
                          service_count: submitted.selectedServices.length,
                        })
                      }
                      className="inline-flex flex-1 min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#E11D2A] px-6 text-sm font-extrabold text-white crimson-glow transition-colors hover:bg-[#DC2626]"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>{t.booking.confirmation.whatsappSendCta}</span>
                    </a>
                    <a
                      href={`${CONTACT_CONSTANTS.emailHref}?subject=${encodeURIComponent(
                        `SyamZ Garage Booking ${submitted.referenceCode} - ${submitted.vehicleMake} ${submitted.vehicleModel}`,
                      )}&body=${encodeURIComponent(buildDispatchSummary(submitted))}`}
                      onClick={() =>
                        trackEvent('booking_dispatch_email', {
                          location: 'booking_confirmation',
                          language,
                          service_count: submitted.selectedServices.length,
                        })
                      }
                      className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-slate-300 bg-white text-[#0B0C0E] dark:border-white/15 dark:bg-white/[0.06] dark:text-white px-5 text-sm font-bold transition-colors hover:bg-slate-100 dark:hover:bg-white/12"
                    >
                      <MailIcon className="h-4 w-4 text-[#E11D2A]" />
                      <span>{t.booking.confirmation.emailSendCta}</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-4 w-full min-h-[44px] text-xs sm:text-sm font-semibold text-slate-500 hover:text-[#0B0C0E] dark:text-slate-400 dark:hover:text-white transition-colors cursor-pointer"
                  >
                    {t.booking.confirmation.resetCta}
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  {/* Animated 2-Step Indicator Header */}
                  <div className="mb-6 sm:mb-7 grid grid-cols-2 gap-2 sm:gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className={`flex min-h-[48px] items-center gap-2 sm:gap-3 rounded-xl sm:rounded-2xl border p-2.5 sm:p-3 text-start transition-all cursor-pointer ${
                        step === 1
                          ? 'border-[#E11D2A] bg-[#E11D2A]/[0.08] dark:bg-[#E11D2A]/12 text-[#0B0C0E] dark:text-white'
                          : 'border-slate-200 bg-white text-slate-600 hover:text-[#0B0C0E] dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-400 dark:hover:text-white'
                      }`}
                    >
                      <span
                        dir="ltr"
                        className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold tabular-nums ${
                          step === 1
                            ? 'bg-[#E11D2A] text-white'
                            : 'bg-emerald-500/15 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                        }`}
                      >
                        {step === 2 ? '✓' : '01'}
                      </span>
                      <span className="text-xs sm:text-sm font-bold truncate">
                        {t.booking.steps.step1}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={handleNextStep}
                      className={`flex min-h-[48px] items-center gap-2 sm:gap-3 rounded-xl sm:rounded-2xl border p-2.5 sm:p-3 text-start transition-all cursor-pointer ${
                        step === 2
                          ? 'border-[#E11D2A] bg-[#E11D2A]/[0.08] dark:bg-[#E11D2A]/12 text-[#0B0C0E] dark:text-white'
                          : 'border-slate-200 bg-white text-slate-600 hover:text-[#0B0C0E] dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-400 dark:hover:text-white'
                      }`}
                    >
                      <span
                        dir="ltr"
                        className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold tabular-nums ${
                          step === 2
                            ? 'bg-[#E11D2A] text-white'
                            : 'bg-slate-200 text-slate-700 dark:bg-white/10 dark:text-slate-300'
                        }`}
                      >
                        02
                      </span>
                      <span className="text-xs sm:text-sm font-bold truncate">
                        {t.booking.steps.step2}
                      </span>
                    </button>
                  </div>

                  <AnimatePresence mode="wait">
                    {step === 1 ? (
                      <motion.div
                        key="step-1"
                        initial={{ opacity: 0, x: -slideOffset }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -slideOffset }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="space-y-6"
                      >
                        {/* Vehicle Details */}
                        <div>
                          <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-700 dark:text-slate-300">
                            {t.booking.fields.vehicleSection}
                          </h3>
                          <div className="mt-3.5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                            <div>
                              <label
                                htmlFor="vehicle-make"
                                className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5"
                              >
                                {t.booking.fields.vehicleMake} *
                              </label>
                              <input
                                id="vehicle-make"
                                type="text"
                                autoCapitalize="words"
                                enterKeyHint="next"
                                value={vehicleMake}
                                onChange={(e) => {
                                  setVehicleMake(e.target.value);
                                  if (errors.vehicleMake)
                                    setErrors((prev) => ({ ...prev, vehicleMake: undefined }));
                                }}
                                placeholder={t.booking.fields.vehicleMakePlaceholder}
                                className={`w-full min-h-[48px] rounded-xl border bg-white text-[#0B0C0E] placeholder:text-slate-400 dark:bg-black/50 dark:text-white dark:placeholder:text-slate-500 px-3.5 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#E11D2A] ${
                                  errors.vehicleMake
                                    ? 'border-[#E11D2A]'
                                    : 'border-slate-300 dark:border-white/15'
                                }`}
                              />
                              {errors.vehicleMake && (
                                <p className="mt-1 text-xs font-semibold text-[#E11D2A] dark:text-[#FF4A56]">
                                  {errors.vehicleMake}
                                </p>
                              )}
                            </div>

                            <div>
                              <label
                                htmlFor="vehicle-model"
                                className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5"
                              >
                                {t.booking.fields.vehicleModel} *
                              </label>
                              <input
                                id="vehicle-model"
                                type="text"
                                autoCapitalize="words"
                                enterKeyHint="next"
                                value={vehicleModel}
                                onChange={(e) => {
                                  setVehicleModel(e.target.value);
                                  if (errors.vehicleModel)
                                    setErrors((prev) => ({ ...prev, vehicleModel: undefined }));
                                }}
                                placeholder={t.booking.fields.vehicleModelPlaceholder}
                                className={`w-full min-h-[48px] rounded-xl border bg-white text-[#0B0C0E] placeholder:text-slate-400 dark:bg-black/50 dark:text-white dark:placeholder:text-slate-500 px-3.5 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#E11D2A] ${
                                  errors.vehicleModel
                                    ? 'border-[#E11D2A]'
                                    : 'border-slate-300 dark:border-white/15'
                                }`}
                              />
                              {errors.vehicleModel && (
                                <p className="mt-1 text-xs font-semibold text-[#E11D2A] dark:text-[#FF4A56]">
                                  {errors.vehicleModel}
                                </p>
                              )}
                            </div>

                            <div>
                              <label
                                htmlFor="vehicle-year"
                                className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5"
                              >
                                {t.booking.fields.vehicleYear} *
                              </label>
                              <input
                                id="vehicle-year"
                                type="text"
                                inputMode="numeric"
                                enterKeyHint="next"
                                maxLength={4}
                                dir="ltr"
                                value={vehicleYear}
                                onChange={(e) => {
                                  setVehicleYear(e.target.value.replace(/[^\d]/g, ''));
                                  if (errors.vehicleYear)
                                    setErrors((prev) => ({ ...prev, vehicleYear: undefined }));
                                }}
                                placeholder={t.booking.fields.vehicleYearPlaceholder}
                                className={`w-full min-h-[48px] rounded-xl border bg-white text-[#0B0C0E] placeholder:text-slate-400 dark:bg-black/50 dark:text-white dark:placeholder:text-slate-500 px-3.5 text-base sm:text-sm text-start tabular-nums focus:outline-none focus:ring-2 focus:ring-[#E11D2A] ${
                                  errors.vehicleYear
                                    ? 'border-[#E11D2A]'
                                    : 'border-slate-300 dark:border-white/15'
                                }`}
                              />
                              {errors.vehicleYear && (
                                <p className="mt-1 text-xs font-semibold text-[#E11D2A] dark:text-[#FF4A56]">
                                  {errors.vehicleYear}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Service Multi-Select Chips */}
                        <div className="border-t border-slate-200 dark:border-white/10 pt-5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-700 dark:text-slate-300">
                              {t.booking.fields.servicesSection} *
                            </h3>
                            <span className="rounded-full bg-[#E11D2A] px-2.5 py-0.5 text-xs font-bold text-white">
                              {selectedServices.length} {t.booking.selectedCountLabel}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            {t.booking.fields.servicesHint}
                          </p>

                          <p className="mt-3.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            {t.booking.fields.primaryGroupLabel}
                          </p>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {PRIMARY_SERVICES.map((svc) => {
                              const active = selectedServices.includes(svc.id);
                              return (
                                <button
                                  key={svc.id}
                                  type="button"
                                  aria-pressed={active}
                                  onClick={() => {
                                    onToggleService(svc.id);
                                    if (errors.selectedServices)
                                      setErrors((prev) => ({
                                        ...prev,
                                        selectedServices: undefined,
                                      }));
                                  }}
                                  className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                                    active
                                      ? 'border-[#E11D2A] bg-[#E11D2A] text-white shadow-[0_0_14px_rgba(225,29,42,0.4)]'
                                      : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-white/30'
                                  }`}
                                >
                                  {active && <CheckIcon className="h-3.5 w-3.5 shrink-0" />}
                                  <span>{t.services.primaryItems[svc.id].title}</span>
                                </button>
                              );
                            })}
                          </div>

                          <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            {t.booking.fields.specializedGroupLabel}
                          </p>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {SECONDARY_CAPABILITIES.map((cap) => {
                              const active = selectedServices.includes(cap.id);
                              return (
                                <button
                                  key={cap.id}
                                  type="button"
                                  aria-pressed={active}
                                  onClick={() => {
                                    onToggleService(cap.id);
                                    if (errors.selectedServices)
                                      setErrors((prev) => ({
                                        ...prev,
                                        selectedServices: undefined,
                                      }));
                                  }}
                                  className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-all cursor-pointer ${
                                    active
                                      ? 'border-[#0B0C0E] bg-[#0B0C0E] text-white dark:border-white dark:bg-white dark:text-[#07080A]'
                                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#0B0C0E] dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-white/25 dark:hover:text-white'
                                  }`}
                                >
                                  {active && <CheckIcon className="h-3 w-3 shrink-0 text-[#E11D2A]" />}
                                  <span>{t.services.secondaryItems[cap.id].title}</span>
                                </button>
                              );
                            })}
                          </div>

                          {errors.selectedServices && (
                            <p className="mt-2 text-xs font-semibold text-[#E11D2A] dark:text-[#FF4A56]">
                              {errors.selectedServices}
                            </p>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={handleNextStep}
                          className="flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-[#E11D2A] px-6 text-sm sm:text-base font-extrabold text-white crimson-glow transition-all hover:bg-[#DC2626] cursor-pointer"
                        >
                          <span>{t.booking.steps.nextCta}</span>
                          <ArrowIcon className="h-4 w-4" />
                        </button>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="step-2"
                        initial={{ opacity: 0, x: slideOffset }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: slideOffset }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="space-y-6"
                      >
                        {/* Date & Time Window */}
                        <div>
                          <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-700 dark:text-slate-300">
                            {t.booking.fields.scheduleSection}
                          </h3>
                          <div className="mt-3.5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                              <label
                                htmlFor="preferred-date"
                                className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5"
                              >
                                {t.booking.fields.preferredDate} *
                              </label>
                              <input
                                id="preferred-date"
                                type="date"
                                min={minDate}
                                dir="ltr"
                                value={preferredDate}
                                onChange={(e) => {
                                  setPreferredDate(e.target.value);
                                  if (errors.preferredDate)
                                    setErrors((prev) => ({
                                      ...prev,
                                      preferredDate: undefined,
                                    }));
                                }}
                                className={`w-full min-w-0 max-w-full appearance-none min-h-[48px] rounded-xl border bg-white text-[#0B0C0E] dark:bg-black/50 dark:text-white dark:[color-scheme:dark] px-3.5 text-base sm:text-sm text-start focus:outline-none focus:ring-2 focus:ring-[#E11D2A] ${
                                  errors.preferredDate
                                    ? 'border-[#E11D2A]'
                                    : 'border-slate-300 dark:border-white/15'
                                }`}
                              />
                              {errors.preferredDate ? (
                                <p className="mt-1 text-xs font-semibold text-[#E11D2A] dark:text-[#FF4A56]">
                                  {errors.preferredDate}
                                </p>
                              ) : (
                                <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                                  <span dir="ltr" className="font-semibold tabular-nums">
                                    {formatDisplayDate(preferredDate)}
                                  </span>{' '}
                                  · {t.booking.dateFormatHint}
                                </p>
                              )}
                            </div>

                            <div>
                              <label
                                htmlFor="preferred-time"
                                className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5"
                              >
                                {t.booking.fields.preferredTime}
                              </label>
                              <select
                                id="preferred-time"
                                value={preferredTime}
                                onChange={(e) =>
                                  setPreferredTime(e.target.value as TimeSlotId)
                                }
                                className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-white text-[#0B0C0E] dark:border-white/15 dark:bg-[#0A0C11] dark:text-white px-3.5 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#E11D2A]"
                              >
                                {timeSlotIds.map((slot) => (
                                  <option key={slot} value={slot}>
                                    {t.booking.fields.timeSlots[slot]}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>
                        </div>

                        {/* Contact Details */}
                        <div className="border-t border-slate-200 dark:border-white/10 pt-5">
                          <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-700 dark:text-slate-300">
                            {t.booking.fields.contactSection}
                          </h3>
                          <div className="mt-3.5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                              <label
                                htmlFor="customer-name"
                                className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5"
                              >
                                {t.booking.fields.customerName} *
                              </label>
                              <input
                                id="customer-name"
                                type="text"
                                autoComplete="name"
                                autoCapitalize="words"
                                enterKeyHint="next"
                                value={customerName}
                                onChange={(e) => {
                                  setCustomerName(e.target.value);
                                  if (errors.customerName)
                                    setErrors((prev) => ({
                                      ...prev,
                                      customerName: undefined,
                                    }));
                                }}
                                placeholder={t.booking.fields.customerNamePlaceholder}
                                className={`w-full min-h-[48px] rounded-xl border bg-white text-[#0B0C0E] placeholder:text-slate-400 dark:bg-black/50 dark:text-white dark:placeholder:text-slate-500 px-3.5 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#E11D2A] ${
                                  errors.customerName
                                    ? 'border-[#E11D2A]'
                                    : 'border-slate-300 dark:border-white/15'
                                }`}
                              />
                              {errors.customerName && (
                                <p className="mt-1 text-xs font-semibold text-[#E11D2A] dark:text-[#FF4A56]">
                                  {errors.customerName}
                                </p>
                              )}
                            </div>

                            <div>
                              <label
                                htmlFor="customer-phone"
                                className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5"
                              >
                                {t.booking.fields.phone} *
                              </label>
                              <input
                                id="customer-phone"
                                type="tel"
                                autoComplete="tel"
                                enterKeyHint="done"
                                dir="ltr"
                                value={phone}
                                onChange={(e) => {
                                  setPhone(e.target.value);
                                  if (errors.phone)
                                    setErrors((prev) => ({ ...prev, phone: undefined }));
                                }}
                                placeholder={t.booking.fields.phonePlaceholder}
                                className={`w-full min-h-[48px] rounded-xl border bg-white text-[#0B0C0E] placeholder:text-slate-400 dark:bg-black/50 dark:text-white dark:placeholder:text-slate-500 px-3.5 text-base sm:text-sm text-start tabular-nums focus:outline-none focus:ring-2 focus:ring-[#E11D2A] ${
                                  errors.phone
                                    ? 'border-[#E11D2A]'
                                    : 'border-slate-300 dark:border-white/15'
                                }`}
                              />
                              {errors.phone && (
                                <p className="mt-1 text-xs font-semibold text-[#E11D2A] dark:text-[#FF4A56]">
                                  {errors.phone}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="mt-4">
                            <label
                              htmlFor="booking-notes"
                              className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5"
                            >
                              {t.booking.fields.notes}
                            </label>
                            <textarea
                              id="booking-notes"
                              rows={3}
                              value={notes}
                              onChange={(e) => setNotes(e.target.value)}
                              placeholder={t.booking.fields.notesPlaceholder}
                              className="w-full rounded-xl border border-slate-300 bg-white text-[#0B0C0E] placeholder:text-slate-400 dark:border-white/15 dark:bg-black/50 dark:text-white dark:placeholder:text-slate-500 p-3.5 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#E11D2A]"
                            />
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex flex-col sm:flex-row gap-3">
                            <button
                              type="button"
                              onClick={() => setStep(1)}
                              className="inline-flex min-h-[50px] items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-200 dark:hover:bg-white/12 px-5 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                            >
                              {t.booking.steps.backCta}
                            </button>

                            <button
                              type="submit"
                              className="inline-flex flex-1 min-h-[50px] items-center justify-center rounded-full bg-[#E11D2A] px-6 text-sm sm:text-base font-extrabold text-white crimson-glow transition-all hover:bg-[#DC2626] cursor-pointer"
                            >
                              {t.booking.submitButton}
                            </button>
                          </div>
                          <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400 text-center sm:text-start">
                            {t.booking.requestNotice}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              )}
            </div>
          </div>

          {/* Start Column Bottom: Direct Reception Assistance Card (Below form on mobile, left rail on desktop) */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2 text-start">
            <div className="rounded-2xl border border-slate-200 bg-[#F8F9FA] dark:border-white/12 dark:bg-[#12161F]/90 p-5 sm:p-6 shadow-xs dark:shadow-none">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E11D2A] dark:text-[#FF4A56]">
                <ShieldCheckIcon className="h-4 w-4" />
                <span>{t.brand.name}</span>
              </div>
              <h3 className="mt-2 text-base sm:text-lg font-bold text-[#0B0C0E] dark:text-white">
                {t.booking.directAssistanceTitle}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {t.booking.directAssistanceText}
              </p>

              <div className="mt-4 sm:mt-5 grid grid-cols-1 min-[360px]:grid-cols-2 gap-2.5">
                <a
                  href={CONTACT_CONSTANTS.whatsappBaseUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent('click_whatsapp', { location: 'booking_sidebar' })}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 text-xs sm:text-sm font-extrabold text-[#07140B] transition-opacity hover:opacity-95"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{t.nav.whatsappUs}</span>
                </a>
                <a
                  href={CONTACT_CONSTANTS.phoneHref}
                  onClick={() => trackEvent('click_call', { location: 'booking_sidebar' })}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-slate-300 bg-white text-[#0B0C0E] dark:border-white/15 dark:bg-white/[0.05] dark:text-white px-4 text-xs sm:text-sm font-bold transition-colors hover:bg-slate-100 dark:hover:bg-white/12"
                >
                  <PhoneIcon className="h-4 w-4 text-[#E11D2A] shrink-0" />
                  <span dir="ltr" className="tabular-nums truncate">
                    {t.brand.phoneDisplayLocal}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
