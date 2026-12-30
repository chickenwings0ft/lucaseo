import type { Metadata } from "next";
import Script from "next/script";
import { Archivo, DM_Sans } from "next/font/google";
import "./globals.css";
import "./kit.css";
import QuotePopup from "./components/QuotePopup";
import CookieBanner from "./components/CookieBanner";

// Display face: Archivo, variable in weight and width (the "wdth" axis drives the expanded headlines).
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Lucaseo — Digital Marketing Agency Gold Coast | SEO, Ads, Web & AI",
  description:
    "Gold Coast digital marketing agency. SEO, Google Ads, social media, web design and AI automation that gets your business found, chosen and growing.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${archivo.variable} ${dmSans.variable}`}>
      <head>
        <link rel="canonical" href="https://lucaseo.com" />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-T8MSE1KS11"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-T8MSE1KS11');
          `}
        </Script>
        <Script id="clarity-init" strategy="afterInteractive">
          {`
            // The booking demo promises that nothing typed there leaves the browser, so it is never recorded.
            if (!location.pathname.startsWith('/restaurant-booking-system/demo')) (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "ygdy6yap3k");
          `}
        </Script>
      </head>
      <body id="top">
        {children}
        <QuotePopup />
        <CookieBanner />
      </body>
    </html>
  );
}
