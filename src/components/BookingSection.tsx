import { useState, type FormEvent } from 'react';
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
  CheckIcon,
  MailIcon,
  PhoneIcon,
  ShieldCheckIcon,
  WhatsAppIcon,
} from './ServiceIcons';

interface BookingSectionProps {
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
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function isPrimaryId(id: SelectableServiceId): id is PrimaryServiceId {
  return PRIMARY_SERVICES.some((s) => s.id === id);
}

export function BookingSection({
  selectedServices,
  onToggleService,
  onSetServices,
}: BookingSectionProps) {
  const { t, language } = useLanguage();
  const [minDate] = useState(getTodayIsoDate);

  const [vehicleMake, setVehicleMake] = useState('');
  const [vehicleModel, setVehicleModel] = useState('');
  const [vehicleYear, setVehicleYear] = useState('');
  const [preferredDate, setPreferredDate] = useState(getTodayIsoDate);
  const [preferredTime, setPreferredTime] = useState<TimeSlotId>('morning');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedSnapshot | null>(null);

  const getServiceLabel = (id: SelectableServiceId): string => {
    if (isPrimaryId(id)) {
      return t.services.primaryItems[id].title;
    }
    return t.services.secondaryItems[id as SecondaryCapabilityId].title;
  };

  const validate = (): BookingValidationErrors => {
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

    if (!preferredDate) {
      next.preferredDate = t.booking.errors.requiredDate;
    }

    if (!customerName.trim()) {
      next.customerName = t.booking.errors.requiredName;
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7) {
      next.phone = t.booking.errors.invalidPhone;
    }

    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setErrors({});

    // Deterministic clean booking reference code from timestamp digits
    const stamp = String(Date.now()).slice(-4);
    const ref = `SYZ-${stamp}`;

    setSubmitted({
      referenceCode: ref,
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
  };

  const handleReset = () => {
    setSubmitted(null);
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

    if (language === 'ar') {
      return [
        `*طلب حجز صيانة / تسعيرة — سيامز مرآب (SyamZ Garage®)*`,
        `رقم المرجع: ${snap.referenceCode}`,
        `المركبة: ${snap.vehicleMake} ${snap.vehicleModel} (${snap.vehicleYear})`,
        `الخدمات المطلوبة: ${serviceNames}`,
        `التاريخ المفضل: ${snap.preferredDate} | ${timeLabel}`,
        `الاسم: ${snap.customerName}`,
        `الهاتف: ${snap.phone}`,
        snap.notes ? `ملاحظات: ${snap.notes}` : '',
      ]
        .filter(Boolean)
        .join('\n');
    }

    return [
      `*Service Booking / Estimate Request — SyamZ Garage®*`,
      `Ref: ${snap.referenceCode}`,
      `Vehicle: ${snap.vehicleYear} ${snap.vehicleMake} ${snap.vehicleModel}`,
      `Services: ${serviceNames}`,
      `Preferred Slot: ${snap.preferredDate} • ${timeLabel}`,
      `Customer: ${snap.customerName}`,
      `Phone: ${snap.phone}`,
      snap.notes ? `Notes: ${snap.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const timeSlotIds: TimeSlotId[] = ['morning', 'midday', 'afternoon'];

  return (
    <section
      id="booking"
      className="relative bg-white py-16 sm:py-22 lg:py-26 text-[#0B0C0E]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Start Column: Guidance & Direct Reception Contact */}
          <div className="lg:col-span-5 text-start lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#E11D2A]">
              <span className="h-[2px] w-6 bg-[#E11D2A]" />
              <span>{t.booking.eyebrow}</span>
            </div>
            <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0B0C0E]">
              {t.booking.heading}
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {t.booking.subheading}
            </p>

            {/* Highlights */}
            <ul className="mt-6 space-y-3.5">
              {t.booking.sideHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-slate-700"
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E11D2A]/10 text-[#E11D2A]">
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Direct Reception Card */}
            <div className="mt-8 rounded-2xl border border-slate-200 bg-[#0B0C0E] p-6 text-white shadow-lg">
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#E11D2A]">
                <ShieldCheckIcon className="h-4 w-4" />
                <span>{t.brand.name}</span>
              </div>
              <h3 className="mt-2 text-lg font-bold text-white">
                {t.booking.directAssistanceTitle}
              </h3>
              <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                {t.booking.directAssistanceText}
              </p>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={CONTACT_CONSTANTS.whatsappBaseUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#08130B] transition-opacity hover:opacity-95"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>{t.nav.whatsappUs}</span>
                </a>
                <a
                  href={CONTACT_CONSTANTS.phoneHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs sm:text-sm font-bold text-white transition-colors hover:bg-white/12"
                >
                  <PhoneIcon className="h-4 w-4 text-[#E11D2A]" />
                  <span dir="ltr" className="tabular-nums">
                    {t.brand.phoneDisplayLocal}
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* End Column: Interactive Booking Form OR Instant Confirmation State */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-2xl border-2 border-[#0B0C0E] bg-[#F8F9FA] p-6 sm:p-8 shadow-xl text-start">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 border border-emerald-600/30 px-3.5 py-1 text-xs font-extrabold text-emerald-800">
                  <CheckIcon className="h-3.5 w-3.5 text-emerald-600" />
                  <span>{t.booking.confirmation.badge}</span>
                </div>

                <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold text-[#0B0C0E]">
                  {t.booking.confirmation.heading}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {t.booking.confirmation.message}
                </p>

                {/* Structured Summary Card */}
                <dl className="mt-6 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {t.booking.confirmation.referenceLabel}
                    </dt>
                    <dd
                      dir="ltr"
                      className="rounded-md bg-[#0B0C0E] px-2.5 py-1 text-xs font-extrabold tracking-wider text-white tabular-nums"
                    >
                      {submitted.referenceCode}
                    </dd>
                  </div>

                  <div className="py-3">
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {t.booking.confirmation.vehicleLabel}
                    </dt>
                    <dd className="mt-1 text-sm sm:text-base font-bold text-[#0B0C0E]">
                      {submitted.vehicleMake} {submitted.vehicleModel} (
                      <span dir="ltr" className="tabular-nums">
                        {submitted.vehicleYear}
                      </span>
                      )
                    </dd>
                  </div>

                  <div className="py-3">
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {t.booking.confirmation.servicesLabel}
                    </dt>
                    <dd className="mt-2 flex flex-wrap gap-1.5">
                      {submitted.selectedServices.map((id) => (
                        <span
                          key={id}
                          className="inline-flex items-center rounded-full bg-[#E11D2A]/10 border border-[#E11D2A]/25 px-3 py-1 text-xs font-bold text-[#B91C1C]"
                        >
                          {getServiceLabel(id)}
                        </span>
                      ))}
                    </dd>
                  </div>

                  <div className="py-3">
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {t.booking.confirmation.slotLabel}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-slate-800">
                      <span dir="ltr" className="tabular-nums">
                        {submitted.preferredDate}
                      </span>{' '}
                      • {t.booking.fields.timeSlots[submitted.preferredTime]}
                    </dd>
                  </div>

                  <div className="pt-3">
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {t.booking.confirmation.customerLabel}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-slate-800">
                      {submitted.customerName} •{' '}
                      <span dir="ltr" className="tabular-nums">
                        {submitted.phone}
                      </span>
                    </dd>
                    {submitted.notes && (
                      <dd className="mt-1.5 text-xs text-slate-600 bg-slate-50 rounded-lg p-2.5 border border-slate-100">
                        {submitted.notes}
                      </dd>
                    )}
                  </div>
                </dl>

                {/* Instant Dispatch Actions */}
                <div className="mt-6 flex flex-col sm:flex-row flex-wrap gap-3">
                  <a
                    href={`${CONTACT_CONSTANTS.whatsappBaseUrl}?text=${encodeURIComponent(
                      buildDispatchSummary(submitted),
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#E11D2A] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#DC2626]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>{t.booking.confirmation.whatsappSendCta}</span>
                  </a>

                  <a
                    href={`${CONTACT_CONSTANTS.emailHref}?subject=${encodeURIComponent(
                      `SyamZ Garage Booking ${submitted.referenceCode} - ${submitted.vehicleMake} ${submitted.vehicleModel}`,
                    )}&body=${encodeURIComponent(buildDispatchSummary(submitted))}`}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-[#0B0C0E] transition-colors hover:bg-slate-100"
                  >
                    <MailIcon className="h-4 w-4 text-[#E11D2A]" />
                    <span>{t.booking.confirmation.emailSendCta}</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-4 w-full min-h-[44px] rounded-xl border border-transparent text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#0B0C0E] hover:underline cursor-pointer"
                >
                  {t.booking.confirmation.resetCta}
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-slate-200 bg-[#F8F9FA] p-5 sm:p-8 shadow-sm text-start space-y-7"
              >
                {/* Step 1: Vehicle Details */}
                <div>
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#0B0C0E]">
                    {t.booking.fields.vehicleSection}
                  </h3>
                  <div className="mt-3.5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="vehicle-make"
                        className="block text-xs font-bold text-slate-700 mb-1.5"
                      >
                        {t.booking.fields.vehicleMake} *
                      </label>
                      <input
                        id="vehicle-make"
                        type="text"
                        value={vehicleMake}
                        onChange={(e) => {
                          setVehicleMake(e.target.value);
                          if (errors.vehicleMake)
                            setErrors((prev) => ({ ...prev, vehicleMake: undefined }));
                        }}
                        placeholder={t.booking.fields.vehicleMakePlaceholder}
                        className={`w-full min-h-[46px] rounded-xl border bg-white px-3.5 text-base sm:text-sm text-[#0B0C0E] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E11D2A] ${
                          errors.vehicleMake ? 'border-[#E11D2A]' : 'border-slate-300'
                        }`}
                      />
                      {errors.vehicleMake && (
                        <p className="mt-1 text-xs font-semibold text-[#E11D2A]">
                          {errors.vehicleMake}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="vehicle-model"
                        className="block text-xs font-bold text-slate-700 mb-1.5"
                      >
                        {t.booking.fields.vehicleModel} *
                      </label>
                      <input
                        id="vehicle-model"
                        type="text"
                        value={vehicleModel}
                        onChange={(e) => {
                          setVehicleModel(e.target.value);
                          if (errors.vehicleModel)
                            setErrors((prev) => ({ ...prev, vehicleModel: undefined }));
                        }}
                        placeholder={t.booking.fields.vehicleModelPlaceholder}
                        className={`w-full min-h-[46px] rounded-xl border bg-white px-3.5 text-base sm:text-sm text-[#0B0C0E] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E11D2A] ${
                          errors.vehicleModel ? 'border-[#E11D2A]' : 'border-slate-300'
                        }`}
                      />
                      {errors.vehicleModel && (
                        <p className="mt-1 text-xs font-semibold text-[#E11D2A]">
                          {errors.vehicleModel}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="vehicle-year"
                        className="block text-xs font-bold text-slate-700 mb-1.5"
                      >
                        {t.booking.fields.vehicleYear} *
                      </label>
                      <input
                        id="vehicle-year"
                        type="text"
                        inputMode="numeric"
                        maxLength={4}
                        dir="ltr"
                        value={vehicleYear}
                        onChange={(e) => {
                          setVehicleYear(e.target.value.replace(/[^\d]/g, ''));
                          if (errors.vehicleYear)
                            setErrors((prev) => ({ ...prev, vehicleYear: undefined }));
                        }}
                        placeholder={t.booking.fields.vehicleYearPlaceholder}
                        className={`w-full min-h-[46px] rounded-xl border bg-white px-3.5 text-base sm:text-sm text-[#0B0C0E] text-start placeholder:text-slate-400 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#E11D2A] ${
                          errors.vehicleYear ? 'border-[#E11D2A]' : 'border-slate-300'
                        }`}
                      />
                      {errors.vehicleYear && (
                        <p className="mt-1 text-xs font-semibold text-[#E11D2A]">
                          {errors.vehicleYear}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Step 2: Multi-Select Service Chips */}
                <div className="border-t border-slate-200 pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#0B0C0E]">
                      {t.booking.fields.servicesSection} *
                    </h3>
                    <span className="rounded-full bg-[#0B0C0E] px-2.5 py-0.5 text-xs font-bold text-white">
                      {selectedServices.length} {t.booking.selectedCountLabel}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    {t.booking.fields.servicesHint}
                  </p>

                  {/* Primary 5 Pillars */}
                  <p className="mt-3.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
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
                          className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer ${
                            active
                              ? 'border-[#E11D2A] bg-[#E11D2A] text-white shadow-sm'
                              : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                          }`}
                        >
                          {active && <CheckIcon className="h-3.5 w-3.5 shrink-0" />}
                          <span>{t.services.primaryItems[svc.id].title}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Specialized Stations */}
                  <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">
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
                          className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all duration-150 cursor-pointer ${
                            active
                              ? 'border-[#0B0C0E] bg-[#0B0C0E] text-white'
                              : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#0B0C0E]'
                          }`}
                        >
                          {active && <CheckIcon className="h-3 w-3 shrink-0 text-[#E11D2A]" />}
                          <span>{t.services.secondaryItems[cap.id].title}</span>
                        </button>
                      );
                    })}
                  </div>

                  {errors.selectedServices && (
                    <p className="mt-2 text-xs font-semibold text-[#E11D2A]">
                      {errors.selectedServices}
                    </p>
                  )}
                </div>

                {/* Step 3: Preferred Date & Arrival Window */}
                <div className="border-t border-slate-200 pt-6">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#0B0C0E]">
                    {t.booking.fields.scheduleSection}
                  </h3>
                  <div className="mt-3.5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="preferred-date"
                        className="block text-xs font-bold text-slate-700 mb-1.5"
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
                            setErrors((prev) => ({ ...prev, preferredDate: undefined }));
                        }}
                        className={`w-full min-h-[46px] rounded-xl border bg-white px-3.5 text-base sm:text-sm text-[#0B0C0E] text-start focus:outline-none focus:ring-2 focus:ring-[#E11D2A] ${
                          errors.preferredDate ? 'border-[#E11D2A]' : 'border-slate-300'
                        }`}
                      />
                      {errors.preferredDate && (
                        <p className="mt-1 text-xs font-semibold text-[#E11D2A]">
                          {errors.preferredDate}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="preferred-time"
                        className="block text-xs font-bold text-slate-700 mb-1.5"
                      >
                        {t.booking.fields.preferredTime}
                      </label>
                      <select
                        id="preferred-time"
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value as TimeSlotId)}
                        className="w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-3.5 text-base sm:text-sm text-[#0B0C0E] focus:outline-none focus:ring-2 focus:ring-[#E11D2A]"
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

                {/* Step 4: Customer Contact & Notes */}
                <div className="border-t border-slate-200 pt-6">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#0B0C0E]">
                    {t.booking.fields.contactSection}
                  </h3>
                  <div className="mt-3.5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="customer-name"
                        className="block text-xs font-bold text-slate-700 mb-1.5"
                      >
                        {t.booking.fields.customerName} *
                      </label>
                      <input
                        id="customer-name"
                        type="text"
                        autoComplete="name"
                        value={customerName}
                        onChange={(e) => {
                          setCustomerName(e.target.value);
                          if (errors.customerName)
                            setErrors((prev) => ({ ...prev, customerName: undefined }));
                        }}
                        placeholder={t.booking.fields.customerNamePlaceholder}
                        className={`w-full min-h-[46px] rounded-xl border bg-white px-3.5 text-base sm:text-sm text-[#0B0C0E] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E11D2A] ${
                          errors.customerName ? 'border-[#E11D2A]' : 'border-slate-300'
                        }`}
                      />
                      {errors.customerName && (
                        <p className="mt-1 text-xs font-semibold text-[#E11D2A]">
                          {errors.customerName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="customer-phone"
                        className="block text-xs font-bold text-slate-700 mb-1.5"
                      >
                        {t.booking.fields.phone} *
                      </label>
                      <input
                        id="customer-phone"
                        type="tel"
                        autoComplete="tel"
                        dir="ltr"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone)
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder={t.booking.fields.phonePlaceholder}
                        className={`w-full min-h-[46px] rounded-xl border bg-white px-3.5 text-base sm:text-sm text-[#0B0C0E] text-start placeholder:text-slate-400 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#E11D2A] ${
                          errors.phone ? 'border-[#E11D2A]' : 'border-slate-300'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs font-semibold text-[#E11D2A]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs font-bold text-slate-700 mb-1.5"
                    >
                      {t.booking.fields.notes}
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.booking.fields.notesPlaceholder}
                      className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-base sm:text-sm text-[#0B0C0E] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E11D2A]"
                    />
                  </div>
                </div>

                {/* Submit CTA */}
                <button
                  type="submit"
                  className="flex min-h-[52px] w-full items-center justify-center rounded-xl bg-[#E11D2A] px-6 py-3.5 text-sm sm:text-base font-extrabold text-white shadow-[0_10px_24px_rgba(225,29,42,0.24)] transition-all duration-200 hover:bg-[#DC2626] active:scale-[0.99] cursor-pointer"
                >
                  {t.booking.submitButton}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
