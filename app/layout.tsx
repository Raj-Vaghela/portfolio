import type React from "react"
import type { Metadata, Viewport } from "next"
import { GeistSans } from "geist/font/sans"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Instrument_Serif } from "next/font/google"
import { PortfolioTheme } from "@/components/portfolio-theme"
import { profile } from "@/lib/profile"
import "./globals.css"

// Used only for accents below the fold (drawer sign-off, photo placeholder), so
// it is not preloaded and does not compete with the first paint.
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument-serif",
  weight: "400",
  preload: false,
})

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rajvaghela.dev"),
  title: "Raj Vaghela | AI Systems Engineer",
  description: profile.role + ". AI infrastructure, data engineering, backend systems and applied AI. Based in " + profile.location + ".",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Raj Vaghela | AI Systems Engineer",
    description: "AI infrastructure, data engineering, backend systems and applied AI. Explore my selected projects.",
    url: "/",
    siteName: "Raj Vaghela",
    locale: "en_GB",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Raj Vaghela | AI Systems Engineer", description: "AI infrastructure, cloud platforms, data engineering and applied AI." },
}

export const viewport: Viewport = {
  themeColor: [{ media: "(width < 64rem)", color: "#101116" }],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} antialiased`} suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable}`} suppressHydrationWarning>
        <PortfolioTheme>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Raj Vaghela",
          url: "https://www.rajvaghela.dev",
          jobTitle: profile.role,
          worksFor: { "@type": "Organization", name: profile.employer },
          sameAs: ["https://github.com/Raj-Vaghela", "https://www.linkedin.com/in/raj-vaghela/"],
          knowsAbout: ["AI infrastructure", "Cloud data platforms", "Go", "PostgreSQL", "Applied AI", "LLM agents"],
        }).replace(/</g, "\\u003c") }} />
        <Analytics />
        <SpeedInsights />
        </PortfolioTheme>
      </body>
    </html>
  )
}
