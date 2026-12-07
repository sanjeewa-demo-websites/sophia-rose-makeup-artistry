"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { Arrow } from "@/components/ui/arrow";
import { emptyInquiry, inquiryLabels, inquiryLimits, inquiryServices, normalizeInquiry, validateInquiry, type InquiryDraft, type InquiryErrors, type InquiryField } from "@/lib/inquiry";
import styles from "./contact.module.css";

const subscribe = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

function Field({ field, errors, optional = false, wide = false, children }: { field: InquiryField; errors: InquiryErrors; optional?: boolean; wide?: boolean; children: ReactNode }) {
  return <div className={wide ? styles.fieldWide : styles.field}>
    <label htmlFor={`booking-${field}`}>{inquiryLabels[field]}{optional ? <span> (optional)</span> : <span aria-hidden="true" className={styles.required}> *</span>}</label>
    {children}
    {errors[field] && <p className={styles.fieldError} id={`booking-${field}-error`}>{errors[field]}</p>}
  </div>;
}

export function InquiryForm() {
  const hydrated = useSyncExternalStore(subscribe, clientReady, serverReady);
  const [draft, setDraft] = useState<InquiryDraft>({ ...emptyInquiry });
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [review, setReview] = useState<InquiryDraft | null>(null);
  const reviewHeading = useRef<HTMLHeadingElement>(null);
  const errorSummary = useRef<HTMLDivElement>(null);
  const focusErrors = useRef(false);
  const dateField = useRef<HTMLInputElement>(null);
  const editFocus = useRef(false);
  const firstField = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (review) reviewHeading.current?.focus();
    else if (editFocus.current) { firstField.current?.focus(); editFocus.current = false; }
  }, [review]);

  useEffect(() => {
    if (focusErrors.current) { errorSummary.current?.focus(); focusErrors.current = false; }
  }, [errors]);

  function update(field: InquiryField, value: string) {
    const next = { ...draft, [field]: value };
    setDraft(next);
    if (errors[field] && !validateInquiry(next)[field]) setErrors(previous => {
      const updated = { ...previous };
      delete updated[field];
      return updated;
    });
  }

  function preview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!hydrated) return;
    const normalized = normalizeInquiry(draft);
    const nextErrors = validateInquiry(normalized);
    if (dateField.current?.validity.badInput) nextErrors.date = "Enter a valid date.";
    focusErrors.current = Object.keys(nextErrors).length > 0;
    setErrors(nextErrors);
    if (focusErrors.current) return;
    setDraft(normalized);
    setReview(normalized);
  }

  function resume(clear: boolean) {
    if (clear) setDraft({ ...emptyInquiry });
    setErrors({});
    editFocus.current = true;
    setReview(null);
  }

  function control(field: InquiryField) {
    return { id: `booking-${field}`, value: draft[field], "aria-invalid": errors[field] ? true : undefined, "aria-describedby": errors[field] ? `booking-${field}-error` : undefined };
  }

  const entries = review ? [
    ["Name", review.name], ["Email", review.email],
    ["Service", inquiryServices.find(service => service.id === review.service)?.name ?? ""],
    ["Event date", review.date || "Not specified"], ["Event location", review.location || "Not specified"],
    ["People needing makeup", review.partySize || "Not specified"], ["Additional details", review.message || "Not specified"],
  ] : [];

  return (
    <div className={styles.formPanel} id="booking-inquiry">
      <div className={styles.formTop}><span>THE INQUIRY</span><span>{review ? "02 / REVIEW" : "01 / YOUR DETAILS"}</span></div>
      {review ? <section className={styles.review} aria-labelledby="review-heading">
        <div className={styles.reviewMark} aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m5 12 5 5L19 7" strokeLinecap="round" strokeLinejoin="round"/></svg></div>
        <h2 id="review-heading" ref={reviewHeading} tabIndex={-1}>Your inquiry <em>preview.</em></h2>
        <p className={styles.reviewNote}>Your sample details are ready for review. Nothing has been sent or saved, and no booking has been made.</p>
        <dl className={styles.reviewList}>{entries.map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        <div className={styles.reviewActions}><button className="primary-link" type="button" onClick={() => resume(false)}>Edit details <Arrow /></button><button className={styles.secondaryButton} type="button" onClick={() => resume(true)}>Clear and start again</button></div>
      </section> : <>
        <h2 id="booking-heading">Let&apos;s begin <em>here.</em></h2>
        <p id="booking-disclaimer" className={styles.demoNote}>Demo only — please use sample details. This form does not send, save or reserve anything.</p>
        <p className={styles.formHint}>Fields marked * are required.</p>
        <form aria-labelledby="booking-heading" aria-describedby="booking-disclaimer" autoComplete="off" noValidate onSubmit={preview}>
          {!hydrated && <p className={styles.demoNote}>Enable JavaScript to use the local inquiry preview.</p>}
          {!!Object.keys(errors).length && <div className={styles.errorSummary} ref={errorSummary} tabIndex={-1} role="alert"><p>Please review the following details:</p><ul>{(Object.keys(errors) as InquiryField[]).map(field => <li key={field}><a href={`#booking-${field}`} onClick={event => { event.preventDefault(); document.getElementById(`booking-${field}`)?.focus(); }}>{inquiryLabels[field]}: {errors[field]}</a></li>)}</ul></div>}
          {/* No name/action or transport: even an unhydrated form cannot encode details into a request. */}
          <fieldset disabled={!hydrated} className={styles.fieldset}>
            <legend>About you</legend>
            <div className={styles.fields}>
              <Field field="name" errors={errors}><input {...control("name")} ref={firstField} type="text" required placeholder="e.g. Alex Taylor" maxLength={inquiryLimits.name} onChange={e => update("name",e.target.value)}/></Field>
              <Field field="email" errors={errors}><input {...control("email")} type="email" required placeholder="alex@example.com" maxLength={inquiryLimits.email} onChange={e => update("email",e.target.value)}/></Field>
            </div>
          </fieldset>
          <fieldset disabled={!hydrated} className={styles.fieldset}>
            <legend>Your occasion</legend>
            <div className={styles.fields}>
              <Field field="service" errors={errors}><select {...control("service")} required onChange={e => update("service",e.target.value)}><option value="" disabled>Select a service</option>{inquiryServices.map(service => <option value={service.id} key={service.id}>{service.name}</option>)}</select></Field>
              <Field field="date" errors={errors} optional><input {...control("date")} ref={dateField} type="date" onChange={e => update("date",e.target.value)}/></Field>
              <Field field="location" errors={errors} optional><input {...control("location")} type="text" placeholder="City or venue" maxLength={inquiryLimits.location} onChange={e => update("location",e.target.value)}/></Field>
              <Field field="partySize" errors={errors} optional><input {...control("partySize")} type="text" inputMode="numeric" maxLength={16} placeholder="e.g. 1" onChange={e => update("partySize",e.target.value)}/></Field>
              <Field field="message" errors={errors} optional wide><textarea {...control("message")} rows={4} placeholder="Your occasion, ideas and the look you have in mind..." maxLength={inquiryLimits.message} onChange={e => update("message",e.target.value)}/><small className={styles.messageCount}>{draft.message.length} / {inquiryLimits.message}</small></Field>
            </div>
          </fieldset>
          <button type="submit" disabled={!hydrated} className={`primary-link ${styles.submit}`}>Preview inquiry <Arrow diagonal /></button>
          <p className={styles.formHint}>A preview is not a confirmed booking or payment.</p>
        </form>
      </>}
    </div>
  );
}
