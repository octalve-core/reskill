import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { site, siteOrigin } from "@/lib/site";
import "./globals.css";
const origin = siteOrigin();
export const metadata: Metadata = {
  ...(origin ? { metadataBase: new URL(origin) } : {}),
  title: {
    default: "Re-Skill Nigeria | Learn. Innovate. Lead.",
    template: "%s | Re-Skill Nigeria",
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: site.name,
    title: site.name,
    description: site.description,
    ...(origin
      ? {
          url: origin,
          images: [
            {
              url: "/images/hero.webp",
              width: 1200,
              height: 800,
              alt: "Illustrative skills training scene",
            },
          ],
        }
      : {}),
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/images/logo.webp" },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG">
      <body className="bg-white font-sans text-ink antialiased selection:bg-lime selection:text-forest">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:p-3 focus:text-forest"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="min-h-[60vh]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
