"use client";

import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/components/auth-provider";
import { HomeCategories } from "@/components/public/home-categories";
import { HomeCta } from "@/components/public/home-cta";
import { HomeFeatures } from "@/components/public/home-features";
import { HomeHero } from "@/components/public/home-hero";
import { HomeHowItWorks } from "@/components/public/home-how-it-works";
import { HomeRecentIssues } from "@/components/public/home-recent-issues";
import { api } from "@/lib/api";
import { cachePolicy } from "@/lib/query-cache";

export default function LandingPage() {
  const { user } = useAuth();
  const recent = useQuery({
    queryKey: ["public-issues", "recent"],
    queryFn: () => api.issues.listPublic({ limit: 6, sort: "newest" }),
    ...cachePolicy.live,
  });
  const stats = useQuery({
    queryKey: ["public-issues", "stats"],
    queryFn: () => api.issues.publicStats(),
    ...cachePolicy.stats,
  });

  const totalCount = stats.data?.total ?? 0;
  const resolvedCount = stats.data?.resolved ?? 0;
  const openCount = Math.max(totalCount - resolvedCount, 0);
  const progress =
    totalCount > 0 ? Math.round((resolvedCount / totalCount) * 100) : 0;
  const recentIssues = recent.data?.items ?? [];

  return (
    <main className="flex-1 overflow-x-hidden">
      <HomeHero
        user={user}
        recentIssues={recentIssues}
        recentLoading={recent.isLoading}
        totalCount={totalCount}
        resolvedCount={resolvedCount}
        openCount={openCount}
        progress={progress}
        statsLoading={stats.isLoading}
      />
      <HomeCategories />
      <HomeFeatures />
      <HomeHowItWorks />
      <HomeRecentIssues
        issues={recentIssues}
        loading={recent.isLoading}
        user={user}
      />
      <HomeCta user={user} />
    </main>
  );
}
