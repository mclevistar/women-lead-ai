import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import DownloadForm from "@/components/download-form";
import ResourcePage from "@/components/resource-page";

export const metadata: Metadata = pageMetadata({
  title: "5 Companies That Pay You $200+ Per Referral",
  description:
    "Free guide: five referral programmes ranked by payout, from Xero's $200 to Deel's $1,500, with the link to apply to each, the small print and how to get your first sign-ups.",
  path: "/resources/referral-programmes",
  ogTitle: "5 Companies That Pay You $200+ Per Referral | Women Lead AI",
  ogDescription:
    "Xero, Kit, ElevenLabs, Revolut Business and Deel, ranked by payout, with the links to apply.",
  images: ["/resources/refprog-cover.jpg"],
});

const previews = [
  { src: "/resources/refprog-page-ranking.jpg", name: "The ranking, smallest to biggest payout" },
  { src: "/resources/refprog-page-deel.jpg", name: "How to join each one, plus the small print" },
  { src: "/resources/refprog-page-playbook.jpg", name: "How to actually get people to sign up" },
];

export default function ReferralProgrammesPage() {
  return (
    <ResourcePage
      eyebrow="Free guide"
      title={
        <>
          5 companies that pay you <em className="text-[#602D37]">$200+</em> per referral
        </>
      }
      intro="The five referral programmes from my reel, ranked by payout, with the link to apply to each one and how to get your first sign-ups."
      form={<DownloadForm align="left" downloadUrl="/downloads/referral-programmes.pdf" tag="referral-programmes" buttonLabel="Get it free" />}
      cover={{ src: "/resources/refprog-cover.jpg", alt: "Cover of 5 Companies That Pay You $200+ Per Referral, a free guide from Women Lead AI", width: "w-52 md:w-72" }}
      previews={previews}
      ctaTitle="Want more guides like this?"
    />
  );
}
