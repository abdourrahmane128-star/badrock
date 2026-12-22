import type { Metadata, Viewport } from "next";
import {
  Archivo,
  Instrument_Serif,
  JetBrains_Mono,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import Preloader from "@/components/Preloader";
import Experience from "@/components/Experience";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import { siteUrl } from "@/lib/site";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const description =
  "BADROCK is a web design and development studio in Mostaganem, Algeria. We build fast websites, brand identities and social media visuals that make your business impossible to ignore.";

const ogImage = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "BADROCK — Web design, development and brand identity",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "BADROCK — Web Design & Development",
  description,
  alternates: { canonical: "/" },
  keywords: [
    "web design Algeria",
    "web development Mostaganem",
    "logo design",
    "brand identity",
    "social media design",
    "BADROCK",
  ],
  authors: [{ name: "BADROCK" }],
  openGraph: {
    title: "BADROCK — Web Design & Development",
    description,
    url: "/",
    type: "website",
    siteName: "BADROCK",
    locale: "en_US",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "BADROCK — Web Design & Development",
    description,
    images: [ogImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#080808",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${archivo.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <noscript>
          <style>{`.preloader{display:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Preloader />
        <Header />
        {children}
        <Footer />
        <WhatsAppFab />
        <Experience />
      </body>
    </html>
  );
}
