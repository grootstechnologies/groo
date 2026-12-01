import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { SITE_URL, SITE_NAME } from "@/app/layout";
import { OG_IMAGE, TWITTER_IMAGE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Our Trainers — Industry Mentors & Architects",
  description:
    "Meet Greenroots' industry trainers and architects across DevSecOps, Data Science, Generative AI, Business Analytics, Software Testing, and Full Stack DSA.",
  alternates: { canonical: "/trainers/" },
  openGraph: {
    type: "website",
    title: `Our Trainers — ${SITE_NAME}`,
    description:
      "Learn from practitioners with 10+ years of real-world experience across DevOps, Cloud, AI/ML, Business Analytics, Software Testing, and DSA.",
    url: "/trainers/",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `Our Trainers — ${SITE_NAME}`,
    description:
      "Meet Greenroots' industry trainers across DevSecOps, AI/ML, Data Analytics, Testing, and DSA.",
    images: [TWITTER_IMAGE],
  },
};

export default function TrainersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Trainers", url: `${SITE_URL}/trainers/` },
        ]}
      />
      {children}
    </>
  );
}

