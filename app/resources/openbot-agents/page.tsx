import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import DownloadForm from "@/components/download-form";
import ResourcePage from "@/components/resource-page";

export const metadata: Metadata = pageMetadata({
  title: "OpenBot: 5 AI Agents to Set Up First",
  description:
    "Free guide: set up OpenBot, the free Grok Bot alternative that runs on your Claude or ChatGPT plan, plus 5 agents to set up straight away with the exact prompt for each.",
  path: "/resources/openbot-agents",
  ogTitle: "OpenBot: 5 AI Agents to Set Up First | Women Lead AI",
  ogDescription:
    "A chief of staff, a LinkedIn manager, a Vinted assistant and more, with the prompts to paste.",
  images: ["/resources/openbot-cover.jpg"],
});

const previews = [
  { src: "/resources/openbot-page-setup.jpg", name: "OpenBot vs Grok Bot and the 10 minute setup" },
  { src: "/resources/openbot-page-agents.jpg", name: "5 agents with the exact prompt and routine for each" },
  { src: "/resources/openbot-page-safety.jpg", name: "How to keep your agents on a lead" },
];

export default function OpenBotAgentsPage() {
  return (
    <ResourcePage
      eyebrow="Free guide"
      title={
        <>
          Your first <em className="text-[#602D37]">AI team</em>
        </>
      }
      intro="The link to OpenBot from my reel, how to set it up in 10 minutes, and the 5 agents I'd set up straight away, with the prompt to paste for each."
      form={<DownloadForm align="left" downloadUrl="/downloads/openbot-agents.pdf" tag="openbot-agents" buttonLabel="Get it free" />}
      cover={{ src: "/resources/openbot-cover.jpg", alt: "Cover of Your First AI Team, a free OpenBot guide from Women Lead AI", width: "w-52 md:w-72" }}
      previews={previews}
      ctaTitle="Want more guides like this?"
    />
  );
}
