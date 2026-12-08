import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Put CSS in <style> tags instead of hashed files, so Clarity recordings keep
  // their styling after a deploy replaces the old stylesheet.
  experimental: {
    inlineCss: true,
  },
  // Videos and PDFs live in Supabase Storage (bucket "site-files", same paths) so
  // each deployment stays small. These rewrites keep every old /downloads/... link working.
  async rewrites() {
    const storage = "https://klyubshxbbzzyppmrqnn.supabase.co/storage/v1/object/public/site-files";
    const file = ":file(.+\\.(?:pdf|mp4|mov|webm|zip))";
    return ["downloads", "course", "partnerships", "resources"].map((dir) => ({
      source: `/${dir}/${file}`,
      destination: `${storage}/${dir}/:file`,
    }));
  },
  async redirects() {
    return [
      { source: "/b2b", destination: "/contact", permanent: true },
      { source: "/courses/ai-marketing-sprint", destination: "/courses/ai-sales-marketing-bootcamp", permanent: true },
    ];
  },
};

export default nextConfig;
