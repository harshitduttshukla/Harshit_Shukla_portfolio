import "./globals.css";
import "./pages.css";
import "@/lib/ui-generation.css";
import "@/lib/text-image-generation.css";
import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { LinkClickTracker } from "@/components/analytics/LinkClickTracker";
import { Navbar } from "@/components/layout/Navbar";
import { IconSprite } from "@/components/ui/SpriteIcon";
import { UIEnhancements } from "@/components/ui/UIEnhancements";
import { JsonLd } from "@/components/seo/JsonLd";
import { personSchema, websiteSchema } from "@/lib/seo";
import { SITE_URL, site } from "@/lib/site";

const title = "Harshit Shukla | Freelance Full-Stack Developer in India";
const description =
  "Hire Harshit Shukla for custom websites, Next.js apps, SaaS products, AI integrations and technical SEO. Remote projects worldwide.";

const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION;
const gaId = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s" },
  description,
  alternates: { canonical: SITE_URL },
  authors: [{ name: site.name, url: SITE_URL }],
  creator: site.name,
  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: site.name,
    type: "website",
    locale: "en_IN",
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: `${site.name} — ${site.shortTitle}` }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: site.twitter,
    images: [site.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  ...(gscVerification ? { verification: { google: gscVerification } } : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="llms-txt" href="/llms.txt" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs.txt" />
        {gaId ? (
          <>
            <link rel="preconnect" href="https://www.googletagmanager.com" />
            <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
          </>
        ) : null}
      </head>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
        <a className="skip-link" href="#main-content">Skip to content</a>
        <IconSprite />
        <Navbar />
        <div id="main-content">{children}</div>
        <UIEnhancements />
        <JsonLd data={[personSchema, websiteSchema]} />
        {gaId ? <LinkClickTracker /> : null}
      </body>
      {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
    </html>
  );
}
