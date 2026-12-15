import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import DownloadForm from "@/components/download-form";
import ResourcePage from "@/components/resource-page";

export const metadata: Metadata = pageMetadata({
  title: "3 + 7 Claude Widget Prompts",
  description:
    "Free prompt pack: the 3 Claude Home Screen widgets I use every day, with the exact prompts I typed, plus 7 more widget ideas to copy and paste.",
  path: "/resources/claude-widget-prompts",
  ogTitle: "3 + 7 Claude Widget Prompts | Women Lead AI",
  ogDescription:
    "A habit tracker, a skincare routine and tonight's dinner on your Home Screen, plus 7 more ideas.",
  images: ["/resources/widgets-cover.jpg"],
});

const previews = [
  { src: "/resources/widgets-page-cover.jpg", name: "The 3 widgets I built with Claude and use every day" },
  { src: "/resources/widgets-page-prompts.jpg", name: "How to make one, plus my exact habit, skincare and dinner prompts" },
  { src: "/resources/widgets-page-ideas.jpg", name: "7 more widget ideas to copy and paste" },
];

export default function ClaudeWidgetPromptsPage() {
  return (
    <ResourcePage
      eyebrow="Free prompt pack"
      title={
        <>
          Claude <em className="text-[#602D37]">widgets</em> for your Home Screen
        </>
      }
      intro="The exact prompts from my reel for my habit tracker, skincare routine and tonight's dinner widgets, how to add them to your iPhone, and 7 more ideas to try."
      form={<DownloadForm align="left" downloadUrl="/downloads/claude-widget-prompts.pdf" tag="claude-widget-prompts" buttonLabel="Get it free" />}
      cover={{ src: "/resources/widgets-cover.jpg", alt: "Cover of 3 + 7 Claude widget prompts, a free prompt pack from Women Lead AI", width: "w-52 md:w-72" }}
      previews={previews}
      ctaTitle="Want more prompt packs like this?"
    />
  );
}
