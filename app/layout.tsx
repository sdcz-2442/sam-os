import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Analytics from "@/components/analytics";
import ConsoleArt from "@/components/os/console-art";
import { profile } from "@/content";
import { HTML_LANG, DEFAULT_LANGUAGE, tr } from "@/lib/i18n";
import "@/components/os/os.css";
import "@/components/os/startup-screen.css";
import "@/components/os/project-window.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  interactiveWidget: "overlays-content",
};

const description = `${tr(profile.headline, "en")}. Portfolio built as a small operating system.`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: `${profile.name}OS · ${profile.fullName}`,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${profile.fullName} · SamOS`,
    description,
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: profile.fullName }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={HTML_LANG[DEFAULT_LANGUAGE]} suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
        <ConsoleArt />
        <Analytics />
        {children}
      </body>
    </html>
  );
}
