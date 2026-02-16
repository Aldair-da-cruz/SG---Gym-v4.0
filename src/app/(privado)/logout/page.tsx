"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
// import { cookies } from "next/headers";

export default function LogOut() {
  const router = useRouter();

  useEffect(() => {
    const handleLogout = async () => {
      try {
        // Call logout API endpoint
        await fetch("/api/logout", {
          method: "POST",
        });

        // Clear localStorage
        localStorage.clear();
        
        // Clear sessionStorage
        sessionStorage.clear();

        
        
        // // Clear cookies
        // document.cookie.split(";").forEach((c) => {
        //   document.cookie = c
        //     .replace(/^ +/, "")
        //     .replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/");
        // });

        // // Specifically clear user and user_id cookies
        // document.cookie = "user=;expires=" + new Date().toUTCString() + ";path=/";
        // document.cookie = "user_id=;expires=" + new Date().toUTCString() + ";path=/";

        // Redirect to login page
        router.push("/auth/login");
      } catch (error) {
        console.error("Error during logout:", error);
        // Still redirect to login page even if there's an error
        router.push("/auth/login");
      }
    };

    handleLogout();
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
    </div>
  );
}
