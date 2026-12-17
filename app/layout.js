import "./globals.css";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata = {
  title: "Muhammad Zubair — AI, Security & Backend Engineer",
  description:
    "Software engineer working across AI, security and backend systems. Certified Ethical Hacker. Built TME-Insight (clinical AI, 90.9% F1) and Strata (self-hosted PaaS on AWS EC2). Experience with FastAPI, Node.js, Spring Boot, Kafka, Docker and AWS.",
  keywords: [
    "Muhammad Zubair",
    "ZUBIFIED",
    "ZLab Services",
    "Backend Engineer",
    "Full Stack Developer",
    "Applied AI Engineer",
    "Node.js",
    "FastAPI",
    "Spring Boot",
    "Kafka",
    "PostgreSQL Row-Level Security",
    "RAG",
    "PyTorch",
    "Next.js",
    "CEH",
    "Bahria University Islamabad",
  ].join(", "),
  authors: [{ name: "Muhammad Zubair", url: "https://zverse.vercel.app" }],
  creator: "Muhammad Zubair",
  publisher: "Muhammad Zubair",
  metadataBase: new URL("https://zverse.vercel.app"),
  alternates: {
    canonical: "https://zverse.vercel.app",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://zverse.vercel.app",
    siteName: "Muhammad Zubair — Portfolio",
    title: "Muhammad Zubair (ZUBIFIED) — Backend & Applied AI Engineer",
    description:
      "Production SaaS, fintech APIs (Spring Boot, Kafka), and applied AI systems (FastAPI, RAG, PyTorch). Founder of ZLab Services.",
    images: [
      {
        url: "/8.png",
        width: 1200,
        height: 630,
        alt: "Muhammad Zubair — Backend & Applied AI Engineer",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@thisiszubi",
    creator: "@thisiszubi",
    title: "Muhammad Zubair (ZUBIFIED) — Backend & Applied AI Engineer",
    description:
      "Production SaaS, fintech APIs, and applied AI systems. Founder of ZLab Services.",
    images: ["/8.png"],
  },
  verification: {
    google: "2609c734c8ad85dd",
  },
  category: "Technology",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <head>
        <meta name="format-detection" content="telephone=no" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Muhammad Zubair",
              alternateName: "ZUBIFIED",
              jobTitle: "Backend-Focused Full Stack & Applied AI Engineer",
              url: "https://zverse.vercel.app",
              email: "mailto:zzubairahmed402@gmail.com",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Islamabad",
                addressCountry: "Pakistan",
              },
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "Bahria University Islamabad",
              },
              sameAs: [
                "https://github.com/LunarLogician",
                "https://www.linkedin.com/in/muhammad-zubair-2130b2244/",
                "https://zlabservices.site",
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-[var(--bg)] text-[var(--text)] antialiased">
        {children}
      </body>
    </html>
  );
}
