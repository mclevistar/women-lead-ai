import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import DownloadForm from "@/components/download-form";
import ResourcePage from "@/components/resource-page";

export const metadata: Metadata = pageMetadata({
  title: "Claude Projects: Instructions Template and Prompts",
  description:
    "Free template: the 5 part Claude Projects instructions, my own example, 9 prompts to copy and a set-up checklist.",
  path: "/resources/claude-projects-template",
  ogTitle: "Claude Projects: Instructions Template and Prompts | Women Lead AI",
  ogDescription: "Copy the instructions template, fill in the brackets and use the exact prompts from my video.",
  images: ["/resources/projects-page-cover.jpg"],
});

const previews = [
  { src: "/resources/projects-page-template.jpg", name: "The 5 part instructions template, ready to fill in" },
  { src: "/resources/projects-page-prompts.jpg", name: "9 prompts, including the morning dashboard" },
  { src: "/resources/projects-page-checklist.jpg", name: "A set-up checklist for your first project" },
];

export default function ClaudeProjectsTemplatePage() {
  return (
    <ResourcePage
      eyebrow="Free template"
      title={
        <>
          Claude Projects: the <em className="text-[#602D37]">template</em>
        </>
      }
      intro="The project instructions template, my own example and every prompt from my video. Copy it, fill in the brackets and give your project a manager that knows how you work."
      form={<DownloadForm align="left" downloadUrl="/downloads/claude-projects-template.pdf" tag="claude-projects-template" buttonLabel="Get it free" />}
      cover={{ src: "/resources/projects-page-cover.jpg", alt: "Cover of the Claude Projects template, a free guide from Women Lead AI", width: "w-52 md:w-72" }}
      previews={previews}
      ctaTitle="Want more guides like this?"
    />
  );
}
