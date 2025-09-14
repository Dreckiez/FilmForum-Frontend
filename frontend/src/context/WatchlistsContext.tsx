"use client";

import React, {createContext, useEffect, useContext, useState, ReactNode} from "react";

export interface Movie {
    movie_id: number;
    title: string;
    overview: string;
    poster_path: string;
    release_date: string;
    average_rating: number;
    is_watched: boolean;
}

export interface WLItems {
    id: number;
    movie: Movie;
}

export interface Watchlist {
    id: number;
    name: string;
    user: string;
    items: WLItems[];
    created_at: string;
}

export interface WatchlistsMetadata {
    id: number;
    name: string;
    created_at: string;
    updated_at: string;
    first_poster: string;
}

interface WatchlistContextType {
    watchlists: Watchlist[];
    setWatchlists: React.Dispatch<React.SetStateAction<Watchlist[]>>;
    watchlistsMetadata: WatchlistsMetadata[];
    setWatchlistsMetadata: React.Dispatch<React.SetStateAction<WatchlistsMetadata[]>>;
    fetchWLMeta: () => void;
    fetchWL: (watchlistID: number | string) => void;
    removeWL: (watchlistID: number | string) => void;
}

const WatchlistContext = createContext<WatchlistContextType | undefined>(undefined);

export const WatchlistProvider = ({ children }: { children: ReactNode }) => {
    const [watchlistsMetadata, setWatchlistsMetadata] = useState<WatchlistsMetadata[]>([]);
    const [watchlists, setWatchlists] = useState<Watchlist[]>([]);

    const fetchWLMeta = async () => {
        const res = await fetch(`/api/watchlist/get/all`, {
            method: 'GET',
            credentials: "include",
        });

        if (res.ok) {
            const wl_metadata = await res.json();
            setWatchlistsMetadata(wl_metadata.message.results);
        }
    }

    const fetchWL = async (watchlistID: number | string) => {
        const res = await fetch(`/api/watchlist/get/single/?watchlistID=${watchlistID}`, {
            method: 'GET',
            credentials: "include",
        });

        if (res.ok) {
            const wl_data = await res.json();
            setWatchlists(prev => {
                // Check if watchlist already exists
                const existingIndex = prev.findIndex(wl => wl.id === Number(watchlistID));
                
                if (existingIndex !== -1) {
                    // Update existing watchlist
                    const updated = [...prev];
                    updated[existingIndex] = wl_data.message;
                    return updated;
                } else {
                    // Add new watchlist
                    return [...prev, wl_data.message];
                }
            });
        }
    }

    const removeWL = async (watchlistID: number | string) => {
        setWatchlists(prev => prev.filter(item => item.id !== Number(watchlistID)));
    }

    useEffect(() => {
        fetchWLMeta();
    }, [])

    return (
        <WatchlistContext.Provider value={{watchlists, setWatchlists, watchlistsMetadata, setWatchlistsMetadata, fetchWLMeta, fetchWL, removeWL}}>
            {children}
        </WatchlistContext.Provider>
    )
}

export const useWatchlists = () => {
    const context = useContext(WatchlistContext);
    if (!context) {
        throw new Error("useWatchlists must be used within a WatchlistProvider");
    }
    return context;
}