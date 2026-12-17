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

const SITE_URL = "https://zverse.vercel.app";

export const metadata = {
  title: {
    default: "Muhammad Zubair — AI, Security & Backend Engineer",
    template: "%s | Muhammad Zubair",
  },
  description:
    "Software engineer working across AI, security, and cloud/backend systems. Certified Ethical Hacker (CEH). Built TME-Insight (clinical AI, 90.9% F1) and Strata (self-hosted PaaS on AWS EC2). Experience with FastAPI, Node.js, Spring Boot, Kafka, Docker, and AWS.",
  keywords: [
    "Muhammad Zubair",
    "ZUBIFIED",
    "AI Engineer",
    "Security Engineer",
    "Backend Engineer",
    "Full Stack Engineer",
    "Certified Ethical Hacker",
    "CEH",
    "TME-Insight",
    "Strata PaaS",
    "EverlearnAI",
    "DevPost AI",
    "BU Buddy",
    "ZLab Services",
    "FastAPI",
    "PyTorch",
    "RAG",
    "Spring Boot",
    "Kafka",
    "Node.js",
    "PostgreSQL Row-Level Security",
    "Docker",
    "AWS EC2",
    "Nginx",
    "Bahria University Islamabad",
  ],
  authors: [{ name: "Muhammad Zubair", url: SITE_URL }],
  creator: "Muhammad Zubair",
  publisher: "Muhammad Zubair",
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Muhammad Zubair — Portfolio",
    title: "Muhammad Zubair — AI, Security & Backend Engineer",
    description:
      "AI systems, security, and cloud-native backends. Certified Ethical Hacker (CEH). Creator of TME-Insight, Strata, EverlearnAI, and DevPost AI.",
    images: [
      {
        url: "/media/tme-insight.jpg",
        width: 1200,
        height: 750,
        alt: "Muhammad Zubair — AI, Security & Backend Engineer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@thisiszubi",
    creator: "@thisiszubi",
    title: "Muhammad Zubair — AI, Security & Backend Engineer",
    description:
      "AI systems, security, and cloud-native backends. CEH certified. Creator of TME-Insight, Strata, EverlearnAI, and DevPost AI.",
    images: ["/media/tme-insight.jpg"],
  },
  verification: {
    google: "2609c734c8ad85dd",
  },
  category: "Technology",
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Muhammad Zubair",
      alternateName: "ZUBIFIED",
      jobTitle: "AI, Security & Backend Engineer",
      url: SITE_URL,
      image: `${SITE_URL}/8.jpeg`,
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
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        name: "Certified Ethical Hacker (CEH)",
        credentialCategory: "certification",
        recognizedBy: {
          "@type": "Organization",
          name: "EC-Council",
        },
      },
      knowsAbout: [
        "Artificial Intelligence",
        "Machine Learning",
        "PyTorch",
        "Retrieval-Augmented Generation (RAG)",
        "Cybersecurity",
        "Ethical Hacking",
        "PostgreSQL Row-Level Security",
        "Cloud Infrastructure",
        "AWS EC2",
        "Docker",
        "Nginx",
        "FastAPI",
        "Node.js",
        "Spring Boot",
        "Apache Kafka",
      ],
      sameAs: [
        "https://github.com/LunarLogician",
        "https://www.linkedin.com/in/muhammad-zubair-2130b2244/",
        "https://zlabservices.site",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Muhammad Zubair — Portfolio",
      description:
        "Engineering portfolio of Muhammad Zubair covering AI/ML, Security, and Cloud & Backend Systems.",
      author: { "@id": `${SITE_URL}/#person` },
    },
  ],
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body className="min-h-screen bg-[var(--bg)] text-[var(--text)] antialiased">
        {children}
      </body>
    </html>
  );
}
