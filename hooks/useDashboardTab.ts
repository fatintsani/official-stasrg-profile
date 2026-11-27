"use client";

import { useState, useEffect, useCallback } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export interface DashboardTabConfig {
  defaultTab: string;
  aliasMap: Record<string, string>;
  basePath: string; // e.g. "/admin"
  slugMap?: Record<string, string>; // Maps tabId -> url slug (e.g. { metrics: "dashboard" })
}

export function useDashboardTab(config: DashboardTabConfig) {
  const { defaultTab, aliasMap, basePath, slugMap = {} } = config;
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Helper to resolve a string token into a valid tabId
  const resolveTabToken = useCallback(
    (token: string | null | undefined): string => {
      if (!token) return defaultTab;
      const normalized = token.toLowerCase().trim();
      return aliasMap[normalized] || defaultTab;
    },
    [defaultTab, aliasMap]
  );

  // Extract current tab from URL path or search query
  const extractCurrentTab = useCallback((): string => {
    if (typeof window === "undefined") return defaultTab;

    // 1. Check pathname segments (e.g. /admin/settings or /dashboard/admin/settings)
    const currentPath = window.location.pathname;
    const segments = currentPath.split("/").filter(Boolean);
    if (segments.length > 0) {
      const lastSegment = segments[segments.length - 1];
      if (
        lastSegment !== "admin" &&
        lastSegment !== "student" &&
        lastSegment !== "researcher" &&
        lastSegment !== "developer" &&
        lastSegment !== "user" &&
        lastSegment !== "dashboard"
      ) {
        const resolved = aliasMap[lastSegment.toLowerCase()];
        if (resolved) return resolved;
      }
    }

    // 2. Check query param if present (?tab=settings)
    const queryTab = new URLSearchParams(window.location.search).get("tab");
    if (queryTab) {
      const resolved = resolveTabToken(queryTab);
      if (resolved) return resolved;
    }

    return defaultTab;
  }, [aliasMap, defaultTab, resolveTabToken]);

  const [activeTab, setActiveTabState] = useState<string>(() => extractCurrentTab());

  // Listen to browser popstate (back/forward navigation)
  useEffect(() => {
    const handlePopState = () => {
      const current = extractCurrentTab();
      setActiveTabState(current);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [extractCurrentTab]);

  // Sync on searchParams/pathname change from Next router
  useEffect(() => {
    const current = extractCurrentTab();
    setActiveTabState(current);
  }, [pathname, searchParams, extractCurrentTab]);

  const setTab = useCallback(
    (tabId: string) => {
      setActiveTabState(tabId);
      const slug = slugMap[tabId] || tabId;
      const targetPath = `${basePath}/${slug}`;

      // Update the browser URL without page reload
      if (typeof window !== "undefined" && window.location.pathname !== targetPath) {
        window.history.pushState({ tab: tabId }, "", targetPath);
      }
    },
    [basePath, slugMap]
  );

  return { activeTab, setTab, setActiveTab: setTab };
}
