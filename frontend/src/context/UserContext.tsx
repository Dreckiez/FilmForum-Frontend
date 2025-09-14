"use client";

import React, {createContext, useEffect, useContext, useState, ReactNode} from "react";
import { useRouter } from "next/navigation";
import { useNotification } from "./NotificationContext";

interface Profile {
    id: number;
    username: string;
    email: string;
    first_name: string;
    last_name: string;
    role: string;
    review_count: number;
    rating_count: number;
    blog_count: number;
    comment_count: number;
    avatar: string;
    gender: string;
    biography: string;
}

interface UserContextType {
    user: Profile | null;
    setUser: React.Dispatch<React.SetStateAction<Profile | null>>;
    isLoggedIn: boolean;
    fetchUserProfile: () => void;
    logout: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<Profile | null>(null);

    const { addNotification } = useNotification();
    const router = useRouter();

    // const [isLoggedIn, setIsLoggedIn] = useState(false);
    const isLoggedIn = !!user

    const fetchUserProfile = async () => {
        const res = await fetch(`/api/users/me`, {
            method: 'GET',
            credentials: "include",
        });

        if (res.ok) {
            const profile_data = await res.json();
            setUser(profile_data.message.message ?? null);

            if (profile_data.message.expires_at) {
                const expiryTime = profile_data.message.expires_at * 1000;
                const timeout = expiryTime - Date.now();
                setTimeout(() => {
                    setUser(null);
                }, timeout);
            }
        }
        else if (res.status === 401) {
            // Session expired
            setUser(null);
        }
    }

    // Try fetching user info on mount
    useEffect(() => {
        fetchUserProfile();
    }, []);

    const logout = async () => {
        const res = await fetch('/api/auth/logout', {
            method: 'POST',
            credentials: 'include',
        });

        const data = await res.json();

        if (data.success) {
            setUser(null);
            addNotification("Logout Successfully!", "success");
            setTimeout(() => {
                router.push('/');
                router.refresh();
            }, 500);
        }
        else {
            // alert(data.message || 'Logout failed');
            addNotification(`${data.message.detail ?? 'Logout failed'}`, "error");
        }
    };

    return (
        <UserContext.Provider value={{ user, setUser, isLoggedIn, fetchUserProfile, logout }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) throw new Error("useUser must be used within a UserProvider");
    return context;
};
