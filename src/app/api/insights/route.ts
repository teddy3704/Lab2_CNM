import { posts } from "@/data/posts";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { getContactOverview } from "@/lib/contact-store";

export const runtime = "nodejs";

export async function GET() {
  const overview = await getContactOverview();

  return Response.json({
    owner: {
      name: profile.name,
      studentId: profile.studentId,
      github: profile.githubUrl,
    },
    stack: ["Next.js 16", "App Router", "Server Actions", "Route Handlers", "Tailwind CSS 4", "TypeScript"],
    counts: {
      routes: 10,
      posts: posts.length,
      projects: projects.length,
      contactRequests: overview.totalRequests,
      premiumLeads: overview.premiumLeadCount,
    },
  });
}