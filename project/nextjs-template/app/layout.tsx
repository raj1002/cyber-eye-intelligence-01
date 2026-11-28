import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { orgLd, websiteLd } from "@/lib/jsonld";
import EmergencyStrip from "@/components/EmergencyStrip";
import { getCourses } from "@/lib/sanity";
import { courseCountFrom } from "@/lib/courses";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const geistMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
  // Only used for small labels and captions, so it isn't preloaded: it loads just after first
  // paint instead of competing with the HTML, CSS and Inter for bandwidth. The size-adjusted
  // fallback next/font generates keeps the swap from shifting layout.
  preload: false,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050505",
};

export const metadata: Metadata = {
  title: "Cyber Eye Intelligence — Digital Forensics & Investigation",
  description:
    "Digital forensics, cyber investigation, digital intelligence & managed security. Court-admissible reports. Chain of custody. 24/7 incident response. Mumbai · Bengaluru · Delhi · Noida.",
  metadataBase: new URL("https://www.cybereyeintelligence.com"),
  openGraph: {
    title: "Cyber Eye Intelligence",
    description: "Digital forensics that holds up in court.",
    url: "https://www.cybereyeintelligence.com",
    siteName: "Cyber Eye Intelligence",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/og/home", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og/home"],
  },
  robots: { index: true, follow: true },
  // Google Search Console ownership (property https://www.cybereyeintelligence.com/). Keep this to stay verified.
  verification: { google: "632yhfpytjwmMryxJCZDauEt5DQo5_Yw7QuCsp9soJI" },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Real course count for the Academy menu (P1.7), including spec courses not yet in Sanity (P2.2).
  const courses = await getCourses();
  const courseCount = courseCountFrom(courses);
  return (
    <html lang="en" className={`${inter.variable} ${geistMono.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('ce-theme');if(t==='light')document.documentElement.setAttribute('data-theme','light');if(localStorage.getItem('ce-strip')==='dismissed')document.documentElement.setAttribute('data-strip','off');}catch(e){}})();`,
          }}
        />
      </head>
      <body className="bg-ink text-white">
        {/* Site-wide Organization and WebSite structured data (P2.5). */}
        <JsonLd data={[orgLd(), websiteLd()]} />
        <EmergencyStrip />
        <Header courseCount={courseCount} />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
