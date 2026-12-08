import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import GalleryLightbox from "@/components/GalleryLightbox";

export const metadata: Metadata = {
  title: { default: "Vision Tech International | ICT & Telecommunications", template: "%s | Vision Tech International" },
  description: "Engineering a connected, intelligent and sustainable digital future. ICT, IoT, telecommunications and software engineering solutions across Africa.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://visiontechinternational.co.za"),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>
    <SiteHeader />{children}<SiteFooter /><GalleryLightbox />
    <Script src="/assets/js/jquery.min.js" strategy="afterInteractive" />
    <Script src="/assets/js/jquery-migrate-3.0.1.min.js" strategy="afterInteractive" />
    <Script src="/assets/js/popper.min.js" strategy="afterInteractive" />
    <Script src="/assets/js/bootstrap.min.js" strategy="afterInteractive" />
    <Script src="/assets/js/jquery.easing.1.3.js" strategy="afterInteractive" />
    <Script src="/assets/js/jquery.waypoints.min.js" strategy="afterInteractive" />
    <Script src="/assets/js/jquery.stellar.min.js" strategy="afterInteractive" />
    <Script src="/assets/js/owl.carousel.min.js" strategy="afterInteractive" />
    <Script src="/assets/js/jquery.magnific-popup.min.js" strategy="afterInteractive" />
    <Script src="/assets/js/jquery.animateNumber.min.js" strategy="afterInteractive" />
    <Script src="/assets/js/scrollax.min.js" strategy="afterInteractive" />
    <Script src="/assets/js/main.js" strategy="afterInteractive" />
  </body></html>;
}
