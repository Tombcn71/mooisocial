import type { Metadata } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { ClerkProvider } from "@clerk/nextjs";
import { enUS, esES } from "@clerk/localizations";
import { Review } from "@/components/review";
import { clerkIsConfigured } from "@/lib/clerk";
import { dictionaries, isLocale, locales } from "@/lib/i18n";
import "../globals.css";

const sans = Plus_Jakarta_Sans({ variable: "--font-sans", subsets: ["latin"] });
const heading = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });

const clerkLanguages = { es: esES, en: enUS };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const meta = dictionaries[lang].meta;
  const images = [{ url: `/og-${lang}.png`, width: 1200, height: 630 }];

  // Dit toont WhatsApp, LinkedIn en dergelijke boven een gedeelde link.
  return {
    ...meta,
    openGraph: { ...meta, images, siteName: "mooisocial", type: "website", locale: lang === "es" ? "es_ES" : "en_GB" },
    twitter: { card: "summary_large_image", ...meta, images },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={lang} className={`${sans.variable} ${heading.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col pb-24">
        <Review />
        {clerkIsConfigured ? (
          <ClerkProvider localization={clerkLanguages[lang]}>{children}</ClerkProvider>
        ) : (
          children
        )}
      </body>
    </html>
  );
}
