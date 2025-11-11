"use client";

import { useStore } from "@/lib/store";
import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";

export default function TabRouter() {
  const { selectedTab, wallet } = useStore();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!wallet) {
      router.push("/");
      return;
    }

    // Don't interfere when user is on match detail pages
    // Let them navigate freely without automatic redirects
    if (pathname.startsWith("/match/")) {
      return;
    }

    const pathMap = {
      predictions: "/predictions",
      "my-predictions": "/my-predictions",
      leaderboard: "/leaderboard",
      profile: "/profile",
    };

    const targetPath = pathMap[selectedTab];

    // Only navigate if there's a target path and we're not already on it
    if (targetPath && pathname !== targetPath) {
      router.push(targetPath);
    }
  }, [selectedTab, router, pathname, wallet]);

  return null;
}
