import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import DownloadForm from "@/components/download-form";
import ResourcePage from "@/components/resource-page";

export const metadata: Metadata = pageMetadata({
  title: "Get Paid to Train AI",
  description:
    "Free guide: 5 companies that pay you to train AI, ranked D to S, from filming your chores for $15 an hour to Mercor's $142 an hour average, with the link to apply to each.",
  path: "/resources/train-ai",
  ogTitle: "Get Paid to Train AI | Women Lead AI",
  ogDescription:
    "Handshake AI, DataAnnotation, ElevenLabs, Alignerr and Mercor, ranked by pay, with the links to apply.",
  images: ["/resources/trainai-cover.jpg"],
});

const previews = [
  { src: "/resources/trainai-page-tiers.jpg", name: "The tier list, D to S, with real pay rates" },
  { src: "/resources/trainai-page-mercor.jpg", name: "What the work is and how to apply to each" },
  { src: "/resources/trainai-page-tips.jpg", name: "How to pass the assessments and spot the scams" },
];

export default function TrainAiPage() {
  return (
    <ResourcePage
      eyebrow="Free guide"
      title={
        <>
          Get paid to <em className="text-[#602D37]">train AI</em>
        </>
      }
      intro="The 5 companies from my reel that pay you to teach their AI models, ranked by pay, with the link to apply to each one."
      form={<DownloadForm align="left" downloadUrl="/downloads/train-ai.pdf" tag="train-ai" buttonLabel="Get it free" />}
      cover={{ src: "/resources/trainai-cover.jpg", alt: "Cover of Get Paid to Train AI, a free guide from Women Lead AI", width: "w-52 md:w-72" }}
      previews={previews}
      ctaTitle="Want more guides like this?"
    />
  );
}
