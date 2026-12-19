import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import DownloadForm from "@/components/download-form";
import ResourcePage from "@/components/resource-page";

export const metadata: Metadata = pageMetadata({
  title: "Your 30-Day AI Skills Plan (WEF Future of Jobs)",
  description:
    "Free guide: a 30-day plan to build the top skills from the World Economic Forum Future of Jobs report, one small step a day, with 10 copy-and-paste prompts for Claude or ChatGPT.",
  path: "/resources/30-day-ai-skills-plan",
  ogTitle: "Your 30-Day AI Skills Plan | Women Lead AI",
  ogDescription:
    "Map your week, build one AI system, track what it saves and put the proof on your CV, LinkedIn and GitHub. 30 days, 10 prompts.",
  images: ["/resources/wef-plan-cover.jpg"],
});

const previews = [
  { src: "/resources/wef-plan-page-cover.jpg", name: "Your 30-day AI skills plan, from the WEF Future of Jobs report" },
  { src: "/resources/wef-plan-page-week.jpg", name: "One small step a day, week by week" },
  { src: "/resources/wef-plan-page-prompts.jpg", name: "10 copy-and-paste prompts, one for each skill" },
];

export default function ThirtyDayAiSkillsPlanPage() {
  return (
    <ResourcePage
      eyebrow="Free guide"
      title={
        <>
          Your 30-day <em className="text-[#602D37]">AI skills</em> plan
        </>
      }
      intro="The World Economic Forum says 64 out of every 100 workers will need retraining. Don't wait for your company: this plan takes you from mapping your week to one working AI system and real proof on your CV, LinkedIn and GitHub, with the exact prompts I'd use for each of the top skills."
      form={<DownloadForm align="left" downloadUrl="/downloads/wef-30-day-ai-plan.pdf" tag="30-day-ai-skills-plan" buttonLabel="Get it free" />}
      cover={{ src: "/resources/wef-plan-cover.jpg", alt: "Cover of the 30-day AI skills plan, a free guide from Women Lead AI", width: "w-52 md:w-72" }}
      previews={previews}
      ctaTitle="Want more free guides like this?"
    />
  );
}
