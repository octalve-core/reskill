import type { Dirent } from "node:fs";
import { readFile, readdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import { extname, join } from "node:path";

export type PartnerLogo = {
  readonly src: string;
  readonly name: string;
  readonly isSvg: boolean;
};

const publicPrefix = "/images/partners/";
const extensions = new Set([".png", ".webp", ".jpg", ".jpeg", ".avif", ".svg"]);
const order = new Intl.Collator("en", { numeric: true, sensitivity: "base" });

function partnerName(filename: string): string {
  const stem = filename.slice(0, -extname(filename).length);
  return stem
    .replace(/^\d+[\s._-]+/, "")
    .replace(/[-_]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

export function parsePartnerLogos(
  files: readonly Pick<Dirent, "name" | "isFile">[],
): PartnerLogo[] {
  return files
    .filter(
      (file) =>
        file.isFile() &&
        !file.name.startsWith(".") &&
        extensions.has(extname(file.name).toLowerCase()) &&
        partnerName(file.name).length > 0,
    )
    .sort(
      (a, b) =>
        order.compare(a.name, b.name) || a.name.localeCompare(b.name, "en"),
    )
    .map(({ name }) => ({
      src: `${publicPrefix}${encodeURIComponent(name)}`,
      name: partnerName(name),
      isSvg: extname(name).toLowerCase() === ".svg",
    }));
}

export function versionPartnerLogo(
  logo: PartnerLogo,
  content: Uint8Array,
): PartnerLogo {
  // Next's image cache is URL-keyed; a changed file gets a fresh URL even
  // if its name stays the same on GitHub.
  const version = createHash("sha256")
    .update(content)
    .digest("hex")
    .slice(0, 16);
  return { ...logo, src: `${logo.src}?v=${version}` };
}

/**
 * The path is statically scoped for Next.js file tracing. Both consuming
 * routes are prerendered, so a Git upload appears in the next deployment.
 */
export async function readPartnerLogos(): Promise<PartnerLogo[]> {
  let files;
  try {
    files = await readdir(join(process.cwd(), "public", "images", "partners"), {
      withFileTypes: true,
    });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }

  return Promise.all(
    parsePartnerLogos(files).map(async (logo) => {
      const filename = decodeURIComponent(logo.src.slice(publicPrefix.length));
      const content = await readFile(
        join(process.cwd(), "public", "images", "partners", filename),
      );
      return versionPartnerLogo(logo, content);
    }),
  );
}
