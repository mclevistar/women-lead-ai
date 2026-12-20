import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import DownloadForm from "@/components/download-form";
import ResourcePage from "@/components/resource-page";

export const metadata: Metadata = pageMetadata({
  title: "AI Anime Model Face-off: Every Prompt and My Scorecard",
  description:
    "Free guide: the character sheets, start frames and video prompts I gave Seedance 2.6, Kling, Veo and HappyWan to make the same anime fight scene, which model to use for what, and my full scorecard of all 24 clips.",
  path: "/resources/anime-model-faceoff",
  ogTitle: "AI Anime Model Face-off: the guide | Women Lead AI",
  ogDescription:
    "Seedance 2.6 vs Kling vs Veo vs HappyWan on one anime fight scene: every prompt, which model to use for what, and the scorecard.",
  images: ["/resources/anime-cover.jpg"],
});

const previews = [
  { src: "/resources/anime-page-cover.jpg", name: "AI anime model face-off: every prompt and my scorecard" },
  { src: "/resources/anime-page-results.jpg", name: "The result, and which model to use for what" },
  { src: "/resources/anime-page-shots.jpg", name: "Every shot with its start frame prompt and video prompt" },
];

export default function AnimeModelFaceoffPage() {
  return (
    <ResourcePage
      eyebrow="Free guide"
      title={
        <>
          AI anime model <em className="text-[#602D37]">face-off</em>
        </>
      }
      intro="I gave Seedance 2.6, Kling, Veo and HappyWan the exact same anime fight scene. Here are both character sheet prompts, all 6 start frame and video prompts, which model to use for what, and my full scorecard of all 24 clips."
      form={<DownloadForm align="left" downloadUrl="/downloads/anime-model-faceoff-guide.pdf" tag="anime-model-faceoff" buttonLabel="Get it free" />}
      cover={{ src: "/resources/anime-cover.jpg", alt: "Cover of the AI anime model face-off guide, a free download from Women Lead AI", width: "w-52 md:w-72" }}
      previews={previews}
      ctaTitle="Want more guides like this?"
    />
  );
}
