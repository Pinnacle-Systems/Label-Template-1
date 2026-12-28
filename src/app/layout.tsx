import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import { SITE } from "@/lib/data";

export const metadata: Metadata = {
  title: `${SITE.name} | Custom Tags, Labels & Stickers Template`,
  description:
    "Editorial luxury Next.js template focused exclusively on custom tags, adhesive labels, roll labels, and die-cut stickers with placeholder content.",
  keywords: [
    "custom stickers template",
    "product labels website",
    "hang tags Next.js",
    "roll labels",
    "Aurelia Label Studio",
  ],
  openGraph: {
    title: `${SITE.name} — ${SITE.tagline}`,
    description:
      "Placeholder demo template showcasing die-cut stickers, foil hang tags, roll labels, barcode tags, and security seals.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=DM+Sans:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap"
        />
      </head>
      <body className="min-h-screen bg-white font-sans text-ink antialiased">
        <a href="#main-content" className="skip-nav">
          Skip to main content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}
