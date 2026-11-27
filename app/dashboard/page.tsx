"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth, getDashboardPath } from "@/context/AuthContext";
import { AdminFullDashboardSkeleton } from "@/components/dashboard/admin/AdminSkeletons";

export default function DashboardIndexPage() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated || !user) {
        router.replace("/login");
      } else {
        const targetPath = getDashboardPath(user.role);
        router.replace(targetPath);
      }
    }
  }, [isLoading, isAuthenticated, user, router]);

  return <AdminFullDashboardSkeleton />;
}
