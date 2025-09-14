"use client";

import { useEffect, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";

interface AdminRouteProps {
    children: ReactNode;
    redirectTo?: string;
}

export default function AdminRoute({ 
    children, 
    redirectTo = "/" 
}: AdminRouteProps) {
    const { isLoggedIn, user } = useUser();
    const router = useRouter();
    
    useEffect(() => {
        if (!isLoggedIn || user?.role === "user" ) {
            router.push(redirectTo);
        }
    }, [isLoggedIn, user, router, redirectTo]);
    
    // Show loading while redirecting
    if (!isLoggedIn || user?.role === "user") {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div>Redirecting...</div>
            </div>
        );
    }
    
    return <>{children}</>;
}