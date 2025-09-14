"use client";

import { useState, useEffect } from "react";
import { useWatchlists } from "@/context/WatchlistsContext";
import { useNotification } from "@/context/NotificationContext";
import { useRouter } from "next/navigation";
import { dateDiff } from "@/utils/dateDiff";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function WatchList() {
    const router = useRouter();

    const { addNotification, updateNotification } = useNotification();

    const [newWLname, setNewWLName] = useState<string>("");

    let watchlist_error = false;

    const { watchlistsMetadata, fetchWLMeta } = useWatchlists();

    const [createwatchlist, setCreateWatchlist] = useState(false);

    async function addWatchlist(name: string) {
        const noti = addNotification("Creating Watchlist", "loading");

        const res = await fetch('/api/watchlist/add/watchlist', {
            method: 'POST',
            credentials: 'include',
            body: JSON.stringify({ name }),
        })

        const data = await res.json();

        if (data.success) {
            fetchWLMeta();
            updateNotification(noti, {message: "Create Watchlist Successfully", type: "success"});

            setTimeout(() => {
                setCreateWatchlist(!createwatchlist);
            }, 500);
        }
        else {
            updateNotification(noti, {message: "Create Watchlist Unsuccessfully", type: "error"});
        }
    }

    return (
        <>
            <ProtectedRoute>
                {watchlist_error ? (
                    <div className="w-7xl m-auto mt-[3rem]">
                        <h1 className="text-5xl font-bold">Failed to Fetch Watchlist</h1>
                    </div>
                ) : (
                    <>
                        <div className="w-screen h-fit flex items-center flex-col">
                            <div className="w-full h-[12.6875rem] absolute flex justify-center items-center top-0" style={{background: `linear-gradient(to right, #00000066, #00000066), linear-gradient(to right, #2D000099, #2D000099)`}}>
                                <img src="/images/Blurry_colors.jpg" className="opacity-[0.2] w-full h-full"/>
                                <div className="w-[83rem] h-fit absolute flex justify-between items-start p-[0_2rem]">
                                    <div>
                                        <div className="font-inter_extra_bold text-[1.56rem]">Your watchlist</div>
                                    </div>
                                </div>
                            </div>
                            <div className="w-[83rem] h-[10rem] grid grid-cols-3 gap-y-[11rem] justify-between gap-[5rem] padding-[0_2rem] mt-[15rem]">
                                {watchlistsMetadata.map((watchlist) => (
                                    <div key={watchlist.id} onClick={() => router.push(`/watchlists/${watchlist.id}`)}>
                                        <div className ='absolute w-[23.31rem] h-[8.5rem] bg-[#00000033] rounded-[.6rem] overflow-hidden shadow-[0_0_1.5rem_rgba(0,0,0,0.6)] cursor-pointer hover:brightness-[80%]' style={{border: `1px solid #fff`}}>
                                            <div className="absolute h-full aspect-27/34 right-0">
                                                <img className="w-full h-full object-cover object-center block" src={watchlist.first_poster} />
                                            </div>
                                            <div className="p-[1.5rem_0_0_1.75rem] text-[18px] font-inter">
                                                {watchlist.name}
                                            </div>
                                            <div className="absolute p-[0_0_1.5rem_1.75rem] bottom-0 text-[16px] text-[#a2a2a2]">
                                                {watchlist.created_at === watchlist.updated_at ? `Created ${dateDiff(watchlist.created_at)}`  : `Updated ${dateDiff(watchlist.created_at)}`} ago
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                <div onClick={() => setCreateWatchlist(!createwatchlist)} className='flex w-[23.31rem] h-[8.5rem] rounded-[.6rem] bg-[#00000066] overflow-hidden shadow-[0_0_1.5rem_rgba(0,0,0,0.6)] justify-center items-center cursor-pointer hover:brightness-[80%]' style={{border: `1px solid #fff`}}>
                                    <div className="flex flex-col items-center">
                                        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <rect x="1" y="1" width="30" height="30" rx="5" stroke="#A2A2A2" strokeWidth="2"/>
                                        <path d="M16 9V23M23 15.65H9" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                        Create watchlist
                                    </div>
                                </div>

                                {createwatchlist && (
                                    <div className="fixed inset-0 backdrop-blur-[2px] flex items-center justify-center z-50 p-4">
                                        <div className="bg-[#2a2a2a] h-[9.25rem] w-[59.18rem] shadow-[0_0.2rem_12px_rgba(0,0,0,0.5)] rounded-[.6rem]" style={{border: `0.1rem solid #3b3b3b`}}>
                                            <div className="flex flex-col gap-[1rem] w-full h-full p-[1rem_1.5rem] justify-center items-end">
                                                <input onChange={(e) => setNewWLName(e.target.value)} placeholder="Enter the name for your watchlist" className="w-[56rem] h-[3.375rem] rounded-[.6rem] pl-[1rem]" style={{border: `1px solid #5b5b5b`}}></input>
                                                <div className="flex gap-[0.5rem] right-0">
                                                    <div onClick={() => setCreateWatchlist(!createwatchlist)} className="cursor-pointer hover:brightness-[80%] flex w-[4.375rem] h-[1.875rem] items-center justify-center rounded-[.4rem]" style={{border: `0.1rem solid #d9d9d9`}}>
                                                        Cancel
                                                    </div>
                                                    <div onClick={() => addWatchlist(newWLname)} className="cursor-pointer hover:brightness-[80%] flex w-[6.25rem] h-[1.875rem] bg-[#43a2e1] items-center justify-center rounded-[.4rem]">
                                                        Confirm
                                                    </div>
                                                </div>
                                            </div>
                                        </div> 
                                    </div>
                                )}
                            </div>
                            <div className="bg-[#00000033] blur-[20px]"></div>
                        </div>
                    </>
                )}
            </ProtectedRoute>
        </>
    )
}