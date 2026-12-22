import {
  beneficiaryTypes,
  partnershipAreas,
  programmes,
  states,
} from "./programmes.ts";
export type RegistrationInput = {
  kind: "registration";
  name: string;
  email: string;
  phone: string;
  state: string;
  programme: string;
  beneficiaryType: string;
  consent: true;
};
export type EnquiryInput = {
  kind: "partnership";
  name: string;
  email: string;
  phone: string;
  organisation: string;
  area: string;
  message: string;
  consent: true;
};
export type Submission = RegistrationInput | EnquiryInput;
export type ValidationResult =
  | { ok: true; data: Submission }
  | { ok: false; error: string };
function clean(value: unknown, min: number, max: number): string | null {
  if (typeof value !== "string") return null;
  const text = value.trim();
  return text.length >= min &&
    text.length <= max &&
    !/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(text)
    ? text
    : null;
}
function oneOf(value: unknown, options: readonly string[]): value is string {
  return typeof value === "string" && options.includes(value);
}
export function validateSubmission(
  raw: unknown,
  kind: Submission["kind"],
): ValidationResult {
  const invalid = (error: string): ValidationResult => ({ ok: false, error });
  if (!raw || typeof raw !== "object" || Array.isArray(raw))
    return invalid("Please check your submission.");
  const obj = raw as Record<string, unknown>;
  if (obj.website !== undefined && obj.website !== "")
    return invalid("Please check your submission.");
  if (obj.consent !== true)
    return invalid("Please acknowledge the privacy notice.");
  const name = clean(obj.name, 2, 120),
    email = clean(obj.email, 5, 254)?.toLowerCase(),
    phone = clean(obj.phone, 7, 25);
  if (
    !name ||
    !email ||
    !/^\S+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !phone ||
    !/^\+?[\d ()-]{7,25}$/.test(phone) ||
    phone.replace(/\D/g, "").length < 7 ||
    phone.replace(/\D/g, "").length > 15
  )
    return invalid("Enter a valid name, email address and phone number.");
  if (kind === "registration") {
    if (
      !oneOf(obj.state, states) ||
      !oneOf(
        obj.programme,
        programmes.map((p) => p.slug),
      ) ||
      !oneOf(obj.beneficiaryType, beneficiaryTypes)
    )
      return invalid(
        "Choose a valid state, training pathway and beneficiary category.",
      );
    return {
      ok: true,
      data: {
        kind,
        name,
        email,
        phone,
        state: obj.state,
        programme: obj.programme,
        beneficiaryType: obj.beneficiaryType,
        consent: true,
      },
    };
  }
  const organisation = clean(obj.organisation, 2, 150),
    message = clean(obj.message, 10, 2000);
  if (!organisation || !message || !oneOf(obj.area, partnershipAreas))
    return invalid(
      "Enter your organisation, partnership area and a message of at least 10 characters.",
    );
  return {
    ok: true,
    data: {
      kind,
      name,
      email,
      phone,
      organisation,
      area: obj.area,
      message,
      consent: true,
    },
  };
}
