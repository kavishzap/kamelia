"use client";

import { useCallback, useEffect, useState } from "react";
import {
  EVENT_TIMES,
  PACKAGE_CUSTOM_BUDGET,
  VENUE_SETTINGS,
} from "@/data/event-questionnaire";
import type { QState } from "@/data/questionnaire-q-state";
import { btnPrimaryClass } from "@/lib/button-classes";
import { errorClass, fieldClass, labelClass } from "@/lib/field-classes";
import {
  RequestConfirmModal,
  RequestSuccessModal,
} from "@/components/contact/RequestModals";

export type { QState } from "@/data/questionnaire-q-state";

function emptyQState(): QState {
  return {
    fullName: "",
    phone: "",
    email: "",
    eventType: "",
    eventDate: "",
    eventTime: "",
    venueName: "",
    venueSetting: "",
    packageOption: "",
    customBudget: "",
    specialRequests: "",
  };
}

function isFutureOrToday(dateStr: string) {
  const d = new Date(`${dateStr}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return !Number.isNaN(d.getTime()) && d >= today;
}

function isValidPhone(value: string) {
  const trimmed = value.trim();
  if (!/^[\d\s+\-()]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

type FieldKey = keyof QState;
type FieldErrors = Partial<Record<FieldKey, string>>;

function FieldLabel({
  htmlFor,
  children,
  required,
}: {
  htmlFor: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className={labelClass}>
      {children}
      {required ? <span className="ml-1 text-rose">*</span> : null}
    </label>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className={errorClass}>{message}</p>;
}

function FormGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-ink/15 pt-7 first:border-t-0 first:pt-0">
      <legend className="float-left mb-6 w-full font-display text-2xl">{title}</legend>
      <div className="clear-both grid gap-6 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

/** One-tap choice between a few options. */
function ChoiceField({
  name,
  label,
  value,
  onChange,
  options,
  error,
}: {
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly string[];
  error?: string;
}) {
  return (
    <div role="radiogroup" aria-label={label} aria-required aria-invalid={Boolean(error) || undefined}>
      <p className={labelClass} aria-hidden>
        {label}
        <span className="ml-1 text-rose">*</span>
      </p>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <label key={opt} className="cursor-pointer">
            <input
              type="radio"
              name={name}
              value={opt}
              checked={value === opt}
              onChange={() => onChange(opt)}
              className="peer sr-only"
            />
            <span
              className={`flex min-h-[48px] items-center rounded-md border bg-white px-4 text-base transition-colors hover:border-ink/60 peer-checked:border-leaf peer-checked:bg-leaf peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-leaf/40 peer-focus-visible:ring-offset-2 ${
                error ? "border-rose" : "border-ink/30"
              }`}
            >
              {opt}
            </span>
          </label>
        ))}
      </div>
      <FieldError message={error} />
    </div>
  );
}

function SelectField({
  id,
  value,
  onChange,
  options,
  placeholder,
  invalid,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly string[];
  placeholder: string;
  invalid?: boolean;
}) {
  return (
    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={invalid || undefined}
        className={`${fieldClass(invalid)} cursor-pointer pr-11 ${value ? "" : "!text-ink-soft"}`}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt} className="text-ink">
            {opt}
          </option>
        ))}
      </select>
      <svg
        className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden
      >
        <path d="M6 9l6 6 6-6" />
      </svg>
    </div>
  );
}

function TextField({
  id,
  value,
  onChange,
  type = "text",
  placeholder,
  invalid,
  autoComplete,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "date" | "email" | "tel";
  placeholder?: string;
  invalid?: boolean;
  autoComplete?: string;
}) {
  return (
    <input
      id={id}
      type={type}
      value={value}
      placeholder={placeholder}
      autoComplete={autoComplete}
      onChange={(e) => onChange(e.target.value)}
      aria-invalid={invalid || undefined}
      className={fieldClass(invalid)}
    />
  );
}

function TextAreaField({
  id,
  value,
  onChange,
  placeholder,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <textarea
      id={id}
      value={value}
      placeholder={placeholder}
      rows={4}
      onChange={(e) => onChange(e.target.value)}
      className={`${fieldClass()} resize-y`}
    />
  );
}

function validate(s: QState): FieldErrors {
  const errors: FieldErrors = {};
  if (!s.fullName.trim()) errors.fullName = "Please enter your name.";
  if (!s.phone.trim()) errors.phone = "Please enter your phone number.";
  else if (!isValidPhone(s.phone))
    errors.phone = "Enter a valid phone number (digits only, 7–15 numbers).";
  if (s.email.trim() && !isValidEmail(s.email))
    errors.email = "Enter a valid email address.";
  if (!s.eventType.trim()) errors.eventType = "Please select an event type.";
  if (!s.eventDate) errors.eventDate = "Please choose your event date.";
  else if (!isFutureOrToday(s.eventDate))
    errors.eventDate = "Event date must be today or in the future.";
  if (!s.eventTime.trim()) errors.eventTime = "Please select when your event takes place.";
  if (!s.venueName.trim()) errors.venueName = "Please enter your venue location.";
  if (!s.venueSetting.trim()) errors.venueSetting = "Please select indoor, outdoor, or both.";
  if (!s.packageOption.trim()) errors.packageOption = "Please select a package.";
  else if (s.packageOption === PACKAGE_CUSTOM_BUDGET) {
    const budget = s.customBudget.replace(/[^\d]/g, "");
    if (!budget) errors.customBudget = "Please enter your budget.";
    else if (Number(budget) < 1) errors.customBudget = "Please enter a valid budget amount.";
  }
  return errors;
}

function formatPackagePayload(s: QState): string {
  if (s.packageOption === PACKAGE_CUSTOM_BUDGET) {
    const digits = s.customBudget.replace(/[^\d]/g, "");
    const amount = digits ? Number(digits).toLocaleString("en-US") : s.customBudget.trim();
    return `${PACKAGE_CUSTOM_BUDGET} — Rs ${amount}`;
  }
  return s.packageOption.trim();
}

type EventQuestionnaireProps = {
  variant?: "page" | "embedded";
};

export function EventQuestionnaire({ variant = "page" }: EventQuestionnaireProps) {
  const embedded = variant === "embedded";
  const [s, setS] = useState<QState>(emptyQState);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [packageNames, setPackageNames] = useState<string[]>([]);
  const [eventTypes, setEventTypes] = useState<string[]>([]);

  const packageOptions = [...packageNames, PACKAGE_CUSTOM_BUDGET];

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [packagesRes, typesRes] = await Promise.all([
          fetch("/api/packages"),
          fetch("/api/event-types"),
        ]);
        const packagesPayload = (await packagesRes.json().catch(() => null)) as
          | { packages?: { name: string }[] }
          | null;
        const typesPayload = (await typesRes.json().catch(() => null)) as
          | { eventTypes?: { name: string }[] }
          | null;
        if (cancelled) return;
        setPackageNames(
          Array.isArray(packagesPayload?.packages)
            ? packagesPayload.packages.map((p) => p.name).filter(Boolean)
            : [],
        );
        setEventTypes(
          Array.isArray(typesPayload?.eventTypes)
            ? typesPayload.eventTypes.map((t) => t.name).filter(Boolean)
            : [],
        );
      } catch {
        if (!cancelled) {
          setPackageNames([]);
          setEventTypes([]);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get("eventType");
    if (!raw || !eventTypes.length) return;
    const match = eventTypes.find((t) => t.toLowerCase() === raw.toLowerCase());
    if (!match) return;
    setS((prev) => (prev.eventType ? prev : { ...prev, eventType: match }));
  }, [eventTypes]);

  const patch = useCallback(<K extends FieldKey>(key: K, value: QState[K]) => {
    setS((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
    setFormError(null);
  }, []);

  const handleSendClick = useCallback(() => {
    const nextErrors = validate(s);
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      setFormError("Please complete the required fields before sending.");
      requestAnimationFrame(() => {
        const first = document.querySelector<HTMLElement>("#event-brief [aria-invalid='true']");
        (first?.matches("input, select") ? first : first?.querySelector("input"))?.focus();
      });
      return;
    }
    setFormError(null);
    setSubmitError(null);
    setConfirmOpen(true);
  }, [s]);

  const handleConfirmSend = useCallback(async () => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/event-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: s.fullName.trim(),
          phone: s.phone.trim(),
          email: s.email.trim(),
          eventType: s.eventType.trim(),
          eventDate: s.eventDate,
          eventTime: s.eventTime.trim(),
          venueLocation: s.venueName.trim(),
          setting: s.venueSetting.trim(),
          packages: formatPackagePayload(s),
          specialRequests: s.specialRequests.trim(),
        }),
      });

      const payload = (await res.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (!res.ok) {
        throw new Error(payload?.error || "We couldn’t send your request. Please try again.");
      }

      setConfirmOpen(false);
      setSuccessOpen(true);
      setS(emptyQState());
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "We couldn’t send your request.");
    } finally {
      setSubmitting(false);
    }
  }, [s]);

  return (
    <div className={embedded ? undefined : "gutter min-h-screen bg-petal pb-24 pt-32"}>
      <div className={embedded ? undefined : "mx-auto max-w-[900px]"}>
        {!embedded ? (
          <h1 className="mb-10 font-display text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.06]">
            Event styling brief
          </h1>
        ) : null}

        <form
          id="event-brief"
          onSubmit={(e) => e.preventDefault()}
          className="leaf-shape-lg min-w-0 space-y-9 bg-white px-5 py-10 sm:p-10 lg:p-12"
          noValidate
        >
          <FormGroup title="About you">
            <div data-field="fullName" className="sm:col-span-2">
              <FieldLabel htmlFor="full-name" required>
                Name
              </FieldLabel>
              <TextField
                id="full-name"
                value={s.fullName}
                onChange={(v) => patch("fullName", v)}
                placeholder="Your full name"
                autoComplete="name"
                invalid={Boolean(errors.fullName)}
              />
              <FieldError message={errors.fullName} />
            </div>

            <div data-field="phone">
              <FieldLabel htmlFor="phone" required>
                Phone
              </FieldLabel>
              <TextField
                id="phone"
                type="tel"
                value={s.phone}
                onChange={(v) => patch("phone", v)}
                placeholder="Your phone number"
                autoComplete="tel"
                invalid={Boolean(errors.phone)}
              />
              <FieldError message={errors.phone} />
            </div>

            <div data-field="email">
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <TextField
                id="email"
                type="email"
                value={s.email}
                onChange={(v) => patch("email", v)}
                placeholder="Optional"
                autoComplete="email"
                invalid={Boolean(errors.email)}
              />
              <FieldError message={errors.email} />
            </div>
          </FormGroup>

          <FormGroup title="Your event">
            <div data-field="eventType">
              <FieldLabel htmlFor="event-type" required>
                Event type
              </FieldLabel>
              <SelectField
                id="event-type"
                value={s.eventType}
                onChange={(v) => patch("eventType", v)}
                options={eventTypes}
                placeholder="Select event type"
                invalid={Boolean(errors.eventType)}
              />
              <FieldError message={errors.eventType} />
            </div>

            <div data-field="eventDate">
              <FieldLabel htmlFor="event-date" required>
                Event date
              </FieldLabel>
              <TextField
                id="event-date"
                type="date"
                value={s.eventDate}
                onChange={(v) => patch("eventDate", v)}
                invalid={Boolean(errors.eventDate)}
              />
              <FieldError message={errors.eventDate} />
            </div>

            <div data-field="eventTime" className="sm:col-span-2">
              <ChoiceField
                name="event-time"
                label="Event time"
                value={s.eventTime}
                onChange={(v) => patch("eventTime", v)}
                options={EVENT_TIMES}
                error={errors.eventTime}
              />
            </div>

            <div data-field="venueName" className="sm:col-span-2">
              <FieldLabel htmlFor="venue-location" required>
                Venue location
              </FieldLabel>
              <TextField
                id="venue-location"
                value={s.venueName}
                onChange={(v) => patch("venueName", v)}
                placeholder="e.g. hotel, hall, or address"
                invalid={Boolean(errors.venueName)}
              />
              <FieldError message={errors.venueName} />
            </div>

            <div data-field="venueSetting" className="sm:col-span-2">
              <ChoiceField
                name="venue-setting"
                label="Setting"
                value={s.venueSetting}
                onChange={(v) => patch("venueSetting", v)}
                options={VENUE_SETTINGS}
                error={errors.venueSetting}
              />
            </div>
          </FormGroup>

          <FormGroup title="Package and wishes">
            <div
              data-field="packageOption"
              className={s.packageOption === PACKAGE_CUSTOM_BUDGET ? undefined : "sm:col-span-2"}
            >
              <FieldLabel htmlFor="package-option" required>
                Packages
              </FieldLabel>
              <SelectField
                id="package-option"
                value={s.packageOption}
                onChange={(v) => {
                  patch("packageOption", v);
                  if (v !== PACKAGE_CUSTOM_BUDGET) patch("customBudget", "");
                }}
                options={packageOptions}
                placeholder={packageNames.length ? "Select a package" : "Loading packages…"}
                invalid={Boolean(errors.packageOption)}
              />
              <FieldError message={errors.packageOption} />
            </div>

            {s.packageOption === PACKAGE_CUSTOM_BUDGET ? (
              <div data-field="customBudget">
                <FieldLabel htmlFor="custom-budget" required>
                  Your budget
                </FieldLabel>
                <TextField
                  id="custom-budget"
                  type="text"
                  value={s.customBudget}
                  onChange={(v) => patch("customBudget", v)}
                  placeholder="e.g. 45000"
                  invalid={Boolean(errors.customBudget)}
                />
                <p className="mt-2 text-sm text-ink-soft">Enter an amount in Rs.</p>
                <FieldError message={errors.customBudget} />
              </div>
            ) : null}

            <p className="-mt-2 text-sm leading-relaxed text-ink-soft sm:col-span-2">
              Transport is not included. Prices may vary upon customization and final requirements.
            </p>

            <div data-field="specialRequests" className="sm:col-span-2">
              <FieldLabel htmlFor="special-requests">Special requests</FieldLabel>
              <TextAreaField
                id="special-requests"
                value={s.specialRequests}
                onChange={(v) => patch("specialRequests", v)}
                placeholder="Colors, must-have florals, cultural notes, or anything else we should know"
              />
            </div>
          </FormGroup>

          <div>
            <button
              type="button"
              onClick={handleSendClick}
              className={`${btnPrimaryClass} w-full sm:w-auto`}
            >
              Send request to Kamellia
            </button>
            {formError ? (
              <p role="alert" className={errorClass}>
                {formError}
              </p>
            ) : null}
          </div>
        </form>
      </div>

      <RequestConfirmModal
        open={confirmOpen}
        loading={submitting}
        error={submitError}
        onCancel={() => {
          if (submitting) return;
          setConfirmOpen(false);
          setSubmitError(null);
        }}
        onConfirm={() => void handleConfirmSend()}
      />
      <RequestSuccessModal
        open={successOpen}
        onDone={() => setSuccessOpen(false)}
      />
    </div>
  );
}
