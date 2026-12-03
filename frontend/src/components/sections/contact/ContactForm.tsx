'use client';

import { Loader2 } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useForm, type FieldErrors, type Resolver } from 'react-hook-form';
import { useSmoothScroll } from '@/components/providers/SmoothScroll';
import { GoldButton } from '@/components/ui/GoldButton';
import { Reveal } from '@/components/ui/Reveal';
import { siteContent } from '@/data/content';
import { ApiClientError, apiFetch } from '@/lib/api';
import { COVENANT_EASE } from '@/lib/motion';
import { inquiryFormSchema, type InquiryFormValues } from '@/lib/validators/inquiry';
import type { InquiryPayload } from '@/types';

interface ContactFormFields extends InquiryFormValues {
  website?: string;
}

const CONTACT_FIELD_NAMES = ['name', 'email', 'message'] as const;

const inquiryResolver: Resolver<ContactFormFields> = async (values) => {
  const result = inquiryFormSchema.safeParse({
    name: values.name ?? '',
    email: values.email ?? '',
    message: values.message ?? '',
  });

  if (result.success) {
    return {
      values: { ...result.data, website: values.website },
      errors: {},
    };
  }

  const fieldErrors: FieldErrors<ContactFormFields> = {};
  for (const issue of result.error.issues) {
    const fieldName = issue.path[0];
    if (
      typeof fieldName === 'string' &&
      (CONTACT_FIELD_NAMES as readonly string[]).includes(fieldName) &&
      !fieldErrors[fieldName as keyof InquiryFormValues]
    ) {
      fieldErrors[fieldName as keyof InquiryFormValues] = {
        type: 'validation',
        message: issue.message,
      };
    }
  }

  return {
    values: {},
    errors: fieldErrors,
  };
};

interface InquiryResponseData {
  id: string;
  receivedAt: string;
  stubbed: boolean;
}

const REQUEST_TIMEOUT_MS = 15_000;

export function ContactForm() {
  const { form: formCopy } = siteContent.contact;
  const shouldReduceMotion = useReducedMotion();
  const { prefillMessage, clearPrefillMessage } = useSmoothScroll();
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormFields>({
    resolver: inquiryResolver,
    mode: 'onTouched',
    reValidateMode: 'onChange',
    defaultValues: {
      name: '',
      email: '',
      message: '',
      website: '',
    },
  });

  useEffect(() => {
    if (!prefillMessage) return;
    setSubmitted(false);
    setSubmitError(null);
    setValue('message', prefillMessage, { shouldDirty: true, shouldValidate: false });
  }, [prefillMessage, setValue]);

  useEffect(() => {
    if (submitted) {
      successHeadingRef.current?.focus();
    }
  }, [submitted]);

  const onSubmit = async (values: ContactFormFields) => {
    if (isSubmitting) return;
    setSubmitError(null);

    // Silent honeypot check: appear successful without dispatching an API request
    if (values.website && values.website.trim().length > 0) {
      clearPrefillMessage();
      setSubmitted(true);
      return;
    }

    const payload: InquiryPayload = {
      name: values.name,
      email: values.email,
      message: values.message,
    };

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => {
      controller.abort();
    }, REQUEST_TIMEOUT_MS);

    try {
      await apiFetch<InquiryResponseData>('/inquiries', {
        method: 'POST',
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      clearPrefillMessage();
      setSubmitted(true);
    } catch (error) {
      if (error instanceof ApiClientError) {
        if (error.status === 429) {
          setSubmitError(formCopy.rateLimitError);
          return;
        }

        if (error.status === 400 && error.errors && error.errors.length > 0) {
          let mappedAnyField = false;
          for (const issue of error.errors) {
            if ((CONTACT_FIELD_NAMES as readonly string[]).includes(issue.field)) {
              setError(issue.field as keyof InquiryFormValues, {
                type: 'server',
                message: issue.message,
              });
              mappedAnyField = true;
            }
          }

          if (!mappedAnyField) {
            setSubmitError(formCopy.errorBanner);
          }
          return;
        }
      }

      setSubmitError(formCopy.errorBanner);
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  const handleReset = () => {
    clearPrefillMessage();
    reset({
      name: '',
      email: '',
      message: '',
      website: '',
    });
    setSubmitError(null);
    setSubmitted(false);
  };

  return (
    <div>
      <motion.div
        layout
        transition={{
          duration: shouldReduceMotion ? 0.01 : 0.45,
          ease: COVENANT_EASE,
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {submitted ? (
            <motion.div
              key="contact-success"
              aria-live="polite"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0.01 : 0.48,
                ease: COVENANT_EASE,
              }}
              className="min-h-[340px] py-6"
            >
              <div
                aria-hidden="true"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full"
                style={{
                  border: '1px solid rgba(184, 146, 58, 0.55)',
                  backgroundColor: 'rgba(255, 255, 255, 0.72)',
                }}
              >
                <svg
                  viewBox="0 0 28 28"
                  className="h-6 w-6"
                  fill="none"
                  stroke="#1F4E86"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <motion.path
                    d="M7 14.5l4.5 4.5L21 9.5"
                    initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: shouldReduceMotion ? 0.01 : 0.55,
                      delay: shouldReduceMotion ? 0 : 0.12,
                      ease: COVENANT_EASE,
                    }}
                  />
                </svg>
              </div>

              <h3
                ref={successHeadingRef}
                tabIndex={-1}
                className="mt-6 font-serif text-[30px] font-normal leading-tight focus:outline-none"
                style={{ color: '#1A1A1A' }}
              >
                {formCopy.successHeading}
              </h3>

              <p
                className="mt-3 max-w-[44ch] font-sans text-[15px] leading-[1.65]"
                style={{ color: '#2B2B2B' }}
              >
                {formCopy.successBody}
              </p>

              <button
                type="button"
                onClick={handleReset}
                className="mt-7 inline-flex min-h-[44px] items-center font-sans text-sm font-medium underline underline-offset-4 transition-opacity duration-200 hover:opacity-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8923A] lg:min-h-0 lg:text-[13px]"
                style={{ color: '#1F4E86' }}
              >
                {formCopy.resetLabel}
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="contact-form"
              aria-label="Contact form"
              noValidate
              onSubmit={handleSubmit(onSubmit)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0.01 : 0.45,
                ease: COVENANT_EASE,
              }}
            >
              <Reveal trigger="inView" delay={0.12} yOffset={20}>
                <h3
                  className="font-serif text-[28px] font-normal leading-tight"
                  style={{ color: '#1A1A1A' }}
                >
                  {formCopy.heading}
                </h3>
              </Reveal>

              <div
                aria-hidden="true"
                className="pointer-events-none fixed -left-[9999px] top-0 h-px w-px overflow-hidden opacity-0"
              >
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register('website')}
                />
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                <Reveal trigger="inView" delay={0.2} yOffset={20}>
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-sans text-sm font-normal lg:text-[13px]"
                      style={{ color: '#2B2B2B' }}
                    >
                      {formCopy.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      placeholder={formCopy.namePlaceholder}
                      readOnly={isSubmitting}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className="contact-field mt-2 h-12 w-full scroll-mt-24 px-3.5 font-sans text-[16px] lg:h-11 lg:text-[14px]"
                      style={{
                        backgroundColor: '#FFFFFF',
                        color: '#1A1A1A',
                        border: errors.name
                          ? '1px solid #B3261E'
                          : '1px solid rgba(184, 146, 58, 0.35)',
                        borderRadius: '2px',
                      }}
                      {...register('name')}
                    />
                    {errors.name?.message && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 font-sans text-[14px] leading-snug lg:text-[12.5px]"
                        style={{ color: '#B3261E' }}
                      >
                        {errors.name.message}
                      </p>
                    )}
                  </div>
                </Reveal>

                <Reveal trigger="inView" delay={0.28} yOffset={20}>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-sans text-sm font-normal lg:text-[13px]"
                      style={{ color: '#2B2B2B' }}
                    >
                      {formCopy.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder={formCopy.emailPlaceholder}
                      readOnly={isSubmitting}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className="contact-field mt-2 h-12 w-full scroll-mt-24 px-3.5 font-sans text-[16px] lg:h-11 lg:text-[14px]"
                      style={{
                        backgroundColor: '#FFFFFF',
                        color: '#1A1A1A',
                        border: errors.email
                          ? '1px solid #B3261E'
                          : '1px solid rgba(184, 146, 58, 0.35)',
                        borderRadius: '2px',
                      }}
                      {...register('email')}
                    />
                    {errors.email?.message && (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 font-sans text-[14px] leading-snug lg:text-[12.5px]"
                        style={{ color: '#B3261E' }}
                      >
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </Reveal>
              </div>

              <Reveal trigger="inView" delay={0.36} yOffset={20} className="mt-5">
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-sans text-sm font-normal lg:text-[13px]"
                    style={{ color: '#2B2B2B' }}
                  >
                    {formCopy.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={6}
                    placeholder={formCopy.messagePlaceholder}
                    readOnly={isSubmitting}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className="contact-field mt-2 min-h-[140px] w-full scroll-mt-24 resize-y px-3.5 py-3 font-sans text-[16px] leading-relaxed lg:min-h-[120px] lg:text-[14px]"
                    style={{
                      backgroundColor: '#FFFFFF',
                      color: '#1A1A1A',
                      border: errors.message
                        ? '1px solid #B3261E'
                        : '1px solid rgba(184, 146, 58, 0.35)',
                      borderRadius: '2px',
                    }}
                    {...register('message')}
                  />
                  {errors.message?.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 font-sans text-[14px] leading-snug lg:text-[12.5px]"
                      style={{ color: '#B3261E' }}
                    >
                      {errors.message.message}
                    </p>
                  )}
                </div>
              </Reveal>

              <Reveal trigger="inView" delay={0.44} yOffset={16}>
                <p
                  className="mt-4 font-sans text-[12px] leading-relaxed lg:text-[12.5px]"
                  style={{ color: '#4A4A4A' }}
                >
                  {formCopy.privacyPrefix}
                  <Link
                    href={formCopy.privacyHref}
                    className="inline-flex min-h-[44px] items-center underline underline-offset-2 transition-opacity duration-200 hover:opacity-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8923A] lg:inline lg:min-h-0"
                    style={{ color: '#2B2B2B' }}
                  >
                    {formCopy.privacyLinkLabel}
                  </Link>
                  {formCopy.privacySuffix}
                </p>
              </Reveal>

              {submitError && (
                <div
                  role="alert"
                  className="mt-5 rounded-[2px] px-4 py-3 font-sans text-[13.5px] leading-snug"
                  style={{
                    backgroundColor: 'rgba(179, 38, 30, 0.08)',
                    border: '1px solid rgba(179, 38, 30, 0.35)',
                    color: '#B3261E',
                  }}
                >
                  {submitError}
                </div>
              )}

              <Reveal trigger="inView" delay={0.5} yOffset={16} className="mt-6">
                <GoldButton
                  type="submit"
                  disabled={isSubmitting}
                  showArrow={!isSubmitting}
                  leftIcon={
                    isSubmitting ? (
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        style={{ color: '#1A1A1A' }}
                        aria-hidden="true"
                      />
                    ) : undefined
                  }
                  style={{ color: '#1A1A1A' }}
                  className="min-h-[52px] w-full focus-visible:ring-offset-[#FFFBEA] md:w-auto lg:min-h-0"
                >
                  {isSubmitting ? formCopy.submittingLabel : formCopy.submitLabel}
                </GoldButton>
              </Reveal>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
