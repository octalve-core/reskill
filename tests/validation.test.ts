import { test } from "node:test";
import assert from "node:assert/strict";
import { validateSubmission } from "../src/lib/validation.ts";
import { programmes, states } from "../src/lib/programmes.ts";
const registration = {
  name: "Sample Person",
  email: " TEST@EXAMPLE.COM ",
  phone: "+234 800 000 0000",
  state: "FCT",
  programme: "digital-literacy",
  beneficiaryType: "Graduate",
  consent: true,
  website: "",
};
test("valid registration is normalized", () => {
  const result = validateSubmission(registration, "registration");
  assert.equal(result.ok, true);
  if (result.ok) assert.equal(result.data.email, "test@example.com");
});
test("invalid consent and honeypot rejected", () => {
  assert.equal(
    validateSubmission({ ...registration, consent: false }, "registration").ok,
    false,
  );
  assert.equal(
    validateSubmission({ ...registration, website: "spam" }, "registration").ok,
    false,
  );
});
test("unknown programmes and states rejected", () => {
  assert.equal(
    validateSubmission(
      { ...registration, programme: "invented" },
      "registration",
    ).ok,
    false,
  );
  assert.equal(
    validateSubmission({ ...registration, state: "X" }, "registration").ok,
    false,
  );
});
test("malformed fields rejected", () => {
  for (const patch of [
    { name: " " },
    { email: "not-an-email" },
    { phone: "abc" },
    { phone: "11111111111111111111" },
    { name: "x".repeat(121) },
  ])
    assert.equal(
      validateSubmission({ ...registration, ...patch }, "registration").ok,
      false,
    );
  assert.equal(validateSubmission(null, "registration").ok, false);
});
test("partnership form accepted only with valid area and message", () => {
  const enquiry = {
    ...registration,
    organisation: "Example Organisation",
    area: "Funding and sponsorship",
    message: "We are interested in supporting training.",
  };
  assert.equal(validateSubmission(enquiry, "partnership").ok, true);
  assert.equal(
    validateSubmission({ ...enquiry, message: "hi" }, "partnership").ok,
    false,
  );
  assert.equal(
    validateSubmission({ ...enquiry, area: "invalid" }, "partnership").ok,
    false,
  );
});
test("programme and location data are complete", () => {
  assert.equal(programmes.length, 8);
  assert.equal(new Set(programmes.map((p) => p.slug)).size, 8);
  assert.equal(states.length, 37);
});
