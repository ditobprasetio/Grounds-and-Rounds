import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  DM_Sans,
  Space_Mono,
} from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { PageEnter } from "@/components/motion/PageEnter";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Preloader } from "@/components/preloader/Preloader";
import { getSiteContent } from "@/lib/content";
import { siteUrl } from "@/lib/site";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
  weight: "variable",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: "variable",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
  weight: ["400", "700"],
});

const site = getSiteContent();
const ogImage = site.seo.ogImage;

const heroHoldScript = `(function(){try{var root=document.documentElement;var reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(reduced)return;var seen=false;try{seen=window.sessionStorage.getItem("gr-preloader-seen")==="1";}catch(e){}if(seen)return;root.dataset.heroHold="true";root.dataset.bootCover="true";var cleanup=function(){delete root.dataset.heroHold;delete root.dataset.bootCover;};var check=window.setTimeout(function(){if(!document.querySelector(".preloader")){cleanup();}},3000);var fail=window.setTimeout(cleanup,6500);window.addEventListener("site:preloader-done",function(){window.clearTimeout(check);},{once:true});}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.brand.name} — ${site.brand.tagline}`,
    template: "%s",
  },
  description: site.brand.description,
  applicationName: site.brand.name,
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: site.brand.name,
    title: `${site.brand.name} — ${site.brand.tagline}`,
    description: site.brand.description,
    images: [
      {
        url: ogImage.src,
        width: ogImage.width,
        height: ogImage.height,
        alt: ogImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.brand.name} — ${site.brand.tagline}`,
    description: site.brand.description,
    images: [ogImage.src],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f2df",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="id"
      className={`${bricolage.variable} ${dmSans.variable} ${spaceMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: heroHoldScript }} />
        <SiteHeader />
        <PageEnter>{children}</PageEnter>
        <SiteFooter />
        <ScrollReveal />
        <Preloader brandName={site.brand.name} />
      </body>
    </html>
  );
}
