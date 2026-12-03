'use client';

import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { services, site } from '@/content/site';
import { mailto, sanitize } from '@/lib/mailto';
import { getLenis } from '@/lib/motion/lenis';
import styles from './StrategySessionModal.module.css';

const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim() || '';
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim() || '';
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim() || '';
const IS_EMAILJS_CONFIGURED = Boolean(
  EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY
);
const REQUEST_TIMEOUT_MS = 12000;

const COUNTRY_CODES = [
  { code: '+91', label: '+91 · IN' },
  { code: '+1', label: '+1 · US/CA' },
  { code: '+44', label: '+44 · UK' },
  { code: '+971', label: '+971 · UAE' },
  { code: '+65', label: '+65 · SG' },
  { code: '+61', label: '+61 · AU' },
  { code: '+49', label: '+49 · DE' },
  { code: '+33', label: '+33 · FR' },
  { code: '+31', label: '+31 · NL' },
  { code: '+41', label: '+41 · CH' },
  { code: '+46', label: '+46 · SE' },
  { code: '+81', label: '+81 · JP' },
  { code: '+852', label: '+852 · HK' },
  { code: '+966', label: '+966 · SA' },
  { code: '+974', label: '+974 · QA' },
  { code: '+27', label: '+27 · ZA' },
  { code: '+55', label: '+55 · BR' }
] as const;

const TIMELINE_OPTIONS = [
  { value: '', label: 'Select a timeframe (optional)' },
  { value: 'immediately', label: 'Immediately / Within 2 weeks' },
  { value: 'within-1-month', label: 'Within 1 month' },
  { value: '1-to-3-months', label: 'In 1–3 months' },
  { value: 'flexible', label: 'Exploring / Flexible' }
] as const;

interface FormValues {
  name: string;
  email: string;
  countryCode: string;
  phone: string;
  service: string;
  timeline: string;
  details: string;
  botcheck: string;
}

type FieldKey = 'name' | 'email' | 'phone' | 'service';
type FormErrors = Partial<Record<FieldKey, string>>;

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  countryCode: '+91',
  phone: '',
  service: '',
  timeline: '',
  details: '',
  botcheck: ''
};

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const cleanName = sanitize(values.name);
  const cleanEmail = sanitize(values.email);
  const digits = values.phone.replace(/[^\d]/g, '');

  if (cleanName.length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!cleanEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
    errors.email = 'Please enter a valid email address (e.g. you@company.com).';
  }
  if (!digits) {
    errors.phone = 'Please enter your phone or WhatsApp number.';
  } else if (digits.length < 6 || digits.length > 15) {
    errors.phone = 'Enter a valid number (6–15 digits).';
  }
  if (!values.service) {
    errors.service = 'Please choose what you need help with.';
  }

  return errors;
}

export default function StrategySessionModal() {
  const uid = useId();
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error' | 'unconfigured'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const serviceRef = useRef<HTMLSelectElement>(null);

  const serviceOptions = useMemo(
    () => [
      ...services.items.map((item) => ({
        value: item.id,
        label: `${item.title} — ${item.fact}`
      })),
      { value: 'complete-brand-system', label: 'Complete Brand System — Full 5-pillar scope' }
    ],
    []
  );

  const errors = useMemo(() => validateForm(values), [values]);

  const visibleError = (field: FieldKey) =>
    submitAttempted || touched[field] ? errors[field] : undefined;

  const openModal = useCallback((trigger?: HTMLElement | null, preselectedService?: string) => {
    if (trigger) {
      lastTriggerRef.current = trigger;
    }
    // If triggered inside mobile <dialog id="menu">, close it first so dialogs don't stack
    const menuDialog = document.getElementById('menu') as HTMLDialogElement | null;
    if (menuDialog?.open) {
      menuDialog.close();
    }
    if (preselectedService) {
      setValues((prev) => ({ ...prev, service: preselectedService }));
    }
    setOpen(true);
    getLenis()?.stop();
  }, []);

  const handleOpenChange = useCallback((nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      getLenis()?.start();
      const trigger = lastTriggerRef.current;
      if (trigger && document.contains(trigger)) {
        requestAnimationFrame(() => trigger.focus());
      }
    }
  }, []);

  /* Intercept clicks on any [data-strategy-trigger] CTA across the site */
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const trigger = target?.closest<HTMLElement>('[data-strategy-trigger]');
      if (!trigger) return;
      e.preventDefault();
      const presetService = trigger.getAttribute('data-service-id') || undefined;
      openModal(trigger, presetService);
    };

    const onCustomOpen = (e: Event) => {
      const detail = (e as CustomEvent<{ trigger?: HTMLElement; serviceId?: string }>).detail;
      openModal(detail?.trigger ?? (document.activeElement as HTMLElement | null), detail?.serviceId);
    };

    document.addEventListener('click', onDocClick);
    window.addEventListener('artswapy:open-strategy-session', onCustomOpen);
    return () => {
      document.removeEventListener('click', onDocClick);
      window.removeEventListener('artswapy:open-strategy-session', onCustomOpen);
    };
  }, [openModal]);

  const selectedServiceLabel = useMemo(() => {
    const match = serviceOptions.find((opt) => opt.value === values.service);
    return match ? match.label.split(' — ')[0] : values.service;
  }, [serviceOptions, values.service]);

  const selectedTimelineLabel = useMemo(() => {
    if (!values.timeline) return 'Not specified';
    return TIMELINE_OPTIONS.find((t) => t.value === values.timeline)?.label ?? values.timeline;
  }, [values.timeline]);

  const formattedPhone = useMemo(() => {
    const clean = sanitize(values.phone);
    return clean.startsWith('+') ? clean : `${values.countryCode} ${clean}`;
  }, [values.countryCode, values.phone]);

  const enquirySummaryText = useMemo(() => {
    const lines = [
      `Hi Swapnil,`,
      ``,
      `I'd like to book a strategy session.`,
      ``,
      `Name: ${sanitize(values.name)}`,
      `Email: ${sanitize(values.email)}`,
      `Phone / WhatsApp: ${formattedPhone}`,
      `Need help with: ${selectedServiceLabel}`,
      `Target start: ${selectedTimelineLabel}`
    ];
    const cleanDetails = sanitize(values.details);
    if (cleanDetails) {
      lines.push(``, `Additional details:`, cleanDetails);
    }
    lines.push(``, `Thanks,`, sanitize(values.name));
    return lines.join('\n');
  }, [values.name, values.email, formattedPhone, selectedServiceLabel, selectedTimelineLabel, values.details]);

  const fallbackMailtoHref = useMemo(
    () =>
      mailto({
        to: site.email.address,
        subject: `Strategy Session — ${sanitize(values.name) || 'New Enquiry'} (${selectedServiceLabel || 'Branding'})`,
        body: enquirySummaryText
      }),
    [values.name, selectedServiceLabel, enquirySummaryText]
  );

  const fallbackWhatsAppHref = useMemo(
    () => `${site.phone.whatsapp}?text=${encodeURIComponent(enquirySummaryText)}`,
    [enquirySummaryText]
  );

  const focusFirstInvalid = (errs: FormErrors) => {
    if (errs.name) nameRef.current?.focus();
    else if (errs.email) emailRef.current?.focus();
    else if (errs.phone) phoneRef.current?.focus();
    else if (errs.service) serviceRef.current?.focus();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'submitting') return;

    setSubmitAttempted(true);
    setErrorMessage('');

    const currentErrors = validateForm(values);
    if (Object.keys(currentErrors).length > 0) {
      focusFirstInvalid(currentErrors);
      return;
    }

    setStatus('submitting');

    // Silently ignore automated bot submissions that populate the hidden honeypot field
    if (values.botcheck.trim()) {
      await new Promise((r) => setTimeout(r, 180));
      setStatus('success');
      return;
    }

    // Honest handling: never fake a submission when EmailJS configuration is missing
    if (!IS_EMAILJS_CONFIGURED) {
      await new Promise((r) => setTimeout(r, 180));
      setStatus('unconfigured');
      return;
    }

    const cleanName = sanitize(values.name);
    const cleanEmail = sanitize(values.email);
    const cleanDetails = sanitize(values.details);

    const templateParams = {
      name: cleanName,
      from_name: cleanName,
      email: cleanEmail,
      from_email: cleanEmail,
      reply_to: cleanEmail,
      phone: formattedPhone,
      country_code: values.countryCode,
      service: selectedServiceLabel,
      service_id: values.service,
      timeline: selectedTimelineLabel,
      details: cleanDetails || 'No additional details provided.',
      message: cleanDetails || 'No additional details provided.',
      source: typeof window !== 'undefined' ? window.location.pathname : '/'
    };

    let timeoutId: number | undefined;
    try {
      const timeoutPromise = new Promise<never>((_, reject) => {
        timeoutId = window.setTimeout(() => {
          reject(new Error('Request timed out'));
        }, REQUEST_TIMEOUT_MS);
      });

      const response = await Promise.race([
        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, {
          publicKey: EMAILJS_PUBLIC_KEY
        }),
        timeoutPromise
      ]);

      if (response.status !== 200) {
        throw new Error(`EmailJS returned status ${response.status}`);
      }

      setStatus('success');
    } catch {
      setStatus('error');
      setErrorMessage(
        'Could not send your enquiry right now. Your details are still saved below — please retry or use direct email / WhatsApp.'
      );
    } finally {
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }
    }
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(enquirySummaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const resetForm = () => {
    setValues(INITIAL_VALUES);
    setTouched({});
    setSubmitAttempted(false);
    setStatus('idle');
    setErrorMessage('');
  };

  const nameId = `${uid}-name`;
  const emailId = `${uid}-email`;
  const codeId = `${uid}-code`;
  const phoneId = `${uid}-phone`;
  const serviceId = `${uid}-service`;
  const timelineId = `${uid}-timeline`;
  const detailsId = `${uid}-details`;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className={styles.dialogContent} data-lenis-prevent="">
        <DialogHeader>
          <span className={styles.kicker}>[ ✦ STRATEGY SESSION ]</span>
          <DialogTitle className={styles.title}>Book a Strategy Session</DialogTitle>
          <DialogDescription className={styles.description}>
            Share a few details about your brand. Every enquiry goes directly to {site.founder} — one-to-one, no agency layers.
          </DialogDescription>
        </DialogHeader>

        {status === 'success' ? (
          <div className={styles.successView} role="status" aria-live="polite">
            <span className={styles.kicker}>[ ENQUIRY RECEIVED ]</span>
            <h3 className={styles.bannerTitle}>Thank you, {sanitize(values.name)}.</h3>
            <p className={styles.bannerBody}>
              Your strategy session request for <strong>{selectedServiceLabel}</strong> has been submitted. {site.founder} will reply to{' '}
              <strong>{sanitize(values.email)}</strong> shortly.
            </p>
            <div className={styles.handoffActions}>
              <button type="button" className={styles.secondaryBtn} onClick={resetForm}>
                Send another enquiry
              </button>
              <button type="button" className={styles.submitBtn} onClick={() => handleOpenChange(false)}>
                Done
              </button>
            </div>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit} noValidate aria-busy={status === 'submitting'}>
            {/* Row 1: Name & Email */}
            <div className={styles.row2}>
              <div className={styles.field}>
                <Label htmlFor={nameId} className={styles.label}>
                  Name <span className={styles.req} aria-hidden="true">*</span>
                </Label>
                <Input
                  ref={nameRef}
                  id={nameId}
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="e.g. Aarav Mehta"
                  value={values.name}
                  onChange={(e) => {
                    setValues((v) => ({ ...v, name: e.target.value }));
                    if (status === 'unconfigured' || status === 'error') setStatus('idle');
                  }}
                  onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                  aria-invalid={Boolean(visibleError('name'))}
                  aria-describedby={visibleError('name') ? `${nameId}-err` : undefined}
                  className={styles.control}
                />
                {visibleError('name') && (
                  <p id={`${nameId}-err`} className={styles.errorText} role="alert">
                    {visibleError('name')}
                  </p>
                )}
              </div>

              <div className={styles.field}>
                <Label htmlFor={emailId} className={styles.label}>
                  Email <span className={styles.req} aria-hidden="true">*</span>
                </Label>
                <Input
                  ref={emailRef}
                  id={emailId}
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@company.com"
                  value={values.email}
                  onChange={(e) => {
                    setValues((v) => ({ ...v, email: e.target.value }));
                    if (status === 'unconfigured' || status === 'error') setStatus('idle');
                  }}
                  onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                  aria-invalid={Boolean(visibleError('email'))}
                  aria-describedby={visibleError('email') ? `${emailId}-err` : undefined}
                  className={styles.control}
                />
                {visibleError('email') && (
                  <p id={`${emailId}-err`} className={styles.errorText} role="alert">
                    {visibleError('email')}
                  </p>
                )}
              </div>
            </div>

            {/* Row 2: Phone / WhatsApp with Country Code */}
            <div className={styles.field}>
              <Label htmlFor={phoneId} className={styles.label}>
                Phone / WhatsApp Number <span className={styles.req} aria-hidden="true">*</span>
              </Label>
              <div className={styles.phoneGroup}>
                <Select
                  id={codeId}
                  name="countryCode"
                  aria-label="Country calling code"
                  value={values.countryCode}
                  onChange={(e) => setValues((v) => ({ ...v, countryCode: e.target.value }))}
                  className={`${styles.control} ${styles.selectControl}`}
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </Select>
                <Input
                  ref={phoneRef}
                  id={phoneId}
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel-national"
                  required
                  placeholder="70589 26089"
                  value={values.phone}
                  onChange={(e) => {
                    setValues((v) => ({ ...v, phone: e.target.value }));
                    if (status === 'unconfigured' || status === 'error') setStatus('idle');
                  }}
                  onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
                  aria-invalid={Boolean(visibleError('phone'))}
                  aria-describedby={visibleError('phone') ? `${phoneId}-err` : undefined}
                  className={styles.control}
                />
              </div>
              {visibleError('phone') && (
                <p id={`${phoneId}-err`} className={styles.errorText} role="alert">
                  {visibleError('phone')}
                </p>
              )}
            </div>

            {/* Row 3: Service Needed & Target Start */}
            <div className={styles.row2}>
              <div className={styles.field}>
                <Label htmlFor={serviceId} className={styles.label}>
                  What do you need? <span className={styles.req} aria-hidden="true">*</span>
                </Label>
                <Select
                  ref={serviceRef}
                  id={serviceId}
                  name="service"
                  required
                  value={values.service}
                  onChange={(e) => {
                    setValues((v) => ({ ...v, service: e.target.value }));
                    if (status === 'unconfigured' || status === 'error') setStatus('idle');
                  }}
                  onBlur={() => setTouched((t) => ({ ...t, service: true }))}
                  aria-invalid={Boolean(visibleError('service'))}
                  aria-describedby={visibleError('service') ? `${serviceId}-err` : undefined}
                  className={`${styles.control} ${styles.selectControl}`}
                >
                  <option value="">Select a service…</option>
                  {serviceOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </Select>
                {visibleError('service') && (
                  <p id={`${serviceId}-err`} className={styles.errorText} role="alert">
                    {visibleError('service')}
                  </p>
                )}
              </div>

              <div className={styles.field}>
                <Label htmlFor={timelineId} className={styles.label}>
                  When are you looking to start? <span className={styles.opt}>(optional)</span>
                </Label>
                <Select
                  id={timelineId}
                  name="timeline"
                  value={values.timeline}
                  onChange={(e) => setValues((v) => ({ ...v, timeline: e.target.value }))}
                  className={`${styles.control} ${styles.selectControl}`}
                >
                  {TIMELINE_OPTIONS.map((opt) => (
                    <option key={opt.value || 'empty'} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </Select>
              </div>
            </div>

            {/* Row 4: Additional Details */}
            <div className={styles.field}>
              <Label htmlFor={detailsId} className={styles.label}>
                Additional details <span className={styles.opt}>(optional)</span>
              </Label>
              <Textarea
                id={detailsId}
                name="details"
                rows={3}
                placeholder="Tell me about your business, current stage, goals, or share website/social links…"
                value={values.details}
                onChange={(e) => setValues((v) => ({ ...v, details: e.target.value }))}
                className={`${styles.control} ${styles.textareaControl}`}
              />
            </div>

            {/* Honeypot field hidden from human users and screen readers */}
            <div style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }} aria-hidden="true">
              <label htmlFor={`${uid}-website`}>Company website</label>
              <input
                id={`${uid}-website`}
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={values.botcheck}
                onChange={(e) => setValues((v) => ({ ...v, botcheck: e.target.value }))}
              />
            </div>

            {/* Honest unconfigured endpoint / network error state */}
            {status === 'unconfigured' && (
              <div className={styles.banner} role="alert">
                <p className={styles.bannerTitle}>Email service not configured yet</p>
                <p className={styles.bannerBody}>
                  Your brief passed validation, but the EmailJS environment variables (<code>NEXT_PUBLIC_EMAILJS_SERVICE_ID</code>, <code>NEXT_PUBLIC_EMAILJS_TEMPLATE_ID</code>, <code>NEXT_PUBLIC_EMAILJS_PUBLIC_KEY</code>) are not configured on this build — nothing was sent automatically. Choose how to send your pre-filled brief right now:
                </p>
                <div className={styles.handoffActions}>
                  <a href={fallbackMailtoHref} className={styles.secondaryBtn}>
                    Open in Email ↗
                  </a>
                  <a
                    href={fallbackWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.secondaryBtn}
                  >
                    Send on WhatsApp ↗
                  </a>
                  <button type="button" className={styles.secondaryBtn} onClick={handleCopyBrief}>
                    {copied ? 'Copied brief ✓' : 'Copy brief'}
                  </button>
                </div>
              </div>
            )}

            {status === 'error' && (
              <div className={`${styles.banner} ${styles.bannerError}`} role="alert">
                <p className={styles.bannerTitle}>Submission failed</p>
                <p className={styles.bannerBody}>{errorMessage}</p>
                <div className={styles.handoffActions}>
                  <a href={fallbackMailtoHref} className={styles.secondaryBtn}>
                    Send via Email instead ↗
                  </a>
                  <a
                    href={fallbackWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.secondaryBtn}
                  >
                    Send on WhatsApp ↗
                  </a>
                </div>
              </div>
            )}

            {/* Submit Row */}
            <div className={styles.footerRow}>
              <p className={styles.footerNote}>
                Prefer direct reach?{' '}
                <a href={`mailto:${site.email.address}`} style={{ color: '#f6f4ef', textDecoration: 'underline' }}>
                  {site.email.address}
                </a>
              </p>

              <button type="submit" className={styles.submitBtn} disabled={status === 'submitting'}>
                {status === 'submitting' ? (
                  <>
                    <span className={styles.spinner} aria-hidden="true" />
                    <span>Submitting…</span>
                  </>
                ) : (
                  <>
                    <span>Book Strategy Session</span>
                    <span className={styles.submitArrow} aria-hidden="true">→</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
