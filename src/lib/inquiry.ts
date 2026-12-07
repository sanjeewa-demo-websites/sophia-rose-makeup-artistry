import { services } from "@/content/home";

export const inquiryServices = [...services.map(({ id, name }) => ({ id, name })), { id: "other", name: "Other / not sure" }] as const;

export type InquiryDraft = {
  name: string;
  email: string;
  service: string;
  date: string;
  location: string;
  partySize: string;
  message: string;
};
export type InquiryField = keyof InquiryDraft;
export type InquiryErrors = Partial<Record<InquiryField, string>>;

export const emptyInquiry: InquiryDraft = { name: "", email: "", service: "", date: "", location: "", partySize: "", message: "" };
export const inquiryLimits = { name: 100, email: 200, location: 200, message: 1000 } as const;

export const inquiryLabels: Record<InquiryField, string> = {
  name: "Your name", email: "Email address", service: "Service", date: "Event date",
  location: "Event location", partySize: "People needing makeup", message: "Tell me a little more",
};

export function localDateKey(date = new Date()): string {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}

export function normalizeInquiry(draft: InquiryDraft): InquiryDraft {
  return { name: draft.name.trim(), email: draft.email.trim(), service: draft.service.trim(), date: draft.date.trim(), location: draft.location.trim(), partySize: draft.partySize.trim(), message: draft.message.trim() };
}

/** Shared validation boundary; future delivery must independently revalidate on the server. */
export function validateInquiry(draft: InquiryDraft, today = localDateKey()): InquiryErrors {
  const value = normalizeInquiry(draft);
  const errors: InquiryErrors = {};
  if (!value.name) errors.name = "Enter a name.";
  else if (value.name.length > inquiryLimits.name) errors.name = "Use 100 characters or fewer.";
  if (!value.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email)) errors.email = "Enter a valid email address, such as alex@example.com.";
  else if (value.email.length > inquiryLimits.email) errors.email = "Use 200 characters or fewer.";
  if (!inquiryServices.some(service => service.id === value.service)) errors.service = "Choose a makeup service.";
  if (value.date) {
    const parsed = new Date(`${value.date}T00:00:00Z`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value.date) || Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value.date) errors.date = "Enter a valid date.";
    else if (value.date < today) errors.date = "Choose today or a future date.";
  }
  if (value.location.length > inquiryLimits.location) errors.location = "Use 200 characters or fewer.";
  if (value.partySize && (!/^\d+$/.test(value.partySize) || !Number.isSafeInteger(Number(value.partySize)) || Number(value.partySize) < 1)) errors.partySize = "Enter a whole number of at least 1.";
  if (value.message.length > inquiryLimits.message) errors.message = "Use 1,000 characters or fewer.";
  return errors;
}
