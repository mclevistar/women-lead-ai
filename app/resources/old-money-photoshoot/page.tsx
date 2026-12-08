import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import DownloadForm from "@/components/download-form";
import ResourcePage from "@/components/resource-page";

export const metadata: Metadata = pageMetadata({
  title: "The Old Money Photoshoot: AI prompts for mum",
  description:
    "Free prompt pack: the exact AI prompts I used to turn a few holiday snaps of my mum into an old money editorial photoshoot, as fill-in-the-blank templates you can use for your mum, nan or best friend.",
  path: "/resources/old-money-photoshoot",
  ogTitle: "The Old Money Photoshoot: AI prompts for mum | Women Lead AI",
  ogDescription:
    "The best Christmas gift for mum: 6 looks, 2 fill-in-the-blank templates and 6 bonus scenes.",
  images: ["/resources/oldmoney-cover.jpg"],
});

const previews = [
  { src: "/resources/oldmoney-page-templates.jpg", name: "Two fill-in-the-blank templates" },
  { src: "/resources/oldmoney-page-looks.jpg", name: "The 6 looks with their exact prompts" },
  { src: "/resources/oldmoney-page-bonus.jpg", name: "6 bonus scenes to try" },
];

export default function OldMoneyPhotoshootPage() {
  return (
    <ResourcePage
      eyebrow="Free prompt pack"
      title={
        <>
          The <em className="text-[#602D37]">old money</em> photoshoot
        </>
      }
      intro="The exact prompts I used to turn a few holiday snaps of my mum into a glossy editorial photoshoot, rewritten as templates so you can make one for your mum this Christmas."
      form={<DownloadForm align="left" downloadUrl="/downloads/old-money-photoshoot-prompts.pdf" tag="old-money-photoshoot" buttonLabel="Get it free" />}
      cover={{ src: "/resources/oldmoney-page-cover.jpg", alt: "Cover of The Old Money Photoshoot, a free AI prompt pack from Women Lead AI" }}
      previews={previews}
      ctaTitle="Want more guides like this?"
    />
  );
}
