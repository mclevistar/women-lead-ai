import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import DownloadForm from "@/components/download-form";
import ResourcePage from "@/components/resource-page";

export const metadata: Metadata = pageMetadata({
  title: "Claude Video Effects: the /effects skill for Claude Code",
  description:
    "Free starter kit: the Claude Code skill I use to turn one talking-head clip into a Piccadilly billboard, a Y2K camcorder tape, a Vox-style collage and iPhone glass widgets with one command.",
  path: "/resources/claude-video-effects",
  ogTitle: "Claude Video Effects starter kit | Women Lead AI",
  ogDescription: "One clip, one command: 4 video effects you run with /effects in Claude Code.",
  images: ["/resources/effects-cover.jpg"],
});

const previews = [
  { src: "/resources/effects-page-howto.jpg", name: "Set it up in 5 minutes" },
  { src: "/resources/effects-page-skill.jpg", name: "The full skill to copy into Claude Code" },
  { src: "/resources/effects-page-commands.jpg", name: "The 4 commands and what they do" },
];

export default function ClaudeVideoEffectsPage() {
  return (
    <ResourcePage
      eyebrow="Free starter kit"
      title={
        <>
          Claude <em className="text-[#602D37]">video effects</em>
        </>
      }
      intro="The skill I use to turn one talking-head clip into a Piccadilly billboard, a Y2K camcorder tape, a Vox-style collage and iPhone glass widgets. No editing app, no timeline: type /effects in Claude Code and it builds the effect for you."
      form={<DownloadForm align="left" downloadUrl="/downloads/claude-video-effects-starter-kit.pdf" tag="claude-video-effects" buttonLabel="Get it free" />}
      cover={{ src: "/resources/effects-page-cover.jpg", alt: "Cover of Claude Video Effects, a free starter kit from Women Lead AI" }}
      previews={previews}
      ctaTitle="Want more guides like this?"
    />
  );
}
