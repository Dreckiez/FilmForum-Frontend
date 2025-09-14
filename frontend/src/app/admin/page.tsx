"use client";

import AdminDashboardTab from "@/components/AdminDashboardTab";
import { useEffect, useState, useRef } from "react";
import { useNotification } from "@/context/NotificationContext";
import AdminRoute from "@/components/AdminRoute";
import { useUser } from "@/context/UserContext";

type Metrics = {
    action: string,
    total: number,
}

type EntityStats = {
    movie_count: number,
    review_count: number,
    rating_count: number,
    blog_count: number,
    total_users: number,
    active_users: number,
}


export default function AdminDashboard() {
    const [statsType, setStatsType] = useState("Entity"); // "Entity" or "Action"
    const [actionSubtype, setActionSubtype] = useState("Movie"); // "Movie" or "Blog" (only when statsType is "Action")
    const [period, setPeriod] = useState("Total"); // "Day", "Month", "Year", "Total", "Custom"
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    const [isStatsDropdownOpen, setIsStatsDropdownOpen] = useState(false);
    const [isActionDropdownOpen, setIsActionDropdownOpen] = useState(false);
    const [isPeriodDropdownOpen, setIsPeriodDropdownOpen] = useState(false);
    
    // Refs for click outside detection
    const statsDropdownRef = useRef<HTMLDivElement>(null);
    const actionDropdownRef = useRef<HTMLDivElement>(null);
    const periodDropdownRef = useRef<HTMLDivElement>(null);

    const [entityStats, setEntityStats] = useState<EntityStats | null>(null);
    const [movieMetrics, setMovieMetrics] = useState<Metrics[]>([]);
    const [blogMetrics, setBlogMetrics] = useState<Metrics[]>([]);

    const { addNotification } = useNotification();

    const { user } = useUser();

    // Close dropdowns when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (statsDropdownRef.current && !statsDropdownRef.current.contains(event.target as Node)) {
                setIsStatsDropdownOpen(false);
            }
            if (actionDropdownRef.current && !actionDropdownRef.current.contains(event.target as Node)) {
                setIsActionDropdownOpen(false);
            }
            if (periodDropdownRef.current && !periodDropdownRef.current.contains(event.target as Node)) {
                setIsPeriodDropdownOpen(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleStatsTypeChange = (type: string) => {
        setStatsType(type);
        setIsStatsDropdownOpen(false);
        // Reset action subtype when switching to Entity
        if (type === "Entity") {
            setActionSubtype("Movie");
        }
    };

    // Handle action subtype change
    const handleActionSubtypeChange = (subtype: string) => {
        setActionSubtype(subtype);
        setIsActionDropdownOpen(false);
    };

    // Handle period change
    const handlePeriodChange = (newPeriod: string) => {
        setPeriod(newPeriod);
        setIsPeriodDropdownOpen(false);
        // Clear dates if not custom period
        if (newPeriod !== "Custom") {
            setStartDate("");
            setEndDate("");
        }
    };

    // Add this useEffect to your component
    useEffect(() => {
        const fetchStatsData = async () => {
            try {
                // Build query parameters based on selections
                if (statsType === "Entity") {
                    // Make API call
                    const response = await fetch(`/api/admin/stats/overview?period=${period.toLocaleLowerCase() === "total" ? "all" : period.toLocaleLowerCase()}&start_date=${startDate}&end_date=${endDate}`, {
                        method: 'GET',
                        credentials: 'include',
                        headers: {
                            'Content-Type': 'application/json',
                        }
                    });
                    
                    if (response.ok) {
                        const data = await response.json();
                        setEntityStats(data.message);
                        addNotification("Stats Loaded", "success");
                    } else {
                        addNotification("Error Loading Stats", "error");
                    }
                }
                else {
                    if (actionSubtype === "Movie"){
                        const response = await fetch(`/api/admin/stats/metrics?type=Movie`, {
                            method: 'GET',
                            credentials: 'include',
                            headers: {
                                'Content-Type': 'application/json',
                            }
                        });
                        
                        if (response.ok) {
                            const data = await response.json();
                            setMovieMetrics(data.message);
                            addNotification("Stats Loaded", "success");
                        } else {
                            addNotification("Error Loading Stats", "error");
                        }
                    }
                    else {
                        const response = await fetch(`/api/admin/stats/metrics?type=Blog`, {
                            method: 'GET',
                            credentials: 'include',
                            headers: {
                                'Content-Type': 'application/json',
                            }
                        });
                        
                        if (response.ok) {
                            const data = await response.json();
                            setBlogMetrics(data.message);
                            addNotification("Stats Loaded", "success");
                        } else {
                            addNotification("Error Loading Stats", "error");
                        }
                    }
                }
                
            } catch (error) {
                addNotification("Error Loading Stats", "error");
            }
        };

        // Only fetch if we have all required selections
        const shouldFetch = statsType && period && (
            statsType === "Entity" || 
            (statsType === "Action" && actionSubtype)
        ) && (
            period !== "Custom" || 
            (period === "Custom" && startDate && endDate)
        ) && user?.role && user?.role === "admin";

        if (shouldFetch) {
            fetchStatsData();
        }
    }, [statsType, actionSubtype, period, startDate, endDate, user?.role]);

    return (
        <>
            <AdminRoute>
                <div className="w-[100vw] flex justify-center">
                    <div className="w-[79rem] h-fit flex flex-col items-center mt-[5rem] gap-[2rem]">
                        <div className="flex relative mr-auto items-center gap-1 mb-[1rem]">
                            <svg width="2.0625rem" height="2.0625rem" viewBox="0 0 33 33" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M16.5 31.625C8.85913 29.9269 2.75 22.7178 2.75 15.125V6.875L16.5 1.375L30.25 6.875V15.125C30.25 22.7205 24.1409 29.9269 16.5 31.625ZM5.5 8.25V15.125C5.57858 18.3042 6.69675 21.37 8.68337 23.8533C10.67 26.3366 13.4156 28.1005 16.5 28.875C19.5844 28.1005 22.33 26.3366 24.3166 23.8533C26.3033 21.37 27.4214 18.3042 27.5 15.125V8.25L16.5 4.125L5.5 8.25Z" fill="white"/>
                                <path d="M16.5 15.125C18.3985 15.125 19.9375 13.586 19.9375 11.6875C19.9375 9.78902 18.3985 8.25 16.5 8.25C14.6015 8.25 13.0625 9.78902 13.0625 11.6875C13.0625 13.586 14.6015 15.125 16.5 15.125Z" fill="white"/>
                                <path d="M9.625 20.625C10.3025 21.8602 11.2962 22.8931 12.5042 23.618C13.7123 24.3428 15.0913 24.7335 16.5 24.75C17.9087 24.7335 19.2877 24.3428 20.4958 23.618C21.7038 22.8931 22.6975 21.8602 23.375 20.625C23.3406 18.018 18.7798 16.5 16.5 16.5C14.2079 16.5 9.65938 18.018 9.625 20.625Z" fill="white"/>
                            </svg>
                            <p className="font-inter_bold text-[30px]">{user?.role === "moderator" ? "Moderator" : "Admin"} dashboard</p>
                            <p className="absolute text-[#a2a2a2] bottom-[-1rem] left-[2.3rem] whitespace-nowrap">{user?.role === "moderator" ? "Manage pending and reported items" : "Manage users, content and statistics"}</p>
                        </div>
                        
                        {user?.role === "admin" && (
                            <>
                                <div className="flex gap-[1rem] mr-auto">
                                    <div className="relative" ref={statsDropdownRef}>
                                        <button
                                            onClick={() => setIsStatsDropdownOpen(!isStatsDropdownOpen)}
                                            className="w-[6rem] bg-[#00000040] border border-[#5b5b5b] border-[0.1rem] rounded-[0.4rem] py-[0.2rem] px-[0.75rem] flex justify-between items-center cursor-pointer shadow-[0_0.5rem_0.5rem_rgba(0,0,0,0.4)] hover:border-[#a2a2a2] text-white"
                                        >
                                            {statsType}
                                            <svg 
                                                width="0.52rem" 
                                                height="0.375rem" 
                                                viewBox="0 0 9 6" 
                                                fill="none" 
                                                className={`transition-transform ${isStatsDropdownOpen ? 'rotate-180' : ''}`}
                                            >
                                                <path d="M4.5 5.5L8.39711 0.25H0.602886L4.5 5.5Z" fill="white"/>
                                            </svg>
                                        </button>
                                        
                                        {isStatsDropdownOpen && (
                                            <div className="absolute top-full left-0 mt-1 bg-[#2b2b2b] border border-[#5b5b5b] rounded-[0.4rem] shadow-lg z-50 min-w-full">
                                                <div className="py-2">
                                                    <button
                                                        onClick={() => handleStatsTypeChange("Entity")}
                                                        className="w-full px-3 py-2 text-left hover:bg-[#3b3b3b] text-white"
                                                    >
                                                        Entity
                                                    </button>
                                                    <button
                                                        onClick={() => handleStatsTypeChange("Action")}
                                                        className="w-full px-3 py-2 text-left hover:bg-[#3b3b3b] text-white"
                                                    >
                                                        Action
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {statsType === "Action" && (
                                        <div ref={actionDropdownRef} className="relative">
                                            <button
                                                onClick={() => setIsActionDropdownOpen(!isActionDropdownOpen)}
                                                className="w-[6rem] bg-[#00000040] border border-[#5b5b5b] border-[0.1rem] rounded-[0.4rem] py-[0.2rem] px-[0.75rem] flex justify-between items-center cursor-pointer shadow-[0_0.5rem_0.5rem_rgba(0,0,0,0.4)] hover:border-[#a2a2a2] text-white"
                                            >
                                                {actionSubtype}
                                                <svg 
                                                    width="0.52rem" 
                                                    height="0.375rem" 
                                                    viewBox="0 0 9 6" 
                                                    fill="none"
                                                    className={`transition-transform ${isActionDropdownOpen ? 'rotate-180' : ''}`}
                                                >
                                                    <path d="M4.5 5.5L8.39711 0.25H0.602886L4.5 5.5Z" fill="white"/>
                                                </svg>
                                            </button>
                                            
                                            {isActionDropdownOpen && (
                                                <div className="absolute top-full left-0 mt-1 bg-[#2b2b2b] border border-[#5b5b5b] rounded-[0.4rem] shadow-lg z-50 min-w-full">
                                                    <div className="py-2">
                                                        <button
                                                            onClick={() => handleActionSubtypeChange("Movie")}
                                                            className="w-full px-3 py-2 text-left hover:bg-[#3b3b3b] text-white"
                                                        >
                                                            Movie
                                                        </button>
                                                        <button
                                                            onClick={() => handleActionSubtypeChange("Blog")}
                                                            className="w-full px-3 py-2 text-left hover:bg-[#3b3b3b] text-white"
                                                        >
                                                            Blog
                                                        </button>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    {/* Period Dropdown */}
                                    {statsType === "Entity" && (
                                        <div ref={periodDropdownRef} className="relative">
                                            <button
                                                onClick={() => setIsPeriodDropdownOpen(!isPeriodDropdownOpen)}
                                                className={`${isPeriodDropdownOpen ? "w-[19rem]" : "w-[11rem]"} min-w-[11rem] w-fit bg-[#00000040] border border-[#5b5b5b] border-[0.1rem] rounded-[0.4rem] py-[0.2rem] px-[0.75rem] flex justify-between items-center cursor-pointer shadow-[0_0.5rem_0.5rem_rgba(0,0,0,0.4)] hover:border-[#a2a2a2] text-white`}
                                                style={{transition: `width 100ms ease-in-out`}}
                                            >
                                                {period === "Custom" && startDate && endDate 
                                                    ? `${startDate} - ${endDate}`
                                                    : period
                                                }
                                                <svg 
                                                    width="0.52rem" 
                                                    height="0.375rem" 
                                                    viewBox="0 0 9 6" 
                                                    fill="none"
                                                    className={`transition-transform ml-2 ${isPeriodDropdownOpen ? 'rotate-180' : ''}`}
                                                >
                                                    <path d="M4.5 5.5L8.39711 0.25H0.602886L4.5 5.5Z" fill="white"/>
                                                </svg>
                                            </button>
                                            
                                            {isPeriodDropdownOpen && (
                                                <div className="absolute top-full left-0 mt-1 bg-[#2b2b2b] border border-[#5b5b5b] rounded-[0.4rem] shadow-lg z-50 min-w-full">
                                                    <div className="py-2">
                                                        <button
                                                            onClick={() => handlePeriodChange("Day")}
                                                            className="w-full px-3 py-2 text-left hover:bg-[#3b3b3b] text-white"
                                                        >
                                                            Day
                                                        </button>
                                                        <button
                                                            onClick={() => handlePeriodChange("Month")}
                                                            className="w-full px-3 py-2 text-left hover:bg-[#3b3b3b] text-white"
                                                        >
                                                            Month
                                                        </button>
                                                        <button
                                                            onClick={() => handlePeriodChange("Year")}
                                                            className="w-full px-3 py-2 text-left hover:bg-[#3b3b3b] text-white"
                                                        >
                                                            Year
                                                        </button>
                                                        <button
                                                            onClick={() => handlePeriodChange("Total")}
                                                            className="w-full px-3 py-2 text-left hover:bg-[#3b3b3b] text-white"
                                                        >
                                                            Total
                                                        </button>
                                                        <div className="px-3 py-2 border-t border-[#5b5b5b] mt-1">
                                                            <div className="flex gap-1 items-center">
                                                                <input 
                                                                    type="date" 
                                                                    value={startDate}
                                                                    onChange={(e) => {
                                                                        setStartDate(e.target.value);
                                                                        setPeriod("Custom");
                                                                    }}
                                                                    className="bg-[#1a1a1a] border border-[#5b5b5b] rounded px-2 py-1 text-white text-xs"
                                                                />
                                                                <span className="text-white">-</span>
                                                                <input 
                                                                    type="date" 
                                                                    value={endDate}
                                                                    onChange={(e) => {
                                                                        setEndDate(e.target.value);
                                                                        setPeriod("Custom");
                                                                    }}
                                                                    className="bg-[#1a1a1a] border border-[#5b5b5b] rounded px-2 py-1 text-white text-xs"
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                    )}
                                </div>

                                <div className="w-[79rem] h-fit flex justify-center">
                                    <div className="w-[79rem] gap-[5.5rem] flex-wrap justify-center relative gap-y-[2rem] flex">
                                        {statsType === "Entity" && (
                                            <div className="w-[15.625rem] h-[7.8125rem] rounded-[.95rem] flex flex-col justify-center items-center font-inter" style={{border: `0.15rem solid #5b5b5b`}}>
                                                <svg width="2.1rem" height="2.3rem" viewBox="0 0 33 35" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M16.0448 0C24.9063 0 32.0896 7.18325 32.0896 16.0448C32.0919 18.4538 31.5506 20.8322 30.506 23.003C29.4615 25.1737 27.9406 27.0808 26.0567 28.5822L25.6733 28.8806H28.8806C29.2896 28.8811 29.6829 29.0377 29.9803 29.3184C30.2777 29.5991 30.4566 29.9828 30.4806 30.3911C30.5045 30.7993 30.3717 31.2013 30.1092 31.5149C29.8468 31.8285 29.4744 32.0301 29.0684 32.0784L28.8806 32.0896H16.0448C7.18325 32.0896 0 24.9063 0 16.0448C0 7.18325 7.18325 0 16.0448 0ZM16.0448 3.20896C12.6405 3.20896 9.37567 4.5613 6.96849 6.96849C4.5613 9.37567 3.20896 12.6405 3.20896 16.0448C3.20896 19.4491 4.5613 22.7139 6.96849 25.1211C9.37567 27.5283 12.6405 28.8806 16.0448 28.8806C19.4491 28.8806 22.7139 27.5283 25.1211 25.1211C27.5283 22.7139 28.8806 19.4491 28.8806 16.0448C28.8806 12.6405 27.5283 9.37567 25.1211 6.96849C22.7139 4.5613 19.4491 3.20896 16.0448 3.20896ZM16.0448 19.2538C16.8959 19.2538 17.7121 19.5918 18.3139 20.1936C18.9157 20.7954 19.2538 21.6116 19.2538 22.4627C19.2538 23.3138 18.9157 24.13 18.3139 24.7318C17.7121 25.3336 16.8959 25.6717 16.0448 25.6717C15.1937 25.6717 14.3775 25.3336 13.7757 24.7318C13.1739 24.13 12.8358 23.3138 12.8358 22.4627C12.8358 21.6116 13.1739 20.7954 13.7757 20.1936C14.3775 19.5918 15.1937 19.2538 16.0448 19.2538ZM9.62688 12.8358C10.4779 12.8358 11.2942 13.1739 11.896 13.7757C12.4977 14.3775 12.8358 15.1937 12.8358 16.0448C12.8358 16.8959 12.4977 17.7121 11.896 18.3139C11.2942 18.9157 10.4779 19.2538 9.62688 19.2538C8.77581 19.2538 7.9596 18.9157 7.3578 18.3139C6.756 17.7121 6.41792 16.8959 6.41792 16.0448C6.41792 15.1937 6.756 14.3775 7.3578 13.7757C7.9596 13.1739 8.77581 12.8358 9.62688 12.8358ZM22.4627 12.8358C23.3138 12.8358 24.13 13.1739 24.7318 13.7757C25.3336 14.3775 25.6717 15.1937 25.6717 16.0448C25.6717 16.8959 25.3336 17.7121 24.7318 18.3139C24.13 18.9157 23.3138 19.2538 22.4627 19.2538C21.6116 19.2538 20.7954 18.9157 20.1936 18.3139C19.5918 17.7121 19.2538 16.8959 19.2538 16.0448C19.2538 15.1937 19.5918 14.3775 20.1936 13.7757C20.7954 13.1739 21.6116 12.8358 22.4627 12.8358ZM16.0448 6.41792C16.8959 6.41792 17.7121 6.756 18.3139 7.3578C18.9157 7.9596 19.2538 8.77581 19.2538 9.62688C19.2538 10.4779 18.9157 11.2942 18.3139 11.896C17.7121 12.4977 16.8959 12.8358 16.0448 12.8358C15.1937 12.8358 14.3775 12.4977 13.7757 11.896C13.1739 11.2942 12.8358 10.4779 12.8358 9.62688C12.8358 8.77581 13.1739 7.9596 13.7757 7.3578C14.3775 6.756 15.1937 6.41792 16.0448 6.41792Z" fill="white"/>
                                                </svg>
                                                <p className="font-inter_bold text-[25px]">{entityStats?.movie_count}</p>
                                                <p>Total movie</p>
                                            </div>
                                        )}
                        
                                        {(statsType === "Entity" || (statsType === "Action" && actionSubtype === "Movie")) && (
                                            <div className="w-[15.625rem] h-[7.8125rem] rounded-[.95rem] flex flex-col justify-center items-center font-inter" style={{border: `0.15rem solid #5b5b5b`}}>
                                                <svg width="2.125rem" height="1.9375rem" viewBox="0 0 34 31" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M17 5.34738L19.2534 9.37196L24.0714 10.0175L20.5357 12.9553L21.7143 17.3027L17 14.8573L12.2857 17.3027L13.4643 12.9553L9.92857 10.0175L14.8786 9.37196L17 5.34738Z" fill="white"/>
                                                    <path d="M19.046 29.2579C18.092 30.733 16 29.8422 17 28.1711C18 26.5 21.7143 20.5632 21.7143 20.5632H28.7857C29.0954 20.5636 29.4021 20.5077 29.6883 20.3986C29.9745 20.2895 30.2345 20.1294 30.4535 19.9275C30.6725 19.7256 30.8461 19.4858 30.9644 19.2218C31.0827 18.9579 31.1433 18.6751 31.1429 18.3895V5.34738C31.1433 5.0618 31.0827 4.77895 30.9644 4.51503C30.8461 4.25112 30.6725 4.01132 30.4535 3.80939C30.2345 3.60746 29.9745 3.44736 29.6883 3.33828C29.4021 3.22919 29.0954 3.17326 28.7857 3.17369H5.21429C4.90461 3.17326 4.59789 3.22919 4.3117 3.33828C4.0255 3.44736 3.76547 3.60746 3.5465 3.80939C3.32752 4.01132 3.15391 4.25112 3.03562 4.51503C2.91733 4.77895 2.85668 5.0618 2.85714 5.34738V18.3895C2.85668 18.6751 2.91733 18.9579 3.03562 19.2218C3.15391 19.4858 3.32752 19.7256 3.5465 19.9275C3.76547 20.1294 4.0255 20.2895 4.3117 20.3986C4.59789 20.5077 4.90461 20.5636 5.21429 20.5632H17.3214L15.8214 22.7369H5.21429C3.96398 22.7369 2.76488 22.2789 1.88078 21.4636C0.996682 20.6483 0.5 19.5425 0.5 18.3895V5.34738C0.5 4.19438 0.996682 3.08861 1.88078 2.27332C2.76488 1.45803 3.96398 1 5.21429 1H28.7857C30.036 1 31.2351 1.45803 32.1192 2.27332C33.0033 3.08861 33.5 4.19438 33.5 5.34738V18.3895C33.5 19.5425 33.0033 20.6483 32.1192 21.4636C31.2351 22.2789 30.036 22.7369 28.7857 22.7369H23.0873C23.0873 22.7369 20 27.7829 19.046 29.2579Z" fill="white"/>
                                                    <path d="M17 5.34738L19.2534 9.37196L24.0714 10.0175L20.5357 12.9553L21.7143 17.3027L17 14.8573L12.2857 17.3027L13.4643 12.9553L9.92857 10.0175L14.8786 9.37196L17 5.34738Z" stroke="white"/>
                                                    <path d="M19.046 29.2579C18.092 30.733 16 29.8422 17 28.1711C18 26.5 21.7143 20.5632 21.7143 20.5632H28.7857C29.0954 20.5636 29.4021 20.5077 29.6883 20.3986C29.9745 20.2895 30.2345 20.1294 30.4535 19.9275C30.6725 19.7256 30.8461 19.4858 30.9644 19.2218C31.0827 18.9579 31.1433 18.6751 31.1429 18.3895V5.34738C31.1433 5.0618 31.0827 4.77895 30.9644 4.51503C30.8461 4.25112 30.6725 4.01132 30.4535 3.80939C30.2345 3.60746 29.9745 3.44736 29.6883 3.33828C29.4021 3.22919 29.0954 3.17326 28.7857 3.17369H5.21429C4.90461 3.17326 4.59789 3.22919 4.3117 3.33828C4.0255 3.44736 3.76547 3.60746 3.5465 3.80939C3.32752 4.01132 3.15391 4.25112 3.03562 4.51503C2.91733 4.77895 2.85668 5.0618 2.85714 5.34738V18.3895C2.85668 18.6751 2.91733 18.9579 3.03562 19.2218C3.15391 19.4858 3.32752 19.7256 3.5465 19.9275C3.76547 20.1294 4.0255 20.2895 4.3117 20.3986C4.59789 20.5077 4.90461 20.5636 5.21429 20.5632H17.3214L15.8214 22.7369H5.21429C3.96398 22.7369 2.76488 22.2789 1.88078 21.4636C0.996682 20.6483 0.5 19.5425 0.5 18.3895V5.34738C0.5 4.19438 0.996682 3.08861 1.88078 2.27332C2.76488 1.45803 3.96398 1 5.21429 1H28.7857C30.036 1 31.2351 1.45803 32.1192 2.27332C33.0033 3.08861 33.5 4.19438 33.5 5.34738V18.3895C33.5 19.5425 33.0033 20.6483 32.1192 21.4636C31.2351 22.2789 30.036 22.7369 28.7857 22.7369H23.0873C23.0873 22.7369 20 27.7829 19.046 29.2579Z" stroke="white"/>
                                                </svg>
                                                <p className="font-inter_bold text-[25px]">{statsType === "Entity" ? entityStats?.review_count : movieMetrics.find(metric => metric.action === "review")?.total}</p>
                                                <p>Total reviews</p>
                                            </div>
                                        )}
                                        
                                        {(statsType === "Entity" || (statsType === "Action" && actionSubtype === "Movie")) && (
                                            <div className="w-[15.625rem] h-[7.8125rem] rounded-[.95rem] flex flex-col justify-center items-center font-inter" style={{border: `0.15rem solid #5b5b5b`}}>
                                                <svg width="1.875rem" height="1.875rem" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M15 29.875C23.2152 29.875 29.875 23.2152 29.875 15C29.875 6.78476 23.2152 0.125 15 0.125C6.78476 0.125 0.125 6.78476 0.125 15C0.125 23.2152 6.78476 29.875 15 29.875Z" fill="#6b6b6b"/>
                                                    <path d="M15.0002 5.79175L17.7627 11.3876L23.9252 12.3084L19.4627 16.6292L20.5252 22.7917L15.0002 19.8876L9.4752 22.7917L10.5377 16.6292L6.0752 12.3084L12.2377 11.3876L15.0002 5.79175Z" fill="white"/>
                                                </svg>
                                                <p className="font-inter_bold text-[25px]">{statsType === "Entity" ? entityStats?.rating_count : movieMetrics.find(metric => metric.action === "rating")?.total}</p>
                                                <p>Total ratings</p>
                                            </div>
                                        )}
                                        
                                        {statsType === "Entity" && (
                                            <div className="w-[15.625rem] h-[7.8125rem] rounded-[.95rem] flex flex-col justify-center items-center font-inter" style={{border: `0.15rem solid #5b5b5b`}}>
                                                <svg width="32" height="33" viewBox="0 0 32 33" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0.5 26.8333H13.4167V29.4167H0.5V26.8333ZM0.5 19.0833H13.4167V21.6667H0.5V19.0833ZM28.9167 13.9167H3.08333C2.39819 13.9167 1.74111 13.6445 1.25664 13.16C0.772172 12.6756 0.5 12.0185 0.5 11.3333V3.58333C0.5 2.89819 0.772172 2.24111 1.25664 1.75664C1.74111 1.27217 2.39819 1 3.08333 1H28.9167C29.6018 1 30.2589 1.27217 30.7434 1.75664C31.2278 2.24111 31.5 2.89819 31.5 3.58333V11.3333C31.5 12.0185 31.2278 12.6756 30.7434 13.16C30.2589 13.6445 29.6018 13.9167 28.9167 13.9167ZM3.08333 3.58333V11.3333H28.9167V3.58333H3.08333ZM28.9167 32H21.1667C20.4815 32 19.8244 31.7278 19.34 31.2434C18.8555 30.7589 18.5833 30.1018 18.5833 29.4167V21.6667C18.5833 20.9815 18.8555 20.3244 19.34 19.84C19.8244 19.3555 20.4815 19.0833 21.1667 19.0833H28.9167C29.6018 19.0833 30.2589 19.3555 30.7434 19.84C31.2278 20.3244 31.5 20.9815 31.5 21.6667V29.4167C31.5 30.1018 31.2278 30.7589 30.7434 31.2434C30.2589 31.7278 29.6018 32 28.9167 32ZM21.1667 21.6667V29.4167H28.9167V21.6667H21.1667Z" fill="white" stroke="white"/>
                                                </svg>
                                                <p className="font-inter_bold text-[25px]">{entityStats?.blog_count}</p>
                                                <p>Total blog</p>
                                            </div>
                                        )}

                                        {statsType === "Entity" && (
                                            <div className="w-[15.625rem] h-[7.8125rem] rounded-[.95rem] flex flex-col justify-center items-center font-inter" style={{border: `0.15rem solid #5b5b5b`}}>
                                                <svg width="2.15rem" height="2rem" viewBox="0 0 34 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M26.7861 19.6426C28.6993 19.6427 30.5339 20.4031 31.8867 21.7559C33.2397 23.1088 34 24.9441 34 26.8574V29.7139C34 30.5423 33.3284 31.2139 32.5 31.2139C31.6716 31.2139 31 30.5423 31 29.7139V26.8574C31 25.7397 30.556 24.6673 29.7656 23.877C28.9754 23.0868 27.9036 22.6427 26.7861 22.6426H23.8613C22.7426 21.1068 21.2286 20.0156 19.5166 19.6426H26.7861ZM22.5 2.5C26.4842 2.5 29.7146 5.72972 29.7148 9.71387C29.7148 13.6982 26.4843 16.9287 22.5 16.9287C20.476 16.9286 18.648 16.0937 17.3379 14.751C18.175 14.1883 18.8962 13.4673 19.46 12.6309C20.2268 13.4302 21.3049 13.9286 22.5 13.9287C24.8275 13.9287 26.7148 12.0414 26.7148 9.71387C26.7146 7.38657 24.8273 5.5 22.5 5.5C21.7571 5.50007 21.0592 5.69274 20.4531 6.03027C20.1572 5.05137 19.6741 4.15418 19.0449 3.37988C20.071 2.81897 21.2482 2.50007 22.5 2.5Z" fill="white"/>
                                                    <path d="M24 30.2858V27.1429C24 25.4758 23.3378 23.877 22.159 22.6982C20.9802 21.5194 19.3814 20.8572 17.7143 20.8572H8.28571C6.61864 20.8572 5.01984 21.5194 3.84104 22.6982C2.66224 23.877 2 25.4758 2 27.1429V30.2858" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                                                    <path d="M13.0006 14.5714C16.4721 14.5714 19.2863 11.7572 19.2863 8.28572C19.2863 4.81421 16.4721 2 13.0006 2C9.52905 2 6.71484 4.81421 6.71484 8.28572C6.71484 11.7572 9.52905 14.5714 13.0006 14.5714Z" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                                                </svg>
                            
                                                <p className="font-inter_bold text-[25px]">{entityStats?.total_users}</p>
                                                <p>Users</p>
                                            </div>
                                        )}
                                        
                                        {statsType === "Entity" && (
                                            <div className="w-[15.625rem] h-[7.8125rem] rounded-[.95rem] flex flex-col justify-center items-center font-inter" style={{border: `0.15rem solid #5b5b5b`}}>
                                                <svg width="1.85rem" height="2rem" viewBox="0 0 30 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M16.2471 18.8574C15.7824 19.7821 15.5253 20.8055 15.5039 21.8574H8.34863C7.07946 21.8574 5.86135 22.3614 4.96387 23.2588C4.06653 24.1562 3.56257 25.3735 3.5625 26.6426V29.7861C3.56227 30.6143 2.89065 31.286 2.0625 31.2861C1.23421 31.2861 0.562726 30.6144 0.5625 29.7861V26.6426C0.562573 24.5778 1.38282 22.5977 2.84277 21.1377C4.30286 19.6777 6.2838 18.8574 8.34863 18.8574H16.2471ZM25.5625 29.7861C25.5623 30.6143 24.8906 31.286 24.0625 31.2861C23.2342 31.2861 22.5627 30.6144 22.5625 29.7861V28.998C23.4605 28.99 24.3487 28.8106 25.1787 28.4668C25.3088 28.4129 25.4362 28.3535 25.5625 28.292V29.7861ZM13.0625 0C17.3623 0.000164944 20.8486 3.4863 20.8486 7.78613C20.8484 12.0858 17.3622 15.5711 13.0625 15.5713C8.76291 15.571 5.27757 12.0857 5.27734 7.78613C5.27734 3.48635 8.76278 0.000248414 13.0625 0ZM13.0625 3C10.4196 3.00025 8.27734 5.1432 8.27734 7.78613C8.27757 10.4289 10.4198 12.571 13.0625 12.5713C15.7053 12.5711 17.8484 10.4289 17.8486 7.78613C17.8486 5.14315 15.7054 3.00016 13.0625 3Z" fill="white"/>
                                                    <path fillRule="evenodd" clipRule="evenodd" d="M22.4375 29C23.3568 29 24.267 28.8189 25.1163 28.4672C25.9656 28.1154 26.7372 27.5998 27.3872 26.9497C28.0373 26.2997 28.5529 25.5281 28.9047 24.6788C29.2564 23.8295 29.4375 22.9193 29.4375 22C29.4375 21.0807 29.2564 20.1705 28.9047 19.3212C28.5529 18.4719 28.0373 17.7003 27.3872 17.0503C26.7372 16.4002 25.9656 15.8846 25.1163 15.5328C24.267 15.1811 23.3568 15 22.4375 15C20.581 15 18.8005 15.7375 17.4878 17.0503C16.175 18.363 15.4375 20.1435 15.4375 22C15.4375 23.8565 16.175 25.637 17.4878 26.9497C18.8005 28.2625 20.581 29 22.4375 29ZM22.2571 24.8311L26.1459 20.1644L24.9513 19.1689L21.6068 23.1814L19.8763 21.4501L18.7765 22.5499L21.1098 24.8832L21.7118 25.4852L22.2571 24.8311Z" fill="white"/>
                                                </svg>
                                                
                                                <p className="font-inter_bold text-[25px]">{entityStats?.active_users}</p>
                                                <p>Active users</p>
                                            </div>
                                        )}
                                        
                                        {statsType === "Action" && actionSubtype === "Movie" && (
                                            <div className="w-[15.625rem] h-[7.8125rem] rounded-[.95rem] flex flex-col justify-center items-center font-inter" style={{border: `0.15rem solid #5b5b5b`}}>
                                                <svg width="2.375rem" height="1.5625rem" viewBox="0 0 38 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M19.1871 24.4166C23.3139 24.4166 26.6593 21.0712 26.6593 16.9444C26.6593 12.8176 23.3139 9.47217 19.1871 9.47217C15.0603 9.47217 11.7148 12.8176 11.7148 16.9444C11.7148 21.0712 15.0603 24.4166 19.1871 24.4166Z" fill="white"/>
                                                    <path d="M36 16.9444C36 16.9444 34.1319 2 19.1875 2C4.24306 2 2.375 16.9444 2.375 16.9444" stroke="white" strokeWidth="3.5" strokeLinecap="round"/>
                                                </svg>
                                                <p className="font-inter_bold text-[25px]">{movieMetrics.find(metric => metric.action === "watched")?.total}</p>
                                                <p>Total watched</p>
                                            </div>
                                        )}
                                        
                                        {statsType === "Action" && actionSubtype === "Movie" && (
                                            <div className="w-[15.625rem] h-[7.8125rem] rounded-[.95rem] flex flex-col justify-center items-center font-inter" style={{border: `0.15rem solid #5b5b5b`}}>
                                                <svg width="2.1rem" height="2rem" viewBox="0 0 33 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0.5 16.9118V13.2647H5.83333V16.9118H0.5ZM6.54444 27.0324L4.05556 24.3882L7.78889 20.5588L10.3667 23.1118L6.54444 27.0324ZM7.78889 9.61765L4.05556 5.78824L6.54444 3.14412L10.3667 7.06471L7.78889 9.61765ZM28.9444 31.5L20.5 22.8382L18.2778 29.6765L12.9444 11.4412L30.7222 16.9118L24.1444 19.2824L32.5 27.8529L28.9444 31.5ZM14.7222 5.97059V0.5H18.2778V5.97059H14.7222ZM25.2111 9.61765L22.6333 7.06471L26.4556 3.14412L28.9444 5.69706L25.2111 9.61765Z" fill="white"/>
                                                </svg>
                            
                                                <p className="font-inter_bold text-[25px]">{movieMetrics.find(metric => metric.action === "view")?.total}</p>
                                                <p>Total viewed</p>
                                            </div>
                                        )}
                        
                                        {statsType === "Action" && actionSubtype === "Movie" && (
                                            <div className="w-[15.625rem] h-[7.8125rem] rounded-[.95rem] flex flex-col justify-center items-center font-inter" style={{border: `0.15rem solid #5b5b5b`}}>
                                                <svg width="1.25rem" height="1.75rem" viewBox="0 0 20 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M15.7143 0H4.28572C3.14908 0 2.05899 0.442411 1.25527 1.22991C0.45154 2.0174 1.12613e-05 3.08548 1.12613e-05 4.19917V26.5947C-0.00098812 26.8414 0.0645464 27.0839 0.18998 27.2977C0.315413 27.5116 0.49629 27.6892 0.714296 27.8125C0.931466 27.9353 1.17781 28 1.42858 28C1.67935 28 1.9257 27.9353 2.14287 27.8125L10 23.3614L17.8571 27.8125C18.0749 27.9334 18.3212 27.9961 18.5714 27.9944C18.8217 27.9961 19.068 27.9334 19.2857 27.8125C19.5037 27.6892 19.6846 27.5116 19.81 27.2977C19.9355 27.0839 20.001 26.8414 20 26.5947V4.19917C20 3.08548 19.5485 2.0174 18.7447 1.22991C17.941 0.442411 16.8509 0 15.7143 0ZM17.1428 24.1732L10.7143 20.5339C10.4971 20.4111 10.2508 20.3464 10 20.3464C9.74923 20.3464 9.50289 20.4111 9.28572 20.5339L2.85715 24.1732V4.19917C2.85715 3.82794 3.00766 3.47191 3.27557 3.20941C3.54348 2.94691 3.90684 2.79944 4.28572 2.79944H15.7143C16.0932 2.79944 16.4565 2.94691 16.7244 3.20941C16.9923 3.47191 17.1428 3.82794 17.1428 4.19917V24.1732Z" fill="white"/>
                                                </svg>
                                                <p className="font-inter_bold text-[25px]">{movieMetrics.find(metric => metric.action === "add_to_watchlist")?.total}</p>
                                                <p>Total watchlist created</p>
                                            </div>
                                        )}
                                        
                                        {statsType === "Action" && actionSubtype === "Blog" && (
                                            <div className="w-[15.625rem] h-[7.8125rem] rounded-[.95rem] flex flex-col justify-center items-center font-inter" style={{border: `0.15rem solid #5b5b5b`}}>
                                                <svg width="2rem" height="1.875rem" viewBox="0 0 32 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M18.2865 11.9377C17.4681 11.9377 16.8338 12.572 16.8338 13.355C16.8338 14.138 17.4681 14.7722 18.2865 14.7722C19.0341 14.7722 19.6684 14.138 19.6684 13.355C19.6684 12.572 19.0341 11.9377 18.2865 11.9377ZM8.36577 11.9377C7.54731 11.9377 6.91309 12.572 6.91309 13.355C6.91309 14.138 7.54731 14.7722 8.36577 14.7722C9.11337 14.7722 9.74759 14.138 9.74759 13.355C9.74759 12.572 9.11337 11.9377 8.36577 11.9377Z" fill="white"/>
                                                    <path d="M29.6595 9.24497C27.9552 6.9065 25.5742 5.34398 22.9629 4.6389V4.64244C22.3571 3.96925 21.6732 3.3492 20.9079 2.79647C15.1078 -1.41985 6.96571 -0.133695 2.73167 5.66641C-0.680363 10.3788 -0.535094 16.7174 2.94426 21.2207L2.9726 25.9189C2.9726 26.0323 2.99032 26.1457 3.02575 26.252C3.21354 26.8508 3.8513 27.1803 4.44655 26.9925L8.93215 25.5788C10.1191 26.0004 11.345 26.2414 12.5639 26.3087L12.5461 26.3229C15.7031 28.6223 19.8414 29.3133 23.6361 28.059L28.1395 29.5258C28.2528 29.5613 28.3698 29.5825 28.4902 29.5825C29.1174 29.5825 29.624 29.0759 29.624 28.4487V23.7009C32.7455 19.4634 32.827 13.6066 29.6595 9.24497ZM9.42819 23.0632L9.00301 22.886L5.49531 23.9844L5.45988 20.2995L5.17643 19.9807C2.17894 16.3241 1.98053 11.0555 4.78669 7.18995C8.20226 2.50594 14.75 1.47134 19.4198 4.85149C24.1038 8.25644 25.142 14.7935 21.7583 19.4492C18.9202 23.3431 13.8394 24.7816 9.42819 23.0632ZM27.321 22.4608L27.0375 22.8152L27.073 26.5L23.6007 25.3308L23.1755 25.5079C21.1914 26.2449 19.0761 26.3051 17.1168 25.756L17.1097 25.7524C19.7281 24.9481 22.102 23.3183 23.8133 20.9727C26.5202 17.2418 26.9596 12.5543 25.3864 8.5576L25.4077 8.57178C26.2226 9.15639 26.9702 9.88628 27.6044 10.7685C30.1768 14.2975 30.0315 19.102 27.321 22.4608Z" fill="white"/>
                                                    <path d="M13.3257 11.9377C12.5073 11.9377 11.873 12.572 11.873 13.355C11.873 14.138 12.5073 14.7722 13.3257 14.7722C14.0733 14.7722 14.7076 14.138 14.7076 13.355C14.7076 12.572 14.0733 11.9377 13.3257 11.9377Z" fill="white"/>
                                                </svg>
                                                <p className="font-inter_bold text-[25px]">{blogMetrics.find(metric => metric.action === "comment")?.total}</p>
                                                <p>Total comments</p>
                                            </div>
                                        )}

                                        {statsType === "Action" && actionSubtype === "Blog" && (
                                            <div className="w-[15.625rem] h-[7.8125rem] rounded-[.95rem] flex flex-col justify-center items-center font-inter" style={{border: `0.15rem solid #5b5b5b`}}>
                                                <svg width="1.5rem" height="1.9rem" viewBox="0 0 24 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M12.9763 0.96875C12.5001 0.375 11.5001 0.375 11.0238 0.96875L1.02385 13.4687C0.877148 13.6528 0.785313 13.8744 0.758889 14.1083C0.732466 14.3421 0.772525 14.5787 0.874468 14.7908C0.97641 15.0029 1.1361 15.1819 1.33521 15.3074C1.53432 15.4328 1.76477 15.4996 2.0001 15.5H7.0001V24.25C7.0001 24.5815 7.1318 24.8995 7.36622 25.1339C7.60064 25.3683 7.91858 25.5 8.2501 25.5H15.7501C16.0816 25.5 16.3996 25.3683 16.634 25.1339C16.8684 24.8995 17.0001 24.5815 17.0001 24.25V15.5H22.0001C22.2354 15.4996 22.4659 15.4328 22.665 15.3074C22.8641 15.1819 23.0238 15.0029 23.1257 14.7908C23.2277 14.5787 23.2677 14.3421 23.2413 14.1083C23.2149 13.8744 23.1231 13.6528 22.9763 13.4687L12.9763 0.96875ZM15.7501 13H14.5001V23H9.5001V13H4.60135L12.0001 3.75125L19.3988 13H15.7501Z" fill="white"/>
                                                </svg>
                                                <p className="font-inter_bold text-[25px]">{movieMetrics.find(metric => metric.action === "upvote")?.total}</p>
                                                <p>Total upvotes</p>
                                            </div>
                                        )}

                                        {statsType === "Action" && actionSubtype === "Blog" && (
                                            <div className="w-[15.625rem] h-[7.8125rem] rounded-[.95rem] flex flex-col justify-center items-center font-inter" style={{border: `0.15rem solid #5b5b5b`}}>
                                                <svg width="1.7rem" height="1.7rem" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M13 12C15.7614 12 18 9.76142 18 7C18 4.23858 15.7614 2 13 2C10.2386 2 8 4.23858 8 7C8 9.76142 10.2386 12 13 12Z" stroke="white" strokeWidth="2.5"/>
                                                    <path d="M13 10.125V24.5C10.9431 22 4.64313 22 1.75 22V8.25C7.92125 8.25 11.8212 9.5 13 10.125ZM13 10.125V24.5C15.0569 22 21.3569 22 24.25 22V8.25C18.0788 8.25 14.1788 9.5 13 10.125Z" fill="#2B2B2B"/>
                                                    <path d="M13 10.125V24.5M13 10.125C11.8212 9.5 7.92125 8.25 1.75 8.25V22C4.64313 22 10.9431 22 13 24.5M13 10.125C14.1788 9.5 18.0788 8.25 24.25 8.25V22C21.3569 22 15.0569 22 13 24.5" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                                                </svg>
                                                <p className="font-inter_bold text-[25px]">{movieMetrics.find(metric => metric.action === "view")?.total}</p>
                                                <p>Total reads</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </>
                        )}
                        
                        
                        <AdminDashboardTab></AdminDashboardTab>
                    </div>

                </div>

            </AdminRoute>
        </>
    )
}