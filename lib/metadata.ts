import type { Metadata } from "next";

export const siteConfig = {
  name: "Shashank",
  title: "Shashank — Design Engineer & Frontend Engineer",
  description:
    "Independent design engineer building calm, considered interfaces with React, Next.js, GSAP, and WebGL. Projects, case studies, and open UI components.",
  url: "https://shashankk.dev",
  email: "shashankmalik23156@gmail.com",
  jobTitle: "Design Engineer & Frontend Engineer",
  social: {
    github: "https://github.com/Shashank4516",
    linkedin: "https://www.linkedin.com/in/shashank-a16477232/",
    x: "https://x.com/shxdesignz",
  },
  ogImage: "/og-image.png",
  authors: [
    {
      name: "Shashank",
      url: "https://shashankk.dev",
    },
  ],
  keywords: [
    "Shashank",
    "design engineer",
    "frontend engineer",
    "portfolio",
    "React",
    "Next.js",
    "GSAP",
    "WebGL",
    "UI components",
    "TypeScript",
    "Tailwind CSS",
  ],
} as const;

export const baseMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  authors: [...siteConfig.authors],
  creator: siteConfig.name,
  publisher: siteConfig.name,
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
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  manifest: "/site.webmanifest",
};

export function createMetadata({
  title,
  description,
  path = "/",
  image,
  noIndex = false,
}: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
}): Metadata {
  const url = `${siteConfig.url}${path}`;
  const ogImage = image ?? siteConfig.ogImage;
  const pageTitle = title ?? siteConfig.title;
  const pageDescription = description ?? siteConfig.description;

  return {
    ...(title ? { title } : {}),
    description: pageDescription,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
    },
    twitter: {
      title: pageTitle,
      description: pageDescription,
      images: [ogImage],
    },
    ...(noIndex && {
      robots: {
        index: false,
        follow: false,
      },
    }),
  };
}
