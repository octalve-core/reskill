"use client";
import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, CheckCircle2, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  beneficiaryTypes,
  partnershipAreas,
  programmes,
  states,
} from "@/lib/programmes";
const inputClass =
  "mt-2 w-full rounded-lg border border-stone-300 bg-white px-4 py-3 text-base font-normal text-ink placeholder:text-stone-400 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand";
function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block text-sm font-semibold text-forest">
      {label}
      {children}
    </label>
  );
}
function TextField({
  name,
  label,
  type = "text",
  maxLength,
  placeholder,
  autoComplete,
}: {
  name: string;
  label: string;
  type?: string;
  maxLength: number;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <Field label={label}>
      <input
        name={name}
        type={type}
        required
        maxLength={maxLength}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={inputClass}
      />
    </Field>
  );
}
function SelectField({
  name,
  label,
  children,
  defaultValue = "",
}: {
  name: string;
  label: string;
  children: ReactNode;
  defaultValue?: string;
}) {
  return (
    <Field label={label}>
      <select
        name={name}
        required
        defaultValue={defaultValue}
        className={inputClass}
      >
        <option value="" disabled>
          Choose an option
        </option>
        {children}
      </select>
    </Field>
  );
}
export function SubmissionForm({
  kind,
  enabled,
  initialProgramme,
}: {
  kind: "registration" | "partnership";
  enabled: boolean;
  initialProgramme?: string;
}) {
  const registration = kind === "registration";
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || !enabled) return;
    setError("");
    setPending(true);
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const payload = { ...data, consent: data.consent === "on" };
    try {
      const res = await fetch(
        registration ? "/api/register" : "/api/partnership",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      const result: unknown = await res.json();
      const message =
        result &&
        typeof result === "object" &&
        "message" in result &&
        typeof result.message === "string"
          ? result.message
          : "Something went wrong. Please try again.";
      if (res.ok) setSuccess(message);
      else setError(message);
    } catch {
      setError(
        "Connection interrupted. Your details remain here. Please try again.",
      );
    } finally {
      setPending(false);
    }
  }
  if (success)
    return (
      <div
        role="status"
        className="rounded-2xl border border-brand/25 bg-cream p-8"
      >
        <CheckCircle2 size={40} className="text-brand" />
        <h2 className="mt-4 text-2xl font-bold text-forest">Thank you!</h2>
        <p className="mt-3 leading-7 text-stone-700">{success}</p>
        <Link
          href="/programmes"
          className="mt-6 inline-flex items-center gap-2 font-semibold text-brand hover:underline"
        >
          Explore programmes <ArrowRight size={16} />
        </Link>
      </div>
    );
  return (
    <form
      onSubmit={submit}
      className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-8"
    >
      <h2 className="text-2xl font-bold tracking-tight text-forest">
        {registration ? "Your details" : "Partnership details"}
      </h2>
      <p className="mt-2 text-sm leading-6 text-stone-600">
        All fields are required. Please provide accurate contact information.
      </p>
      {!enabled && (
        <p
          role="status"
          className="mt-5 rounded-lg border border-orange-200 bg-orange-50 p-4 text-sm leading-6 text-orange-950"
        >
          Online submissions are not available yet. Contact the team for
          assistance while we prepare registration.
        </p>
      )}
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <TextField
          name="name"
          label="Full name"
          maxLength={120}
          placeholder="Your full name"
          autoComplete="name"
        />
        <TextField
          name="email"
          label="Email address"
          type="email"
          maxLength={254}
          placeholder="you@example.com"
          autoComplete="email"
        />
        <TextField
          name="phone"
          label="Phone number"
          type="tel"
          maxLength={25}
          placeholder="080 0000 0000"
          autoComplete="tel"
        />
        {registration ? (
          <>
            <SelectField name="state" label="State / FCT">
              {states.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </SelectField>
            <SelectField
              name="programme"
              label="Training pathway"
              defaultValue={initialProgramme}
            >
              {programmes.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.title}
                </option>
              ))}
            </SelectField>
            <SelectField
              name="beneficiaryType"
              label="Which best describes you?"
            >
              {beneficiaryTypes.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </SelectField>
          </>
        ) : (
          <>
            <TextField
              name="organisation"
              label="Organisation / individual"
              maxLength={150}
              autoComplete="organization"
            />
            <div className="sm:col-span-2">
              <SelectField name="area" label="Area of partnership">
                {partnershipAreas.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </SelectField>
            </div>
            <div className="sm:col-span-2">
              <Field label="Tell us how you'd like to partner">
                <textarea
                  name="message"
                  required
                  minLength={10}
                  maxLength={2000}
                  rows={5}
                  className={inputClass}
                  placeholder="Briefly describe your proposed collaboration. Please do not include sensitive personal information."
                />
              </Field>
            </div>
          </>
        )}
      </div>
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
      >
        <label>
          Leave empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="mt-6 flex items-start gap-3 text-sm leading-6 text-stone-700">
        <input
          name="consent"
          type="checkbox"
          required
          className="mt-1 size-4 shrink-0 accent-brand"
        />
        <span>
          I have read the{" "}
          <Link
            href="/privacy"
            target="_blank"
            rel="noopener"
            className="font-semibold text-brand underline"
          >
            privacy notice
          </Link>{" "}
          and agree to be contacted about my{" "}
          {registration ? "training interest" : "partnership enquiry"}.
        </span>
      </label>
      {error && (
        <p
          role="alert"
          className="mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-900"
        >
          {error}
        </p>
      )}
      <Button
        type="submit"
        disabled={pending || !enabled}
        className="mt-6 w-full sm:w-auto"
      >
        {pending ? (
          <>
            <LoaderCircle size={17} className="animate-spin" />
            Submitting…
          </>
        ) : (
          <>
            {registration ? "Submit interest" : "Send enquiry"}{" "}
            <ArrowRight size={17} />
          </>
        )}
      </Button>
    </form>
  );
}
