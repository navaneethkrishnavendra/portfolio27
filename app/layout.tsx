import type { Metadata } from "next";
import { Space_Grotesk, Oswald, Manrope, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { CommandPalette } from "@/components/CommandPalette";
import { CadCoordinateHUD } from "@/components/CadCoordinateHUD";
import { SITE_META } from "@/data/portfolio";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  weight: ["500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://vnk-architecture.vercel.app"),
  title: {
    default: "Vendra Navaneeth Krishna — Architecture & Design Portfolio",
    template: "%s | VNK — Beyond the Visible",
  },
  description:
    "Explore the architectural designs, residential projects, interior visualizations, technical drawings, and design research of Vendra Navaneeth Krishna, an undergraduate architecture student.",
  keywords: [
    "Vendra Navaneeth Krishna",
    "Architecture Portfolio",
    "Piloo Mody College of Architecture",
    "B.Arch",
    "Computational Design",
    "Architectural Visualization",
    "Internship Portfolio",
  ],
  authors: [{ name: SITE_META.fullName }],
  openGraph: {
    type: "website",
    title: "Vendra Navaneeth Krishna — Architecture & Design Portfolio",
    description:
      "Designing spaces. Shaping experiences. Interactive architectural exhibition featuring studio design, visualization, sectional research, and CAD documentation.",
    images: [{ url: "/projects/ecoterra-academy/ecoterra-hero.webp", width: 1337, height: 745, alt: "VNK Architectural Portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "VNK — Beyond the Visible | Vendra Navaneeth Krishna",
    description: "Undergraduate architecture portfolio of Vendra Navaneeth Krishna.",
    images: ["/projects/ecoterra-academy/ecoterra-hero.webp"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_META.fullName,
    alternateName: "VNK",
    jobTitle: "Undergraduate Architecture Student",
    email: `mailto:${SITE_META.email}`,
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: SITE_META.institution,
    },
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${oswald.variable} ${manrope.variable} ${ibmPlexMono.variable}`}
    >
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          {children}
          <CommandPalette />
          <CadCoordinateHUD />
        </ThemeProvider>
      </body>
    </html>
  );
}
