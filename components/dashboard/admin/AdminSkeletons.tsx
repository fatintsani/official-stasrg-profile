"use client";

import React from "react";

/**
 * 1. Single Stat Card Skeleton
 */
export function StatCardSkeleton() {
  return (
    <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-5 sm:p-6 animate-pulse space-y-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="h-3.5 w-28 bg-black/10 dark:bg-white/10 rounded-md" />
        <div className="w-10 h-10 bg-black/10 dark:bg-white/10 rounded-2xl" />
      </div>
      <div className="flex items-baseline justify-between gap-2 pt-2">
        <div className="h-8 w-24 bg-black/10 dark:bg-white/10 rounded-xl" />
        <div className="h-5 w-16 bg-black/10 dark:bg-white/10 rounded-full" />
      </div>
    </div>
  );
}

/**
 * 2. Grid of 4 Stat Cards
 */
export function StatsGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <StatCardSkeleton key={i} />
      ))}
    </div>
  );
}

/**
 * 3. Blueprint Skeleton Chart / Metric Gauge
 */
export function ChartCardSkeleton() {
  return (
    <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-8 animate-pulse space-y-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="h-4 w-40 bg-black/10 dark:bg-white/10 rounded-md" />
          <div className="h-3 w-64 bg-black/10 dark:bg-white/10 rounded-md" />
        </div>
        <div className="h-9 w-44 bg-black/10 dark:bg-white/10 rounded-2xl" />
      </div>
      <div className="h-56 bg-black/5 dark:bg-white/5 rounded-2xl flex items-end justify-between p-4 gap-2 sm:gap-3">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="w-full bg-black/10 dark:bg-white/10 rounded-t-lg transition-all"
            style={{ height: `${25 + ((i * 13) % 70)}%` }}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * 4. Table Row Skeleton (Renders <tr> elements inside <tbody>)
 */
export function TableRowsSkeleton({
  rows = 5,
  cols = 6,
}: {
  rows?: number;
  cols?: number;
}) {
  return (
    <>
      {Array.from({ length: rows }).map((_, rIndex) => (
        <tr key={rIndex} className="animate-pulse">
          {/* Column 1: Primary Identity with Icon / Thumbnail */}
          <td className="px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-black/10 dark:bg-white/10 shrink-0" />
              <div className="space-y-2 w-full max-w-[200px]">
                <div className="h-3.5 w-3/4 bg-black/10 dark:bg-white/10 rounded-md" />
                <div className="h-2.5 w-1/2 bg-black/10 dark:bg-white/10 rounded-md" />
              </div>
            </div>
          </td>

          {/* Column 2: Details / Category / Author */}
          {cols >= 3 && (
            <td className="px-6 py-4">
              <div className="space-y-1.5">
                <div className="h-3 w-28 bg-black/10 dark:bg-white/10 rounded-md" />
                <div className="h-2.5 w-20 bg-black/10 dark:bg-white/10 rounded-md" />
              </div>
            </td>
          )}

          {/* Column 3: Secondary details / tags */}
          {cols >= 4 && (
            <td className="px-6 py-4">
              <div className="space-y-1.5">
                <div className="h-3 w-32 bg-black/10 dark:bg-white/10 rounded-md" />
                <div className="h-2.5 w-16 bg-black/10 dark:bg-white/10 rounded-md" />
              </div>
            </td>
          )}

          {/* Column 4: Badge / Status */}
          {cols >= 5 && (
            <td className="px-6 py-4">
              <div className="h-6 w-24 bg-black/10 dark:bg-white/10 rounded-full" />
            </td>
          )}

          {/* Column 5: Extra info / date */}
          {cols >= 6 && (
            <td className="px-6 py-4">
              <div className="h-3 w-20 bg-black/10 dark:bg-white/10 rounded-md" />
            </td>
          )}

          {/* Last Column: Action Buttons */}
          <td className="px-6 py-4 text-right">
            <div className="flex items-center justify-end gap-1.5">
              <div className="w-8 h-8 rounded-xl bg-black/10 dark:bg-white/10" />
              <div className="w-8 h-8 rounded-xl bg-black/10 dark:bg-white/10" />
            </div>
          </td>
        </tr>
      ))}
    </>
  );
}

/**
 * 5. Standalone Table Skeleton (Full table container)
 */
export function TableSkeleton({
  rows = 5,
  cols = 6,
}: {
  rows?: number;
  cols?: number;
}) {
  return (
    <div className="border border-black/10 dark:border-white/10 rounded-3xl overflow-hidden bg-white dark:bg-[#000000] animate-pulse shadow-sm">
      {/* Table Head Skeleton */}
      <div className="h-12 bg-black/5 dark:bg-white/5 border-b border-black/10 dark:border-white/10 px-6 flex items-center justify-between gap-4">
        {Array.from({ length: cols }).map((_, i) => (
          <div
            key={i}
            className="h-3 bg-black/10 dark:bg-white/10 rounded-md"
            style={{ width: `${Math.max(12, 100 / cols - 4)}%` }}
          />
        ))}
      </div>

      {/* Table Rows Skeleton */}
      <div className="divide-y divide-black/5 dark:divide-white/5">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="p-4 sm:px-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 w-1/3">
              <div className="w-10 h-10 rounded-2xl bg-black/10 dark:bg-white/10 shrink-0" />
              <div className="space-y-1.5 w-full">
                <div className="h-3.5 w-3/4 bg-black/10 dark:bg-white/10 rounded-md" />
                <div className="h-2.5 w-1/2 bg-black/10 dark:bg-white/10 rounded-md" />
              </div>
            </div>
            <div className="h-3 w-28 bg-black/10 dark:bg-white/10 rounded-md hidden sm:block" />
            <div className="h-3 w-20 bg-black/10 dark:bg-white/10 rounded-md hidden md:block" />
            <div className="h-6 w-24 bg-black/10 dark:bg-white/10 rounded-full" />
            <div className="flex gap-2">
              <div className="w-8 h-8 rounded-xl bg-black/10 dark:bg-white/10" />
              <div className="w-8 h-8 rounded-xl bg-black/10 dark:bg-white/10" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * 6. Admin Overview Tab Skeleton
 */
export function AdminOverviewSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Top Banner Skeleton */}
      <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="h-5 w-32 bg-black/10 dark:bg-white/10 rounded-full" />
            <div className="h-5 w-24 bg-black/10 dark:bg-white/10 rounded-full" />
          </div>
          <div className="h-7 w-64 sm:w-80 bg-black/10 dark:bg-white/10 rounded-xl" />
          <div className="h-3.5 w-96 max-w-full bg-black/10 dark:bg-white/10 rounded-md" />
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="h-10 w-32 bg-black/10 dark:bg-white/10 rounded-2xl" />
          <div className="h-10 w-36 bg-black/10 dark:bg-white/10 rounded-2xl" />
        </div>
      </div>

      {/* 4 Stat Cards */}
      <StatsGridSkeleton count={4} />

      {/* Main Charts & Breakdown Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ChartCardSkeleton />
        </div>
        <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 space-y-4">
          <div className="h-4 w-40 bg-black/10 dark:bg-white/10 rounded-md" />
          <div className="space-y-3 pt-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-2xl bg-black/5 dark:bg-white/5">
                <div className="space-y-1.5">
                  <div className="h-3 w-28 bg-black/10 dark:bg-white/10 rounded-md" />
                  <div className="h-2 w-16 bg-black/10 dark:bg-white/10 rounded-md" />
                </div>
                <div className="h-6 w-12 bg-black/10 dark:bg-white/10 rounded-full" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity Table Skeleton */}
      <TableSkeleton rows={4} cols={5} />
    </div>
  );
}

/**
 * 7. Admin Web Analytics Skeleton
 */
export function AdminAnalyticsSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Header Skeleton */}
      <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="h-4 w-32 bg-black/10 dark:bg-white/10 rounded-md" />
          <div className="h-6 w-60 bg-black/10 dark:bg-white/10 rounded-xl" />
        </div>
        <div className="h-10 w-36 bg-black/10 dark:bg-white/10 rounded-2xl" />
      </div>

      {/* 4 Analytics KPI Cards */}
      <StatsGridSkeleton count={4} />

      {/* Chart and Device Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ChartCardSkeleton />
        </div>
        <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 space-y-4">
          <div className="h-4 w-36 bg-black/10 dark:bg-white/10 rounded-md" />
          <div className="h-44 bg-black/5 dark:bg-white/5 rounded-2xl flex items-center justify-center">
            <div className="w-28 h-28 rounded-full border-4 border-black/10 dark:border-white/10" />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 8. Form / Account Settings Skeleton
 */
export function AdminFormSkeleton() {
  return (
    <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 animate-pulse">
      <div className="space-y-2 pb-4 border-b border-black/10 dark:border-white/10">
        <div className="h-6 w-52 bg-black/10 dark:bg-white/10 rounded-xl" />
        <div className="h-3.5 w-80 bg-black/10 dark:bg-white/10 rounded-md" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="space-y-2">
            <div className="h-3 w-28 bg-black/10 dark:bg-white/10 rounded-md" />
            <div className="h-11 w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl" />
          </div>
        ))}
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-black/10 dark:border-white/10">
        <div className="h-11 w-28 bg-black/10 dark:bg-white/10 rounded-2xl" />
        <div className="h-11 w-36 bg-black/10 dark:bg-white/10 rounded-2xl" />
      </div>
    </div>
  );
}

/**
 * 9. Complete Dashboard Full Layout Skeleton (for Suspense / initial page loads)
 */
export function AdminFullDashboardSkeleton() {
  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-[#050505] flex">
      {/* Sidebar Skeleton (Desktop) */}
      <aside className="hidden lg:flex w-72 flex-col bg-white dark:bg-[#000000] border-r border-black/10 dark:border-white/10 p-5 space-y-6 shrink-0 animate-pulse">
        {/* Brand Logo */}
        <div className="flex items-center gap-3 px-2">
          <div className="w-10 h-10 rounded-2xl bg-black/10 dark:bg-white/10" />
          <div className="space-y-1.5">
            <div className="h-4 w-28 bg-black/10 dark:bg-white/10 rounded-md" />
            <div className="h-2.5 w-16 bg-black/10 dark:bg-white/10 rounded-md" />
          </div>
        </div>

        {/* Nav Links */}
        <div className="space-y-2 pt-4 flex-1">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-3 p-3 rounded-2xl bg-black/5 dark:bg-white/5"
            >
              <div className="w-5 h-5 rounded-lg bg-black/10 dark:bg-white/10" />
              <div className="h-3.5 w-32 bg-black/10 dark:bg-white/10 rounded-md" />
            </div>
          ))}
        </div>

        {/* User Card */}
        <div className="p-3 rounded-2xl bg-black/5 dark:bg-white/5 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-black/10 dark:bg-white/10" />
          <div className="space-y-1 flex-1">
            <div className="h-3 w-24 bg-black/10 dark:bg-white/10 rounded-md" />
            <div className="h-2 w-16 bg-black/10 dark:bg-white/10 rounded-md" />
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header Navbar Skeleton */}
        <header className="h-16 bg-white dark:bg-[#000000] border-b border-black/10 dark:border-white/10 px-6 flex items-center justify-between gap-4 animate-pulse">
          <div className="h-9 w-64 max-w-xs bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl" />
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-black/10 dark:bg-white/10" />
            <div className="w-9 h-9 rounded-full bg-black/10 dark:bg-white/10" />
            <div className="h-9 w-32 rounded-full bg-black/10 dark:bg-white/10" />
          </div>
        </header>

        {/* Page Content Skeleton */}
        <main className="flex-1 p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          <AdminOverviewSkeleton />
        </main>
      </div>
    </div>
  );
}
