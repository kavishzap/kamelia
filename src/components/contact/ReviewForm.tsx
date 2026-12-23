"use client";

import { useCallback, useState } from "react";
import { btnPrimaryClass } from "@/lib/button-classes";
import { errorClass, fieldClass, labelClass } from "@/lib/field-classes";

type FieldErrors = {
  name?: string;
  message?: string;
  rating?: string;
};

function Required() {
  return <span className="ml-1 text-rose">*</span>;
}

export function ReviewForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const validate = useCallback((): FieldErrors => {
    const next: FieldErrors = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (!message.trim()) next.message = "Please write a short review.";
    if (rating < 1 || rating > 5) next.rating = "Please choose a star rating.";
    return next;
  }, [name, message, rating]);

  const handleSubmit = useCallback(async () => {
    const nextErrors = validate();
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      setFormError("Please complete the required fields.");
      return;
    }

    setSubmitting(true);
    setFormError(null);
    setErrors({});

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          message: message.trim(),
          rating,
        }),
      });

      const payload = (await res.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (!res.ok) {
        throw new Error(payload?.error || "We couldn’t submit your review. Please try again.");
      }

      setSuccess(true);
      setName("");
      setMessage("");
      setRating(0);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "We couldn’t submit your review.");
    } finally {
      setSubmitting(false);
    }
  }, [validate, name, message, rating]);

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
      <div>
        <h2 className="font-display text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.06]">
          Leave a review
        </h2>
        <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-ink-soft">
          We’d love to hear from you. Reviews are checked before they appear on the site.
        </p>
      </div>

      <div>
        {success ? (
          <div className="leaf-shape-lg bg-petal px-7 py-9 sm:p-10">
            <p className="font-display text-3xl">
              Thank you for your review
            </p>
            <p className="mt-2 leading-relaxed text-ink/85">
              Your message was submitted and is pending approval. Once approved, it may appear in
              our Kind words section.
            </p>
            <button
              type="button"
              className={`${btnPrimaryClass} mt-5`}
              onClick={() => {
                setSuccess(false);
                setFormError(null);
              }}
            >
              Write another review
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleSubmit();
            }}
            noValidate
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="review-name" className={labelClass}>
                  Name
                  <Required />
                </label>
                <input
                  id="review-name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setErrors((prev) => ({ ...prev, name: undefined }));
                    setFormError(null);
                  }}
                  placeholder="Your name"
                  autoComplete="name"
                  className={fieldClass(Boolean(errors.name))}
                  aria-invalid={Boolean(errors.name) || undefined}
                />
                {errors.name ? <p className={errorClass}>{errors.name}</p> : null}
              </div>

              <div>
                <p className={labelClass} aria-hidden>
                  Rating
                  <Required />
                </p>
                <div className="flex min-h-[52px] items-center" role="radiogroup" aria-label="Star rating">
                  {Array.from({ length: 5 }, (_, i) => {
                    const value = i + 1;
                    const active = value <= (hoverRating || rating);
                    return (
                      <button
                        key={value}
                        type="button"
                        role="radio"
                        aria-checked={rating === value}
                        aria-label={`${value} star${value === 1 ? "" : "s"}`}
                        onMouseEnter={() => setHoverRating(value)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => {
                          setRating(value);
                          setErrors((prev) => ({ ...prev, rating: undefined }));
                          setFormError(null);
                        }}
                        className="p-2 first:-ml-2"
                      >
                        <svg
                          width="30"
                          height="30"
                          viewBox="0 0 24 24"
                          aria-hidden
                          className={active ? "text-leaf" : "text-ink/20"}
                        >
                          <path
                            fill="currentColor"
                            d="M12 2.8l2.6 6.4 6.9.6-5.2 4.5 1.6 6.7L12 17.6 6.1 21l1.6-6.7L2.5 9.8l6.9-.6L12 2.8z"
                          />
                        </svg>
                      </button>
                    );
                  })}
                </div>
                {errors.rating ? <p className={errorClass}>{errors.rating}</p> : null}
              </div>
            </div>

            <div className="mt-6">
              <label htmlFor="review-message" className={labelClass}>
                Your review
                <Required />
              </label>
              <textarea
                id="review-message"
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setErrors((prev) => ({ ...prev, message: undefined }));
                  setFormError(null);
                }}
                rows={4}
                placeholder="Tell us about your experience with Kamellia"
                className={`${fieldClass(Boolean(errors.message))} resize-y`}
                aria-invalid={Boolean(errors.message) || undefined}
              />
              {errors.message ? (
                <p className={errorClass}>{errors.message}</p>
              ) : null}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button type="submit" disabled={submitting} className={btnPrimaryClass}>
                {submitting ? "Submitting…" : "Submit review"}
              </button>
              {formError ? <p className="text-sm font-medium text-rose">{formError}</p> : null}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
