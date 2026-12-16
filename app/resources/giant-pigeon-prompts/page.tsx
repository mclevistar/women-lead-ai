import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import DownloadForm from "@/components/download-form";
import ResourcePage from "@/components/resource-page";

export const metadata: Metadata = pageMetadata({
  title: "The Giant Pigeon Reel: Every AI Prompt",
  description:
    "Free prompt pack: all 11 image and video prompts behind my AI reel of a giant pigeon stealing my MacBook in Trafalgar Square, made in CapCut Web with Nano Banana and HappyWan.",
  path: "/resources/giant-pigeon-prompts",
  ogTitle: "The Giant Pigeon Reel: Every AI Prompt | Women Lead AI",
  ogDescription:
    "11 shots, 22 copy-and-paste prompts and the one trick that keeps the pigeon holding the laptop the same way in every shot.",
  images: ["/resources/pigeon-cover.jpg"],
});

const previews = [
  { src: "/resources/pigeon-page-cover.jpg", name: "A giant pigeon stole my MacBook: every prompt from the reel" },
  { src: "/resources/pigeon-page-how.jpg", name: "What I used, how to make it, and the claws trick" },
  { src: "/resources/pigeon-page-shots.jpg", name: "Every shot in order, with the image prompt and the video prompt" },
];

export default function GiantPigeonPromptsPage() {
  return (
    <ResourcePage
      eyebrow="Free prompt pack"
      title={
        <>
          A giant pigeon stole my <em className="text-[#602D37]">MacBook</em>
        </>
      }
      intro="Every image and video prompt from my Trafalgar Square reel, shot by shot, how I made it in CapCut Web with no filming, and the trick that keeps the pigeon holding the laptop the same way in every shot."
      form={<DownloadForm align="left" downloadUrl="/downloads/giant-pigeon-prompts.pdf" tag="giant-pigeon-prompts" buttonLabel="Get it free" />}
      cover={{ src: "/resources/pigeon-cover.jpg", alt: "Cover of the giant pigeon reel prompt pack, a free download from Women Lead AI", width: "w-52 md:w-72" }}
      previews={previews}
      ctaTitle="Want more prompt packs like this?"
    />
  );
}
