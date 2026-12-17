import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import DownloadForm from "@/components/download-form";
import ResourcePage from "@/components/resource-page";

export const metadata: Metadata = pageMetadata({
  title: "Tokyo Through Time: the prompts",
  description:
    "Free prompt pack: every prompt I used in CapCut Web to put myself into 400+ years of Tokyo history, from the samurai arriving at the fishing village of Edo in 1590 to the Shibuya Scramble at night in 2026.",
  path: "/resources/tokyo-through-time",
  ogTitle: "Tokyo Through Time: the prompts | Women Lead AI",
  ogDescription:
    "Character sheets, first frames and video prompts for 6 moments of Tokyo history, plus which AI video model to use for which shot.",
  images: ["/resources/tokyo-cover.jpg"],
});

const moments = [
  { src: "/resources/tokyo-1657.jpg", year: "1657" },
  { src: "/resources/tokyo-1733.jpg", year: "1733" },
  { src: "/resources/tokyo-2026.jpg", year: "2026" },
];

const previews = moments.map((m) => ({ src: m.src, name: m.year }));

export default function TokyoThroughTimePage() {
  return (
    <ResourcePage
      eyebrow="Free prompt pack"
      title={
        <>
          Tokyo Through Time: <em className="text-[#602D37]">the prompts</em>
        </>
      }
      intro="Every prompt I used to step into 400+ years of Tokyo history, and which AI video model to use for which shot."
      form={<DownloadForm align="left" downloadUrl="/downloads/tokyo-through-time-prompts.pdf" tag="tokyo-through-time" buttonLabel="Get it free" />}
      cover={{ src: "/resources/tokyo-cover.jpg", alt: "Cover of Tokyo Through Time: the prompts, a free resource from Women Lead AI", width: "w-52 md:w-72" }}
      previews={previews}
      aspect="aspect-[9/16]"
      compactMobile
      ctaTitle="Want more guides like this?"
    />
  );
}
