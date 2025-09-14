"use client";

import { useEffect, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";

interface ProtectedRouteProps {
    children: ReactNode;
    redirectTo?: string;
}

export default function ProtectedRoute({ 
    children, 
    redirectTo = "/" 
}: ProtectedRouteProps) {
    const { isLoggedIn } = useUser();
    const router = useRouter();
    
    useEffect(() => {
        if (!isLoggedIn) {
            router.push(redirectTo);
        }
    }, [isLoggedIn, router, redirectTo]);
    
    // Show loading while redirecting
    if (!isLoggedIn) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div>Redirecting...</div>
            </div>
        );
    }
    
    return <>{children}</>;
}