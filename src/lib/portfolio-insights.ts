import { posts } from "@/data/posts";
import { projects } from "@/data/projects";
import { getContactOverview, listRecentContactSubmissions } from "@/lib/contact-store";

export async function getPortfolioSnapshot() {
  const [contactOverview, recentRequests] = await Promise.all([
    getContactOverview(),
    listRecentContactSubmissions(2),
  ]);

  return {
    totals: {
      projects: projects.length,
      posts: posts.length,
      requests: contactOverview.totalRequests,
      premiumLeads: contactOverview.premiumLeadCount,
    },
    categories: Array.from(new Set(posts.map((post) => post.category))),
    recentRequests,
  };
}