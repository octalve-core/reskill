import { test } from "node:test";
import assert from "node:assert/strict";
import {
  mkdtemp,
  mkdir,
  readdir,
  rm,
  symlink,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  parsePartnerLogos,
  versionPartnerLogo,
} from "../src/lib/partner-logos.ts";

test("partner discovery accepts only visible, supported regular image files, in natural order", async (t) => {
  const folder = await mkdtemp(join(tmpdir(), "partner-logos-"));
  t.after(() => rm(folder, { recursive: true, force: true }));
  await Promise.all(
    [
      "10-Last Organisation.PNG",
      "2-JAC_Group.svg",
      "01-First & Co.webp",
      "03-Acme #1.jpeg",
      ".hidden.png",
      "README.md",
      ".gitkeep",
      "04-Other.avif",
      "05-Test%Logo.jpg",
      "script.js",
    ].map((name) => writeFile(join(folder, name), "")),
  );
  await mkdir(join(folder, "not-a-file.png"));
  await symlink(join(folder, "2-JAC_Group.svg"), join(folder, "link.svg"));
  assert.deepEqual(
    parsePartnerLogos(await readdir(folder, { withFileTypes: true })).map(
      ({ src, name, isSvg }) => [src, name, isSvg],
    ),
    [
      ["/images/partners/01-First%20%26%20Co.webp", "First & Co", false],
      ["/images/partners/2-JAC_Group.svg", "JAC Group", true],
      ["/images/partners/03-Acme%20%231.jpeg", "Acme #1", false],
      ["/images/partners/04-Other.avif", "Other", false],
      ["/images/partners/05-Test%25Logo.jpg", "Test%Logo", false],
      [
        "/images/partners/10-Last%20Organisation.PNG",
        "Last Organisation",
        false,
      ],
    ],
  );
});

test("an empty directory or Git placeholder contains no partners", () => {
  assert.deepEqual(parsePartnerLogos([]), []);
  assert.deepEqual(
    parsePartnerLogos([{ name: ".gitkeep", isFile: () => true }]),
    [],
  );
});

test("logo replacements receive content-based cache keys while unchanged files keep their URL", () => {
  const logo = {
    src: "/images/partners/Partner.webp",
    name: "Partner",
    isSvg: false,
  };
  const first = versionPartnerLogo(logo, Buffer.from("original"));
  const same = versionPartnerLogo(logo, Buffer.from("original"));
  const replaced = versionPartnerLogo(logo, Buffer.from("revised"));
  assert.match(first.src, /\?v=[a-f0-9]{16}$/);
  assert.equal(first.src, same.src);
  assert.notEqual(first.src, replaced.src);
  assert.equal(first.name, "Partner");
});
