import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { LocaleProvider } from "@/components/LocaleProvider";
import { getSiteSearchIndex } from "@/lib/search";
import { SITE } from "@/lib/site";
import { LOCALES, getLocaleMeta, isLocale, type Locale } from "@/lib/i18n/locales";
import { MESSAGES } from "@/lib/i18n/messages";
import { buildAlternates } from "@/lib/i18n/routing";

export function generateStaticParams() {
  return LOCALES.map((l) => ({ locale: l.code }));
}

function googleFontHref(locale: Locale): string | null {
  switch (locale) {
    case "zh-CN":
      return "https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;600;700&display=swap";
    case "zh-HK":
    case "zh-TW":
      return "https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@400;600;700&display=swap";
    case "ja":
      return "https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@400;600;700&display=swap";
    case "ko":
      return "https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;600;700&display=swap";
    case "ar":
      return "https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;600;700&display=swap";
    default:
      return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const m = MESSAGES[locale];
  const brand = m.ui.brand;
  const description = m.footer.tagline;
  return {
    metadataBase: new URL(SITE.url),
    title: {
      default: brand,
      template: `%s · ${brand}`,
    },
    description,
    authors: [{ name: SITE.author }],
    alternates: buildAlternates(locale, "/"),
    openGraph: {
      title: brand,
      description,
      type: "website",
      locale: locale.replace("-", "_"),
      siteName: brand,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const meta = getLocaleMeta(locale);
  const searchDocs = getSiteSearchIndex(locale);
  const fontUrl = googleFontHref(locale);

  return (
    <html lang={meta.htmlLang} dir={meta.dir} data-locale={locale}>
      <head>
        {fontUrl && (
          <>
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            <link href={fontUrl} rel="stylesheet" />
          </>
        )}
      </head>
      <body>
        <LocaleProvider initialLocale={locale}>
          <SiteHeader searchDocs={searchDocs} />
          <main>{children}</main>
          <SiteFooter />
        </LocaleProvider>
      </body>
    </html>
  );
}
