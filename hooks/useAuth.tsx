"use client";

import { User } from "@/types/user";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export function OnUrlChange({ user }: { user: User | null }) {
  const [loading, setLoading] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const refreshUser = async () => {
    const res = await fetch("/api/auth/refresh", {
      method: "POST",
    });
    return await res.json();
  };

  useEffect(() => {
    if (user && !loading) {
      setLoading(true);
      refreshUser()
        .then((data) => {})
        .catch((err) => console.error("Failed to refresh user", err))
        .finally(() => setLoading(false));
    }
  }, [pathname, searchParams.toString(), user]);

  return <></>;
}
