import type { MetadataRoute } from "next";
import { getAllEpisodes } from "@/lib/get-episodes";
import { getLatestVideos } from "@/lib/get-videos";
import { SITE_URL } from "@/lib/seo";

// Rebuilt every 15 minutes, so new podcast episodes get added on their own
export const revalidate = 900;

const PAGES: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/podcast", priority: 0.9, changeFrequency: "weekly" },
  { path: "/courses/ai-sales-marketing-bootcamp", priority: 0.9, changeFrequency: "weekly" },
  { path: "/courses", priority: 0.7, changeFrequency: "monthly" },
  { path: "/resources", priority: 0.7, changeFrequency: "weekly" },
  { path: "/resources/automated-podcast-kit", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/thumbnail-prompts", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/claude-video-editing", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/ig-covers-prompt", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/story-behind-the-object", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/date-through-the-decades", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/gingerbread-london", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/silicon-valley-through-time", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/claude-video-effects", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/old-money-photoshoot", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/30-day-ai-skills-plan", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/claude-projects-template", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/motion-graphics-repos", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/giant-pigeon-prompts", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/claude-widget-prompts", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/openbot-agents", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/train-ai", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/referral-programmes", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/ai-catch-up-checklist", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/pr-agent-kit", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/grok-bot-agents", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/get-paid-by-ai", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/lead-magnet-funnel-kit", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/8-tools-list", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/claude-artifacts-kit", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/new-york-80-years", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/tokyo-vending-machine", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/claude-code-cheat-sheet", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/website-starter-pack", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/aeo-audit-kit", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/startup-perks", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/motion-graphics-effects", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/ai-hook-effects", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/time-travel-video-kit", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/bridgerton-era", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/paris-through-time", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/tokyo-through-time", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/anime-model-faceoff", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/london-through-time", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/nyc-through-time", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/ask-for-more", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/github-animation-libraries", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/living-paintings", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/motion-graphics-prompts", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources/vox-collage-kit", priority: 0.6, changeFrequency: "monthly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/speaking", priority: 0.7, changeFrequency: "monthly" },
  { path: "/partnerships", priority: 0.7, changeFrequency: "monthly" },
  { path: "/press", priority: 0.7, changeFrequency: "monthly" },
  { path: "/youtube", priority: 0.5, changeFrequency: "weekly" },
  { path: "/contact", priority: 0.4, changeFrequency: "yearly" },
  { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
  { path: "/glass-skin/privacy", priority: 0.2, changeFrequency: "yearly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [episodes, videos] = await Promise.all([getAllEpisodes(), getLatestVideos()]);
  const latest = episodes.map((ep) => ep.date).filter(Boolean).sort().pop();

  return [
    ...PAGES.map((page) => ({
      url: `${SITE_URL}${page.path === "/" ? "" : page.path}`,
      lastModified: page.path === "/" || page.path === "/podcast" ? latest : undefined,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    })),
    ...episodes.map((ep) => ({
      url: `${SITE_URL}/podcast/${ep.id}`,
      lastModified: ep.date || undefined,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...videos.map((video) => ({
      url: `${SITE_URL}/youtube/${video.id}`,
      lastModified: video.date || undefined,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
