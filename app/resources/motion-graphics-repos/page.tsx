import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import DownloadForm from "@/components/download-form";
import ResourcePage from "@/components/resource-page";

export const metadata: Metadata = pageMetadata({
  title: "5 GitHub Repos for Motion Graphics with Claude",
  description:
    "Free guide: 5 GitHub repos that turn Claude into a motion graphics expert, with every link, how to set each one up in Claude Code and a prompt to try first.",
  path: "/resources/motion-graphics-repos",
  ogTitle: "5 GitHub Repos for Motion Graphics with Claude | Women Lead AI",
  ogDescription:
    "MCP for Blender, HyperFrames, Lemo-Opuscar, OpenMotion and Video Shotcraft: the links, the set-up and a prompt for each.",
  images: ["/resources/motion-cover.jpg"],
});

const previews = [
  { src: "/resources/motion-page-cover.jpg", name: "All 5 repos, ranked from the one I use the most" },
  { src: "/resources/motion-page-setup.jpg", name: "How to add any of them to Claude Code in 3 steps" },
  { src: "/resources/motion-page-repos.jpg", name: "The link, the set-up and a prompt to try for each one" },
];

export default function MotionGraphicsReposPage() {
  return (
    <ResourcePage
      eyebrow="Free guide"
      title={
        <>
          5 GitHub repos for <em className="text-[#602D37]">motion graphics</em>
        </>
      }
      intro="All 5 links from my reel, how to set each one up in Claude Code, and a prompt to try first. No After Effects needed."
      form={<DownloadForm align="left" downloadUrl="/downloads/motion-graphics-repos.pdf" tag="motion-graphics-repos" buttonLabel="Get it free" />}
      cover={{ src: "/resources/motion-cover.jpg", alt: "Cover of 5 GitHub repos for motion graphics, a free guide from Women Lead AI", width: "w-52 md:w-72" }}
      previews={previews}
      ctaTitle="Want more guides like this?"
    />
  );
}
